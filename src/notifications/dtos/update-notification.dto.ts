import { createZodDto } from 'nestjs-zod';
import { updateNotificationSchema } from '../notification.js';

export class UpdateNotificationDto extends createZodDto(
  updateNotificationSchema,
) {}
