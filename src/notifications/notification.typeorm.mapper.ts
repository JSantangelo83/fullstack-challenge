import type { Mapper } from '../integrations/databases/typeorm/base.typeorm.js';
import type { Notification } from './notification.js';
import type { NotificationEntity } from './notification.typeorm.entity.js';

export const NotificationTypeormMapper: Mapper<
  NotificationEntity,
  Notification
> = {
  toDomain: (entity) => ({
    id: entity.id,
    title: entity.title,
    content: entity.content,
    channel: entity.channel,
  }),
};
