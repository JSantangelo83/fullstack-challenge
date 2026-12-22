import { Injectable } from '@nestjs/common';
import type { User } from '../../../users/user.js';
import type { Notification } from '../../notification.js';
import { type ChannelSender, NotificationChannel } from '../notification-channel.js';
import { EmailProvider } from './email.provider.js';

type EmailValidationError = 'INVALID_RECIPIENT';
type EmailRecipient = User & { email: string };

@Injectable()
@NotificationChannel('email')
export class EmailChannel implements ChannelSender<EmailValidationError, EmailRecipient> {
    constructor(private emailProvider: EmailProvider) { }

    validate(_notification: Notification, recipient: User) {
        if (!recipient.email)
            return { success: false, reason: 'INVALID_RECIPIENT' } as const;

        return { success: true } as const;
    }

    async send(notification: Notification, recipient: EmailRecipient) {
        const template = this.emailProvider.getTemplate({
            title: notification.title,
            content: notification.content,
        });

        await this.emailProvider.send({ to: recipient.email, ...template });
    }
}