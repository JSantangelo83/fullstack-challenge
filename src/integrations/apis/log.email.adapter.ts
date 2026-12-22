import { Injectable, Logger } from "@nestjs/common";
import { EmailMessage, EmailProvider, EmailTemplate, EmailTemplateData } from "../../notifications/channels/email/email.provider.js";

@Injectable()
export class LogEmailAdapter implements EmailProvider {
    private logger = new Logger(LogEmailAdapter.name);

    getTemplate({ title, content }: EmailTemplateData): EmailTemplate {
        return {
            subject: title,
            text: content,
            html: `<!DOCTYPE html><html><body><h1>${escapeHtml(title)}</h1><p>${escapeHtml(content)}</p></body></html>`,
        };
    }

    async send(message: EmailMessage) {
        this.logger.log(`Email to ${message.to}: ${message.subject}\n${message.html}`);
    }
}

const escapeHtml = (value: string) =>
    value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');