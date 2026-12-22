import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import type { Notification, Channel } from './notification.js';

@Entity('notifications')
export class NotificationEntity implements Notification {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() title: string;
  @Column() content: string;
  @Column({ type: 'varchar' }) channel: Channel;
}
