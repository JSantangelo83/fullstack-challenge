import { z } from 'zod';

export const channelSchema = z.enum(['sms', 'email', 'push']);

export const notificationSchema = z.object({
  id: z.uuid(),
  title: z.string().min(1).max(255),
  content: z.string().min(1).max(255),
  channel: channelSchema,
});

export const createNotificationSchema = notificationSchema.pick({
  title: true,
  content: true,
  channel: true
});

export const updateNotificationSchema = notificationSchema
  .pick({ title: true, content: true })
  .partial();

export type Notification = z.infer<typeof notificationSchema>;
export type CreateNotificationInput = z.infer<typeof createNotificationSchema>;
export type UpdateNotificationInput = z.infer<typeof updateNotificationSchema>;
export type Channel = z.infer<typeof channelSchema>;