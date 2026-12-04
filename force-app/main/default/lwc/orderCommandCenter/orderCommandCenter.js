import { LightningElement, api, wire } from "lwc";
import { getRecord, getFieldValue, updateRecord } from "lightning/uiRecordApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";
import locale from "@salesforce/i18n/locale";
import CASE_ID from "@salesforce/schema/Case.Id";
import CASE_NUMBER from "@salesforce/schema/Case.CaseNumber";
import CASE_PRIORITY from "@salesforce/schema/Case.Priority";
import CASE_CREATED from "@salesforce/schema/Case.CreatedDate";
import requestExpedite from "@salesforce/apex/OrderCommandController.requestExpedite";
import getOrderForAccount from "@salesforce/apex/OrderCommandController.getOrderForAccount";
import mintFulfilmentToken from "@salesforce/apex/FulfilmentTokenController.mintToken";
import { isValidExpeditionRequestedDetail, isValidShipmentStatusChangedDetail } from "./eventValidation";
import { createPipelineProps } from "./hostProps";
import { createSelectedOrder } from "./orderSummary";

const ORDER_PIPELINE_URL =
  "https://orgfarm-d69e3c2a3c-dev-ed--c.develop.my.salesforce.app/app/c__orderPipeline";
const CASE_SLA_APP_URL =
  "https://lambent-nasturtium-fc6c74.netlify.app";

export default class OrderCommandCenter extends LightningElement {
  @api recordId;
  selectedOrder;
  caseRecord;
  state = {
    v: 1,
    selectedOrderId: null,
    expedite: { requestId: null, status: "idle", caseId: null, error: null },
    orderPatch: null
  };
  get recordType() {
    return this.isCaseRecord ? "Case" : this.isAccountRecord ? "Account" : "Unsupported";
  }
  get isCaseRecord() {
    return this.recordId?.startsWith("500") === true;
  }
  get isAccountRecord() {
    return this.recordId?.startsWith("001") === true;
  }
  get pipelineProps() {
    return createPipelineProps(this.recordId, this.state);
  }
  get tokenReady() {
    return Boolean(this.fulfilmentToken && this.fulfilmentUrl && this.fulfilmentApiBaseUrl);
  }
  get fulfilmentProps() {
    if (!this.tokenReady) return undefined;
    return {
      v: 1,
      recordId: this.recordId,
      locale,
      selectedOrderId: this.state.selectedOrderId,
      expedite: { ...this.state.expedite },
      apiToken: this.fulfilmentToken,
      apiTokenExpiresAt: this.fulfilmentTokenExpiresAt,
      apiBaseUrl: this.fulfilmentApiBaseUrl
    };
  }
  connectedCallback() {
    if (this.isAccountRecord) this.refreshFulfilmentToken();
  }
  @wire(getRecord, {
    recordId: "$caseRecordId",
    fields: [CASE_NUMBER, CASE_PRIORITY, CASE_CREATED]
  })
  wiredCase({ data, error }) {
    if (data) this.caseRecord = data;
    if (error) console.error("[OCC LWC] Could not load Case context", error);
  }
  get caseRecordId() {
    return this.isCaseRecord ? this.recordId : undefined;
  }
  get caseProps() {
    if (!this.caseRecord) return undefined;
    return {
      caseNumber: getFieldValue(this.caseRecord, CASE_NUMBER),
      priority: getFieldValue(this.caseRecord, CASE_PRIORITY),
      createdDate: getFieldValue(this.caseRecord, CASE_CREATED)
    };
  }
  get caseAppUrl() {
    return CASE_SLA_APP_URL;
  }
  expediteResult;
  expediteError;
  isExpediteLoading = false;
  embeddingListenerAttached = false;
  fulfilmentEmbeddingListenerAttached = false;
  caseEmbeddingListenerAttached = false;
  fulfilmentToken;
  fulfilmentTokenExpiresAt;
  fulfilmentApiBaseUrl;
  fulfilmentUrl;
  fulfilmentError;
  tokenRefreshTimer;
  tokenRefreshAttempts = 0;
  embeddingReady = false;
  embeddingDiagnostic = "Waiting for embedding handshake…";

  get embedUrl() {
    return this.recordId
      ? ORDER_PIPELINE_URL + "?accountId=" + encodeURIComponent(this.recordId)
      : ORDER_PIPELINE_URL;
  }
  get isOrderPipeline() {
    return this.isAccountRecord;
  }
  get isCaseSlaTracker() {
    return this.isCaseRecord;
  }
  get isUnsupportedRecord() {
    return !this.isAccountRecord && !this.isCaseRecord;
  }

  renderedCallback() {
    const pipeline = this.refs?.pipeline;
    const fulfilment = this.refs?.fulfilment;
    const caseEmbedding = this.refs?.caseTracker;

    if (pipeline && !this.embeddingListenerAttached) {
      pipeline.addEventListener("sf-embedding.component.ready", this.handleEmbeddingReady);
      pipeline.addEventListener("sf-embedding.component.error", this.handleEmbeddingError);
      pipeline.addEventListener("orderselected", this.handleOrderSelected);
      pipeline.addEventListener("expeditionrequested", this.handleExpediteRequested);
      this.embeddingListenerAttached = true;
      this.embeddingDiagnostic = "Order Pipeline listeners attached.";
    }
    if (fulfilment && !this.fulfilmentEmbeddingListenerAttached) {
      fulfilment.addEventListener("sf-embedding.component.ready", this.handleEmbeddingReady);
      fulfilment.addEventListener("sf-embedding.component.error", this.handleEmbeddingError);
      fulfilment.addEventListener("expeditionrequested", this.handleExpediteRequested);
      fulfilment.addEventListener("shipmentstatuschanged", this.handleShipmentStatusChanged);
      this.fulfilmentEmbeddingListenerAttached = true;
    }
    if (caseEmbedding && !this.caseEmbeddingListenerAttached) {
      caseEmbedding.addEventListener("sf-embedding.component.error", this.handleEmbeddingError);
      this.caseEmbeddingListenerAttached = true;
    }
  }


  disconnectedCallback() {
    clearTimeout(this.tokenRefreshTimer);
    const pipeline = this.refs?.pipeline;
    const fulfilment = this.refs?.fulfilment;
    const caseEmbedding = this.refs?.caseTracker;
    if (pipeline && this.embeddingListenerAttached) {
      pipeline.removeEventListener("sf-embedding.component.ready", this.handleEmbeddingReady);
      pipeline.removeEventListener("sf-embedding.component.error", this.handleEmbeddingError);
      pipeline.removeEventListener("orderselected", this.handleOrderSelected);
      pipeline.removeEventListener("expeditionrequested", this.handleExpediteRequested);
    }
    if (fulfilment && this.fulfilmentEmbeddingListenerAttached) {
      fulfilment.removeEventListener("sf-embedding.component.ready", this.handleEmbeddingReady);
      fulfilment.removeEventListener("sf-embedding.component.error", this.handleEmbeddingError);
      fulfilment.removeEventListener("expeditionrequested", this.handleExpediteRequested);
      fulfilment.removeEventListener("shipmentstatuschanged", this.handleShipmentStatusChanged);
    }
    if (caseEmbedding && this.caseEmbeddingListenerAttached) {
      caseEmbedding.removeEventListener("sf-embedding.component.error", this.handleEmbeddingError);
    }
    this.embeddingListenerAttached = false;
    this.fulfilmentEmbeddingListenerAttached = false;
    this.caseEmbeddingListenerAttached = false;
  }

  async refreshFulfilmentToken() {
    if (!this.isAccountRecord) return;
    try {
      const result = await mintFulfilmentToken({ accountId: this.recordId });
      if (!result?.token || !result?.fulfilmentWebUrl || !result?.apiBaseUrl || !result?.expiresAt) {
        throw new Error("The token service returned incomplete configuration.");
      }
      this.fulfilmentToken = result.token;
      this.fulfilmentTokenExpiresAt = result.expiresAt;
      this.fulfilmentApiBaseUrl = result.apiBaseUrl;
      this.fulfilmentUrl = result.fulfilmentWebUrl;
      this.fulfilmentError = undefined;
      this.tokenRefreshAttempts = 0;
      clearTimeout(this.tokenRefreshTimer);
      const refreshDelay = Math.max(1000, Math.floor((result.expiresAt - Date.now()) * 0.8));
      this.tokenRefreshTimer = setTimeout(() => this.refreshFulfilmentToken(), refreshDelay);
    } catch (error) {
      console.error("[OCC LWC] Could not refresh fulfilment credentials", error);
      this.fulfilmentError = "The fulfilment service could not be authenticated. Check the integration settings.";
      this.tokenRefreshAttempts += 1;
      if (this.tokenRefreshAttempts <= 5) {
        const retryDelay = Math.min(60000, 2000 * (2 ** (this.tokenRefreshAttempts - 1)));
        clearTimeout(this.tokenRefreshTimer);
        this.tokenRefreshTimer = setTimeout(() => this.refreshFulfilmentToken(), retryDelay);
      }
    }
  }

  handleShipmentStatusChanged = (event) => {
    const { orderId, status } = event.detail ?? {};
    if (!isValidShipmentStatusChangedDetail(event.detail) || orderId !== this.state.selectedOrderId) {
      console.warn("[OCC LWC] Rejected invalid shipment status event.");
      return;
    }
    this.dispatchEvent(new ShowToastEvent({
      title: "Shipment update",
      message: "Shipment status changed to " + status + ".",
      variant: status === "Delayed" ? "warning" : "info"
    }));
  };

  handleEmbeddingReady = (event) => {
    console.info("[OCC LWC] Embedding READY", event.detail);
    this.embeddingReady = true;
    this.embeddingDiagnostic = "Embedding handshake completed.";
  };
  handleCaseEscalate = async () => {
    try {
      await updateRecord({
        fields: {
          [CASE_ID.fieldApiName]: this.recordId,
          [CASE_PRIORITY.fieldApiName]: "High"
        }
      });
      this.dispatchEvent(new ShowToastEvent({
        title: "Case escalated",
        message: "Priority set to High.",
        variant: "success"
      }));
    } catch (error) {
      this.dispatchEvent(new ShowToastEvent({
        title: "Could not escalate",
        message: error?.body?.message || "The Case priority could not be updated.",
        variant: "error"
      }));
    }
  };

  handleEmbeddingError = (event) => {
    console.error("[OCC LWC] Embedding ERROR", event.detail);
    this.embeddingDiagnostic =
      "Embedding error: " + JSON.stringify(event.detail);
    this.expediteError = this.embeddingDiagnostic;
  };

  handleOrderSelected = async (event) => {
    const orderId = event.detail?.orderId;
    if (!orderId || !/^[a-zA-Z0-9]{15}$|^[a-zA-Z0-9]{18}$/.test(orderId)) {
      this.embeddingDiagnostic = "orderselected payload validation failed.";
      return;
    }
    try {
      const order = await getOrderForAccount({
        accountId: this.recordId,
        orderId
      });
      this.selectedOrder = createSelectedOrder(orderId, order);
      this.state = { ...this.state, selectedOrderId: orderId };
      this.publishPipelineState();
      this.expediteResult = undefined;
      this.expediteError = undefined;
    } catch (error) {
      console.error("[OCC LWC] Could not validate or select order", error);
      this.expediteError = "Could not validate or select that order.";
    }
  };

  publishPipelineState() {
    const embedding = this.refs?.pipeline;
    if (!embedding) return;
    console.info("[OCC LWC] Publishing host state update");
    embedding.dispatchEvent(
      new CustomEvent("hoststatechanged", {
        detail: Object.fromEntries(
          createPipelineProps(this.recordId, this.state)
        ),
        bubbles: true,
        composed: true
      })
    );
  }

  handleExpediteRequested = async (event) => {
    console.info("[OCC LWC] Expedite intent received.");
    this.expediteResult = undefined;
    this.expediteError = undefined;

    if (!isValidExpeditionRequestedDetail(event.detail)) {
      console.warn("[OCC LWC] Rejected invalid expedite payload.");
      this.expediteError =
        "The expedite request event was received, but its payload was invalid.";
      this.state = {
        ...this.state,
        expedite: { requestId: null, status: "error", caseId: null, error: this.expediteError }
      };
      return;
    }
    if (this.isExpediteLoading) {
      this.expediteError =
        "An expedite request is already being processed. Please wait.";
      return;
    }
    if (!this.recordId) {
      this.expediteError =
        "The Account context is missing. Open Order Command Center from an Account record.";
      return;
    }
    if (
      !this.selectedOrder ||
      event.detail.orderId !== this.selectedOrder.orderId
    ) {
      try {
        const order = await getOrderForAccount({
          accountId: this.recordId,
          orderId: event.detail.orderId
        });
        this.selectedOrder = createSelectedOrder(event.detail.orderId, order);
        this.state = { ...this.state, selectedOrderId: event.detail.orderId };
        this.publishPipelineState();
      } catch (error) {
        console.error("[OCC LWC] Could not validate order for expedite", error);
        this.expediteError = "Could not validate the order for expedite.";
        return;
      }
    }

    console.info("[OCC LWC] Invoking Apex", {
      accountId: this.recordId,
      orderId: event.detail.orderId,
      requestId: event.detail.requestId
    });
    this.isExpediteLoading = true;
    this.state = {
      ...this.state,
      expedite: { requestId: event.detail.requestId, status: "pending", caseId: null, error: null }
    };
    this.publishPipelineState();
    try {
      const result = await requestExpedite({
        accountId: this.recordId,
        orderId: event.detail.orderId,
        requestId: event.detail.requestId,
        reason: event.detail.reason
      });
      console.info("[OCC LWC] Apex SUCCESS", result);
      this.expediteResult = result;
      this.selectedOrder = { ...this.selectedOrder, priority: result.priority };
      this.state = {
        ...this.state,
        expedite: {
          requestId: event.detail.requestId,
          status: "done",
          caseId: result.caseId,
          error: null
        },
        orderPatch: { orderId: event.detail.orderId, priority: result.priority }
      };
      this.publishPipelineState();
      this.dispatchEvent(new ShowToastEvent({
        title: "Expedite requested",
        message: "Salesforce Case " + result.caseId + " was created.",
        variant: "success"
      }));

      const embedding = this.refs?.pipeline;
      embedding?.dispatchEvent(
        new CustomEvent("expedite.completed", {
          detail: {
            orderId: event.detail.orderId,
            priority: result.priority,
            caseId: result.caseId
          },
          bubbles: true
        })
      );
    } catch (error) {
      console.error("[OCC LWC] Apex FAILURE", error);
      this.expediteError =
        error?.body?.message ||
        error?.message ||
        "The expedite request could not be completed.";
      this.state = {
        ...this.state,
        expedite: {
          requestId: event.detail.requestId,
          status: "error",
          caseId: null,
          error: "The expedite request could not be completed."
        }
      };
      this.publishPipelineState();
    } finally {
      this.isExpediteLoading = false;
    }
  };
}
