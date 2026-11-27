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

    get embedUrl() {
        return this.recordId
            ? ORDER_PIPELINE_URL + '?accountId=' + encodeURIComponent(this.recordId)
            : ORDER_PIPELINE_URL;
    }

    renderedCallback() {
        if (this.embeddingListenerAttached) return;
        const embedding = this.refs?.pipeline;
        if (!embedding) return;
        embedding.addEventListener('orderselected', this.handleOrderSelected);
        embedding.addEventListener('expediteRequested', this.handleExpediteRequested);
        this.embeddingListenerAttached = true;
    }

    disconnectedCallback() {
        const embedding = this.refs?.pipeline;
        if (embedding && this.embeddingListenerAttached) {
            embedding.removeEventListener('orderselected', this.handleOrderSelected);
            embedding.removeEventListener('expediteRequested', this.handleExpediteRequested);
        }
        this.embeddingListenerAttached = false;
    }

    handleOrderSelected = (event) => {
        if (!isValidOrderSelectedDetail(event.detail)) return;
        this.selectedOrder = { ...event.detail };
        this.expediteResult = undefined;
        this.expediteError = undefined;
    };

    handleExpediteRequested = async (event) => {
        if (!isValidExpeditionRequestedDetail(event.detail)) return;
        if (this.isExpediteLoading) return;
        if (!this.recordId || event.detail.orderId !== this.selectedOrder?.orderId) return;

        this.isExpediteLoading = true;
        this.expediteResult = undefined;
        this.expediteError = undefined;
        try {
            const result = await requestExpedite({
                accountId: this.recordId,
                orderId: event.detail.orderId,
                requestId: event.detail.requestId,
                reason: event.detail.reason
            });
            this.expediteResult = result;
            this.selectedOrder = { ...this.selectedOrder, priority: result.priority };

            const embedding = this.refs?.pipeline;
            embedding?.dispatchEvent(new CustomEvent('expediteCompleted', {
                detail: { orderId: event.detail.orderId, priority: result.priority, caseId: result.caseId },
                bubbles: true
            }));
        } catch (error) {
            this.expediteError = error?.body?.message || error?.message || 'The expedite request could not be completed.';
        } finally {
            this.isExpediteLoading = false;
        }
    };
}
