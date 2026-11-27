import { LightningElement, api } from 'lwc';
import requestExpedite from '@salesforce/apex/OrderCommandController.requestExpedite';
import { isValidOrderSelectedDetail, isValidExpeditionRequestedDetail } from './eventValidation';

const ORDER_PIPELINE_URL =
    'https://orgfarm-d69e3c2a3c-dev-ed--c.develop.my.salesforce.app/app/c__orderPipeline';

export default class OrderCommandCenter extends LightningElement {
    @api recordId;
    selectedOrder;
    expediteResult;
    expediteError;
    isExpediteLoading = false;
    embeddingListenerAttached = false;
    embeddingReady = false;
    embeddingDiagnostic = 'Waiting for embedding handshake…';

    get embedUrl() {
        return this.recordId
            ? ORDER_PIPELINE_URL + '?accountId=' + encodeURIComponent(this.recordId)
            : ORDER_PIPELINE_URL;
    }

    renderedCallback() {
        if (this.embeddingListenerAttached) return;
        const embedding = this.refs?.pipeline;
        if (!embedding) return;
        console.info('[OCC LWC] Attaching embedding listeners', embedding);
        embedding.addEventListener('sf-embedding.component.ready', this.handleEmbeddingReady);
        embedding.addEventListener('sf-embedding.component.error', this.handleEmbeddingError);
        embedding.addEventListener('order.selected', this.handleOrderSelected);
        embedding.addEventListener('expedite.requested', this.handleExpediteRequested);
        this.embeddingListenerAttached = true;
        this.embeddingDiagnostic = 'Listeners attached; waiting for handshake.';
        console.info('[OCC LWC] Listeners attached');
    }

    disconnectedCallback() {
        const embedding = this.refs?.pipeline;
        if (embedding && this.embeddingListenerAttached) {
            embedding.removeEventListener('sf-embedding.component.ready', this.handleEmbeddingReady);
            embedding.removeEventListener('sf-embedding.component.error', this.handleEmbeddingError);
            embedding.removeEventListener('order.selected', this.handleOrderSelected);
            embedding.removeEventListener('expedite.requested', this.handleExpediteRequested);
        }
        this.embeddingListenerAttached = false;
    }

    handleEmbeddingReady = (event) => { console.info('[OCC LWC] Embedding READY', event.detail); this.embeddingReady = true; this.embeddingDiagnostic = 'Embedding handshake completed.'; };
    handleEmbeddingError = (event) => { console.error('[OCC LWC] Embedding ERROR', event.detail); this.embeddingDiagnostic = 'Embedding error: ' + JSON.stringify(event.detail); this.expediteError = this.embeddingDiagnostic; };

    handleOrderSelected = (event) => {
        console.info('[OCC LWC] order.selected received', event.detail);
        if (!isValidOrderSelectedDetail(event.detail)) { console.error('[OCC LWC] Invalid order.selected payload', event.detail); this.embeddingDiagnostic = 'order.selected payload validation failed.'; return; }
        this.selectedOrder = { ...event.detail };
        this.expediteResult = undefined;
        this.expediteError = undefined;
    };

    handleExpediteRequested = async (event) => {
        console.info('[OCC LWC] expedite.requested received', event.detail);
        this.expediteResult = undefined;
        this.expediteError = undefined;

        if (!isValidExpeditionRequestedDetail(event.detail)) {
            console.error('[OCC LWC] Invalid expedite payload', event.detail);
            this.expediteError = 'The expedite request event was received, but its payload was invalid.';
            return;
        }
        if (this.isExpediteLoading) {
            this.expediteError = 'An expedite request is already being processed. Please wait.';
            return;
        }
        if (!this.recordId) {
            this.expediteError = 'The Account context is missing. Open Order Command Center from an Account record.';
            return;
        }
        if (!this.selectedOrder) {
            this.expediteError = 'The request reached Salesforce, but no order is selected in the shell. Select the order first, then retry.';
            return;
        }
        if (event.detail.orderId !== this.selectedOrder.orderId) {
            this.expediteError = 'The request reached Salesforce, but its Order ID does not match the selected order. Select that order and retry.';
            return;
        }

        console.info('[OCC LWC] Invoking Apex', { accountId: this.recordId, orderId: event.detail.orderId, requestId: event.detail.requestId });
        this.isExpediteLoading = true;
        try {
            const result = await requestExpedite({
                accountId: this.recordId,
                orderId: event.detail.orderId,
                requestId: event.detail.requestId,
                reason: event.detail.reason
            });
            console.info('[OCC LWC] Apex SUCCESS', result);
            this.expediteResult = result;
            this.selectedOrder = { ...this.selectedOrder, priority: result.priority };

            const embedding = this.refs?.pipeline;
            embedding?.dispatchEvent(new CustomEvent('expedite.completed', {
                detail: { orderId: event.detail.orderId, priority: result.priority, caseId: result.caseId },
                bubbles: true
            }));
        } catch (error) {
            console.error('[OCC LWC] Apex FAILURE', error);
            this.expediteError = error?.body?.message || error?.message || 'The expedite request could not be completed.';
        } finally {
            this.isExpediteLoading = false;
        }
    };
}
