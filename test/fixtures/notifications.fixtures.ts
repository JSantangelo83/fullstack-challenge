import type {
  CreateNotificationInput,
  UpdateNotificationInput,
} from '../../src/notifications/notification.js';

// Valid request bodies used by the notification integration and e2e tests.
// They are typed by the schemas in src/notifications/notification.ts, so when
// a field is added there, the type checker points here.

// A valid body for createNotificationSchema. Pass overrides for unique
// fields or for the values a test checks.
export const validNotification = (
  overrides: Partial<CreateNotificationInput> = {},
): CreateNotificationInput =>
  Object.assign<CreateNotificationInput, Partial<CreateNotificationInput>>(
    {
      title: 'Notification title',
      content: 'Notification content',
      channel: 'email'
    },
    overrides,
  );

// A valid body for updateNotificationSchema. Changing at least one field makes
// the update tests meaningful.
export const validNotificationChanges = (
  overrides: Partial<UpdateNotificationInput> = {},
): UpdateNotificationInput =>
  Object.assign<UpdateNotificationInput, Partial<UpdateNotificationInput>>(
    {
      title: 'Updated title',
    },
    overrides,
  );
