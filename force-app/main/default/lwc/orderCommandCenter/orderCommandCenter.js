import { LightningElement, api, wire } from "lwc";
import { getRecord, getFieldValue, updateRecord } from "lightning/uiRecordApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";
import CASE_ID from "@salesforce/schema/Case.Id";
import CASE_NUMBER from "@salesforce/schema/Case.CaseNumber";
import CASE_PRIORITY from "@salesforce/schema/Case.Priority";
import CASE_CREATED from "@salesforce/schema/Case.CreatedDate";
import requestExpedite from "@salesforce/apex/OrderCommandController.requestExpedite";
import getOrderForAccount from "@salesforce/apex/OrderCommandController.getOrderForAccount";
import getOrgApiUsage from "@salesforce/apex/OrderCommandController.getOrgApiUsage";
import { isValidExpeditionRequestedDetail } from "./eventValidation";
import { createPipelineProps } from "./hostProps";
import { createSelectedOrder } from "./orderSummary";

const ORDER_PIPELINE_URL =
  "https://orgfarm-d69e3c2a3c-dev-ed--c.develop.my.salesforce.app/app/c__orderPipeline";
const CASE_SLA_APP_URL =
  "https://lambent-nasturtium-fc6c74.netlify.app"; // Reference demo URL; replace with a deployment you control.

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
  get isCaseRecord() {
    return this.recordId?.startsWith("500") === true;
  }
  get isAccountRecord() {
    return this.recordId?.startsWith("001") === true;
  }
  get pipelineProps() {
    return createPipelineProps(this.recordId, this.state);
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
  caseEmbeddingListenerAttached = false;
  caseTrackerError = null;
  messageDiagnosticAttached = false;
  embeddingReady = false;
  embeddingDiagnostic = "Waiting for embedding handshake…";
  orgUsageRefreshTimer;
  orgUsageRefreshInFlight = false;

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
    const caseTracker = this.refs?.caseTracker;

    if ((pipeline || caseTracker) && !this.messageDiagnosticAttached) {
      window.addEventListener("message", this.handleWindowMessage);
      this.messageDiagnosticAttached = true;
      console.info("[OCC LWC] Passive window message diagnostic attached");
    }

    if (pipeline && !this.embeddingListenerAttached) {
      pipeline.addEventListener(
        "sf-embedding.component.ready",
        this.handleEmbeddingReady
      );
      pipeline.addEventListener(
        "sf-embedding.component.error",
        this.handleEmbeddingError
      );
      pipeline.addEventListener("orderselected", this.handleOrderSelected);
      pipeline.addEventListener(
        "expeditionrequested",
        this.handleExpediteRequested
      );
      this.embeddingListenerAttached = true;
      this.embeddingDiagnostic = "Listeners attached; waiting for handshake.";
      console.info("[OCC LWC] Order pipeline listeners attached");
      if (!this.orgUsageRefreshTimer) {
        void this.refreshOrgUsage();
        this.orgUsageRefreshTimer = setInterval(() => void this.refreshOrgUsage(), 300000);
      }
    }

    if (caseTracker && !this.caseEmbeddingListenerAttached) {
      caseTracker.addEventListener(
        "sf-embedding.component.ready",
        this.handleCaseReady
      );
      caseTracker.addEventListener(
        "sf-embedding.component.error",
        this.handleCaseEmbeddingError
      );
      this.caseEmbeddingListenerAttached = true;
      console.info("[OCC LWC] Case SLA tracker listeners attached");
    }
  }

  handleWindowMessage = (event) => {
    let dataPreview;
    let dataKeys;
    let dataType;
    try {
      dataType = typeof event.data;
      dataKeys =
        event.data && typeof event.data === "object"
          ? Object.keys(event.data)
          : [];
      dataPreview =
        typeof event.data === "string"
          ? event.data.slice(0, 1000)
          : JSON.stringify(event.data)?.slice(0, 1000);
    } catch (error) {
      dataPreview =
        "[unserializable message data: " +
        (error?.message || "unknown error") +
        "]";
    }
    console.info(
      "[OCC Window Message Snapshot] origin=" +
        String(event.origin) +
        " dataType=" +
        String(dataType) +
        " dataKeys=" +
        String(dataKeys) +
        " dataPreview=" +
        String(dataPreview)
    );
  };

  disconnectedCallback() {
    if (this.messageDiagnosticAttached) {
      window.removeEventListener("message", this.handleWindowMessage);
      this.messageDiagnosticAttached = false;
    }
    const embedding = this.refs?.pipeline;
    const caseEmbedding = this.refs?.caseTracker;
    if (embedding && this.embeddingListenerAttached) {
      embedding.removeEventListener(
        "sf-embedding.component.ready",
        this.handleEmbeddingReady
      );
      embedding.removeEventListener(
        "sf-embedding.component.error",
        this.handleEmbeddingError
      );
      embedding.removeEventListener("orderselected", this.handleOrderSelected);
      embedding.removeEventListener(
        "expeditionrequested",
        this.handleExpediteRequested
      );
    }
    if (caseEmbedding && this.caseEmbeddingListenerAttached) {
      caseEmbedding.removeEventListener(
        "sf-embedding.component.ready",
        this.handleCaseReady
      );
      caseEmbedding.removeEventListener(
        "sf-embedding.component.error",
        this.handleCaseEmbeddingError
      );
    }
    this.embeddingListenerAttached = false;
    this.caseEmbeddingListenerAttached = false;
    if (this.orgUsageRefreshTimer) {
      clearInterval(this.orgUsageRefreshTimer);
      this.orgUsageRefreshTimer = undefined;
    }
  }

  handleCaseReady = (event) => {
    console.info("[OCC LWC] Case SLA embedding READY", event.detail);
    this.caseTrackerError = null;
  };

  handleCaseEmbeddingError = (event) => {
    console.error("[OCC LWC] Case SLA embedding ERROR", event.detail);
    this.caseTrackerError = event.detail?.message || event.detail?.code || "The external Case SLA app could not be loaded.";
    this.dispatchEvent(new ShowToastEvent({
      title: "Case SLA Tracker could not load",
      message: event.detail?.message || event.detail?.code || "Check the trusted URL and external app hosting configuration.",
      variant: "error"
    }));
  };

  handleEmbeddingReady = (event) => {
    console.info("[OCC LWC] Embedding READY", event.detail);
    this.embeddingReady = true;
    this.embeddingDiagnostic = "Embedding handshake completed.";
  };
  handleCaseEscalate = async (event) => {
    // The sample guest sends caseNumber; do not trust it as record identity.
    // The wrapper always updates its own current recordId.
    if (!this.isCaseRecord || !this.caseRecord) return;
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
      const order = await this.runTrackedApex("getOrderForAccount", () => getOrderForAccount({
        accountId: this.recordId,
        orderId
      }));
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

  publishApiTelemetry = (operation, startedAt, error, result) => {
    const embedding = this.refs?.pipeline;
    if (!embedding) return;
    embedding.dispatchEvent(
      new CustomEvent("apitelemetry", {
        detail: {
          operation,
          status: error ? "Failed" : "Success",
          durationMs: performance.now() - startedAt,
          detail: error?.body?.message || error?.message || undefined,
          governorUsage: result?.governorUsage || undefined
        },
        bubbles: true,
        composed: true
      })
    );
  };

  runTrackedApex = async (operation, invoke) => {
    const startedAt = performance.now();
    let failure;
    let result;
    try {
      result = await invoke();
      return result;
    } catch (error) {
      failure = error;
      throw error;
    } finally {
      this.publishApiTelemetry(operation, startedAt, failure, result);
    }
  };

  refreshOrgUsage = async () => {
    if (this.orgUsageRefreshInFlight) return;
    this.orgUsageRefreshInFlight = true;
    try {
      const usage = await getOrgApiUsage();
      const embedding = this.refs?.pipeline;
      embedding?.dispatchEvent(new CustomEvent("orgusagechanged", {
        detail: { usage },
        bubbles: true,
        composed: true
      }));
    } catch (error) {
      const embedding = this.refs?.pipeline;
      embedding?.dispatchEvent(new CustomEvent("orgusagechanged", {
        detail: { error: error?.body?.message || error?.message || "Unable to retrieve org API usage." },
        bubbles: true,
        composed: true
      }));
      console.error("[OCC LWC] Could not retrieve org API usage", error);
    } finally {
      this.orgUsageRefreshInFlight = false;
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
    console.info("[OCC LWC] expeditionrequested received", event.detail);
    this.expediteResult = undefined;
    this.expediteError = undefined;

    if (!isValidExpeditionRequestedDetail(event.detail)) {
      console.error("[OCC LWC] Invalid expedite payload", event.detail);
      this.expediteError =
        "The expedite request event was received, but its payload was invalid.";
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
        const order = await this.runTrackedApex("getOrderForAccount", () => getOrderForAccount({
          accountId: this.recordId,
          orderId: event.detail.orderId
        }));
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
    try {
      const result = await this.runTrackedApex("requestExpedite", () => requestExpedite({
        accountId: this.recordId,
        orderId: event.detail.orderId,
        requestId: event.detail.requestId,
        reason: event.detail.reason
      }));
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
    } finally {
      this.isExpediteLoading = false;
    }
  };
}
