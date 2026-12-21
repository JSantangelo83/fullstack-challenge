import { BaseRepository } from '../shared/base.repository.js';
import type { Notification } from './notification.js';

export abstract class NotificationsRepository extends BaseRepository<Notification> {}
