import { DiscoveryService } from '@nestjs/core';
import { User } from '../../users/user.js';
import { Channel } from '../notification.js';
import { Notification } from "../notification.js"

export const NotificationChannel = DiscoveryService.createDecorator<Channel>();

export type ValidationResult<R extends string> =
  | { success: true }
  | { success: false; reason: R };

export interface ChannelSender<R extends string = string, T = unknown> {
  validate(notification: Notification, recipient: User): ValidationResult<R>;
  send(notification: Notification, recipient: T): Promise<void>;
}