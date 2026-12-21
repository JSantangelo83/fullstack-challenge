import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersRepository } from '../users/users.repository.js';
import { UsersTypeormAdapter } from '../users/users.typeorm.adapter.js';
import { UserEntity } from '../users/user.typeorm.entity.js';
// hygen:imports
import { NotificationsRepository } from '../notifications/notifications.repository.js';
import { NotificationsTypeormAdapter } from '../notifications/notifications.typeorm.adapter.js';
import { NotificationEntity } from '../notifications/notification.typeorm.entity.js';

@Global()
@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      NotificationEntity,
      // hygen:entities
    ]),
  ],
  providers: [
    { provide: UsersRepository, useClass: UsersTypeormAdapter },
    { provide: NotificationsRepository, useClass: NotificationsTypeormAdapter },
    // hygen:providers
  ],
  exports: [
    UsersRepository,
    NotificationsRepository,
    // hygen:exports
  ],
})
export class TypeormAdaptersModule {}
