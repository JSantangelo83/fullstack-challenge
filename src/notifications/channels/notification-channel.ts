import { DiscoveryService } from '@nestjs/core';
import { User } from '../../users/user.js';
import { Channel } from '../notification.js';

export const NotificationChannel = DiscoveryService.createDecorator<Channel>();

export interface ChannelSender {
  send(notification: Notification, recipient: User): Promise<void>;
}