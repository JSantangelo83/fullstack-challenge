import { Injectable, NotFoundException } from '@nestjs/common';
import type {
  CreateNotificationInput,
  UpdateNotificationInput,
} from './notification.js';
import { NotificationsRepository } from './notifications.repository.js';

@Injectable()
export class NotificationsService {
  constructor(private notificationsRepository: NotificationsRepository) {}

  create(input: CreateNotificationInput) {
    return this.notificationsRepository.create(input);
  }

  findAll() {
    return this.notificationsRepository.findAll();
  }

  async findOne(id: string) {
    const notification = await this.notificationsRepository.findOne(id);
    if (!notification)
      throw new NotFoundException(`Notification ${id} not found`);
    return notification;
  }

  async update(id: string, changes: UpdateNotificationInput) {
    const notification = await this.notificationsRepository.update(id, changes);
    if (!notification)
      throw new NotFoundException(`Notification ${id} not found`);
    return notification;
  }

  async remove(id: string) {
    const removed = await this.notificationsRepository.remove(id);
    if (!removed) throw new NotFoundException(`Notification ${id} not found`);
  }
}
