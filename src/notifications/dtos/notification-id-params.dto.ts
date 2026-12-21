import { createZodDto } from 'nestjs-zod';
import { notificationSchema } from '../notification.js';

export class NotificationIdParamsDto extends createZodDto(
  notificationSchema.pick({ id: true }),
) {}
