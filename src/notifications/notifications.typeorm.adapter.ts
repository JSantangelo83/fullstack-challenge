import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { BaseTypeorm } from '../integrations/databases/typeorm/base.typeorm.js';
import type { Notification } from './notification.js';
import { NotificationEntity } from './notification.typeorm.entity.js';
import { NotificationTypeormMapper } from './notification.typeorm.mapper.js';
import type { NotificationsRepository } from './notifications.repository.js';

@Injectable()
export class NotificationsTypeormAdapter
  extends BaseTypeorm<NotificationEntity, Notification>
  implements NotificationsRepository
{
  constructor(dataSource: DataSource) {
    super(
      dataSource.getRepository(NotificationEntity),
      NotificationTypeormMapper,
    );
  }
}
