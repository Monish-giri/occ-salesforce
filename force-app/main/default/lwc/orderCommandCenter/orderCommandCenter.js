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
        embedding.addEventListener('order.selected', this.handleOrderSelected);
        embedding.addEventListener('expedite.requested', this.handleExpediteRequested);
        this.embeddingListenerAttached = true;
    }

    disconnectedCallback() {
        const embedding = this.refs?.pipeline;
        if (embedding && this.embeddingListenerAttached) {
            embedding.removeEventListener('order.selected', this.handleOrderSelected);
            embedding.removeEventListener('expedite.requested', this.handleExpediteRequested);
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
        this.expediteResult = undefined;
        this.expediteError = undefined;

        if (!isValidExpeditionRequestedDetail(event.detail)) {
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

        this.isExpediteLoading = true;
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
            embedding?.dispatchEvent(new CustomEvent('expedite.completed', {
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
