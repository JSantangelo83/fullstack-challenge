export abstract class SmsProvider {
    abstract send(notification: Notification, recipient: string)
}