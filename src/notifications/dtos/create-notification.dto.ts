import { createZodDto } from 'nestjs-zod';
import { createNotificationSchema } from '../notification.js';

export class CreateNotificationDto extends createZodDto(
  createNotificationSchema,
) {}
