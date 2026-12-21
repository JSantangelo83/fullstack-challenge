import { Injectable } from "@nestjs/common";
import { ChannelSender, NotificationChannel } from "./notification-channel.js";
import { User } from "../../users/user.js";

@Injectable()
@NotificationChannel('sms')
export class SmsChannel implements ChannelSender {
  constructor(private smsProvider: SmsProvider) {}

  async send(notification: Notification, recipient: User) {
    await this.smsProvider.send({ to: recipient.phone, body: notification.content });
  }
}