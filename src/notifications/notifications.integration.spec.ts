import { randomUUID } from 'node:crypto';
import { NotFoundException } from '@nestjs/common';
import { integrationTestSetup } from '../../test/integration/integration.setup.js';
import {
  validNotification,
  validNotificationChanges,
} from '../../test/fixtures/notifications.fixtures.js';
import { NotificationsController } from './notifications.controller.js';

describe('Notifications (integration)', () => {
  const t = integrationTestSetup();
  const controller = () => t.get(NotificationsController);

  describe('create', () => {
    it('creates a notification', async () => {
      const input = validNotification();

      const notification = await controller().create(input);

      expect(notification.id).toBeDefined();
      expect(notification).toMatchObject(input);
    });
  });

  describe('findAll', () => {
    it('returns all notifications', async () => {
      const first = await controller().create(validNotification());
      const second = await controller().create(validNotification());

      const all = await controller().findAll();

      expect(all).toEqual(expect.arrayContaining([first, second]));
    });
  });

  describe('findOne', () => {
    it('returns the notification', async () => {
      const created = await controller().create(validNotification());

      const notification = await controller().findOne({ id: created.id });

      expect(notification).toEqual(created);
    });

    it('throws when the notification does not exist', async () => {
      await expect(controller().findOne({ id: randomUUID() })).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('update', () => {
    it('updates the notification', async () => {
      const created = await controller().create(validNotification());
      const changes = validNotificationChanges();

      const updated = await controller().update({ id: created.id }, changes);

      expect(updated).toEqual({ ...created, ...changes });
    });

    it('throws when the notification does not exist', async () => {
      await expect(
        controller().update({ id: randomUUID() }, validNotificationChanges()),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('removes the notification', async () => {
      const created = await controller().create(validNotification());

      await controller().remove({ id: created.id });

      await expect(controller().findOne({ id: created.id })).rejects.toThrow(
        NotFoundException,
      );
    });

    it('throws when the notification does not exist', async () => {
      await expect(controller().remove({ id: randomUUID() })).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
