import { LightningElement, api } from "lwc";
import requestExpedite from "@salesforce/apex/OrderCommandController.requestExpedite";
import getOrderForAccount from "@salesforce/apex/OrderCommandController.getOrderForAccount";
import { isValidExpeditionRequestedDetail } from "./eventValidation";
import { createPipelineProps } from "./hostProps";
import { createSelectedOrder } from "./orderSummary";

const ORDER_PIPELINE_URL =
  "https://orgfarm-d69e3c2a3c-dev-ed--c.develop.my.salesforce.app/app/c__orderPipeline";

export default class OrderCommandCenter extends LightningElement {
  @api recordId;
  selectedOrder;
  state = {
    v: 1,
    selectedOrderId: null,
    expedite: { requestId: null, status: "idle", caseId: null, error: null },
    orderPatch: null
  };
  get pipelineProps() {
    return createPipelineProps(this.recordId, this.state);
  }
  expediteResult;
  expediteError;
  isExpediteLoading = false;
  embeddingListenerAttached = false;
  messageDiagnosticAttached = false;
  embeddingReady = false;
  embeddingDiagnostic = "Waiting for embedding handshake…";

  get embedUrl() {
    return this.recordId
      ? ORDER_PIPELINE_URL + "?accountId=" + encodeURIComponent(this.recordId)
      : ORDER_PIPELINE_URL;
  }

  renderedCallback() {
    if (!this.messageDiagnosticAttached) {
      window.addEventListener("message", this.handleWindowMessage);
      this.messageDiagnosticAttached = true;
      console.info("[OCC LWC] Passive window message diagnostic attached");
    }
    if (this.embeddingListenerAttached) return;
    const embedding = this.refs?.pipeline;
    if (!embedding) return;
    console.info("[OCC LWC] Attaching embedding listeners", embedding);
    embedding.addEventListener(
      "sf-embedding.component.ready",
      this.handleEmbeddingReady
    );
    embedding.addEventListener(
      "sf-embedding.component.error",
      this.handleEmbeddingError
    );
    embedding.addEventListener("orderselected", this.handleOrderSelected);
    embedding.addEventListener(
      "expeditionrequested",
      this.handleExpediteRequested
    );
    this.embeddingListenerAttached = true;
    this.embeddingDiagnostic = "Listeners attached; waiting for handshake.";
    console.info("[OCC LWC] Listeners attached");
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
    this.embeddingListenerAttached = false;
  }

  handleEmbeddingReady = (event) => {
    console.info("[OCC LWC] Embedding READY", event.detail);
    this.embeddingReady = true;
    this.embeddingDiagnostic = "Embedding handshake completed.";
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
