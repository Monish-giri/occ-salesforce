import { LightningElement, api } from 'lwc';

const ORDER_PIPELINE_URL =
    'https://orgfarm-d69e3c2a3c-dev-ed--c.develop.my.salesforce.app/app/c__orderPipeline';

export default class OrderCommandCenter extends LightningElement {
    @api recordId;

    get embedUrl() {
        return this.recordId
            ? `${ORDER_PIPELINE_URL}?accountId=${encodeURIComponent(this.recordId)}`
            : ORDER_PIPELINE_URL;
    }
}
