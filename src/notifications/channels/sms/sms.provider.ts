export type SmsMessage = {
    to: string;
    body: string;
};

export abstract class SmsProvider {
    abstract send(message: SmsMessage): Promise<void>;
}