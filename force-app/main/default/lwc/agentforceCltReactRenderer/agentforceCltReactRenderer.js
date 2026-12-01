import { LightningElement, api } from 'lwc';

export default class AgentforceCltReactRenderer extends LightningElement {
    @api value;

    get title() {
        return this.value?.title || 'React CLT POC';
    }

    get message() {
        return this.value?.message || '';
    }

    get appUrl() {
        return this.value?.appUrl || '';
    }

    get hasAppUrl() {
        return /^https:\/\/[^/]+\.salesforce\.app(?:\/.*)?$/.test(this.appUrl);
    }

    get embeddingUrl() {
        if (!this.hasAppUrl) return '';
        const payload = this.value?.payload;
        if (!payload) return this.appUrl;
        const separator = this.appUrl.includes('?') ? '&' : '?';
        return this.appUrl + separator + 'payload=' + encodeURIComponent(payload);
    }
}
