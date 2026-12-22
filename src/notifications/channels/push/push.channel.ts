import { Injectable } from '@nestjs/common';
import type { User } from '../../../users/user.js';
import type { Notification } from '../../notification.js';
import { type ChannelSender, NotificationChannel } from '../notification-channel.js';
import { PushProvider } from './push.provider.js';

type PushValidationError = 'INVALID_RECIPIENT';
type PushRecipient = User & { pushToken: string };

@Injectable()
@NotificationChannel('push')
export class PushChannel implements ChannelSender<PushValidationError, PushRecipient> {
  constructor(private pushProvider: PushProvider) {}

  validate(_notification: Notification, recipient: User) {
    if (!recipient.pushToken) return { success: false, reason: 'INVALID_RECIPIENT' } as const;

    return { success: true } as const;
  }

  async send(notification: Notification, recipient: PushRecipient) {
    await this.pushProvider.send({
      token: recipient.pushToken,
      title: notification.title,
      body: notification.content,
    });
  }
}