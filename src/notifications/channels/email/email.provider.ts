export type EmailTemplateData = {
    title: string;
    content: string;
};

export type EmailTemplate = {
    subject: string;
    text: string;
    html: string;
};

export type EmailMessage = EmailTemplate & {
    to: string;
};

export abstract class EmailProvider {
    abstract getTemplate(data: EmailTemplateData): EmailTemplate;
    abstract send(message: EmailMessage): Promise<void>;
}