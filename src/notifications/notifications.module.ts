import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications.controller.js';
import { NotificationsPolicy } from './notifications.policy.js';
import { NotificationsService } from './notifications.service.js';
import { NotificationChannelsRegistry } from './channels/notification-channels.registry.js';
import { SmsChannel } from './channels/sms/sms.channel.js';
import { SmsProvider } from './channels/sms/sms.provider.js';
import { LogSmsAdapter } from '../integrations/apis/log.sms.adapter.js';
import { DiscoveryModule } from '@nestjs/core';

@Module({
  imports: [DiscoveryModule],
  controllers: [NotificationsController],
  providers: [
    NotificationsService,
    NotificationsPolicy,
    NotificationChannelsRegistry,
    SmsChannel,
    { provide: SmsProvider, useClass: LogSmsAdapter },
  ],
})
export class NotificationsModule { }