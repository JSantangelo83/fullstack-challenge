import { Injectable } from '@nestjs/common';
import type { User } from '../../../users/user.js';
import type { Notification } from '../../notification.js';
import { type ChannelSender, NotificationChannel } from '../notification-channel.js';
import { SmsProvider } from './sms.provider.js';

const MAX_SMS_CONTENT_LENGTH = 160;

type SmsValidationError = 'CONTENT_TOO_LONG' | 'INVALID_RECIPIENT';
type SmsRecipient = User & { phone: string };

@Injectable()
@NotificationChannel('sms')
export class SmsChannel implements ChannelSender<SmsValidationError, SmsRecipient> {
    constructor(private smsProvider: SmsProvider) { }

    validate(notification: Notification, recipient: User) {
        if (notification.content.length > MAX_SMS_CONTENT_LENGTH)
            return { success: false, reason: 'CONTENT_TOO_LONG' } as const;

        if (!recipient.phone)
            return { success: false, reason: 'INVALID_RECIPIENT' } as const;

        return { success: true } as const;
    }

    async send(notification: Notification, recipient: SmsRecipient) {
        await this.smsProvider.send({ to: recipient.phone, body: notification.content });
    }
}