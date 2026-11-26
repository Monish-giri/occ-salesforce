import { LightningElement, api } from 'lwc';
import { isValidOrderSelectedDetail } from './eventValidation';

const ORDER_PIPELINE_URL =
    'https://orgfarm-d69e3c2a3c-dev-ed--c.develop.my.salesforce.app/app/c__orderPipeline';

export default class OrderCommandCenter extends LightningElement {
    @api recordId;
    selectedOrderId;
    embeddingListenerAttached = false;

    get embedUrl() {
        return this.recordId
            ? `${ORDER_PIPELINE_URL}?accountId=${encodeURIComponent(this.recordId)}`
            : ORDER_PIPELINE_URL;
    }

    renderedCallback() {
        if (this.embeddingListenerAttached) return;
        const embedding = this.refs?.pipeline;
        if (!embedding) return;

        embedding.addEventListener('orderselected', this.handleOrderSelected);
        this.embeddingListenerAttached = true;
    }

    disconnectedCallback() {
        const embedding = this.refs?.pipeline;
        if (embedding && this.embeddingListenerAttached) {
            embedding.removeEventListener('orderselected', this.handleOrderSelected);
        }
        this.embeddingListenerAttached = false;
    }

    handleOrderSelected = (event) => {
        const detail = event.detail;
        if (!isValidOrderSelectedDetail(detail)) {
            return;
        }
        this.selectedOrderId = detail.orderId;
    };
}
