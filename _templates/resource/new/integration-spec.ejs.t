---
to: src/<%= kebabPlural %>/<%= kebabPlural %>.integration.spec.ts
---
import { randomUUID } from 'node:crypto';
import { NotFoundException } from '@nestjs/common';
import { integrationTestSetup } from '../../test/integration/integration.setup.js';
import {
  valid<%= Pascal %>,
  valid<%= Pascal %>Changes,
} from '../../test/fixtures/<%= kebabPlural %>.fixtures.js';
import { <%= PascalPlural %>Controller } from './<%= kebabPlural %>.controller.js';

describe('<%= PascalPlural %> (integration)', () => {
  const t = integrationTestSetup();
  const controller = () => t.get(<%= PascalPlural %>Controller);

  describe('create', () => {
    it('creates a <%= label %>', async () => {
      const input = valid<%= Pascal %>();

      const <%= camel %> = await controller().create(input);

      expect(<%= camel %>.id).toBeDefined();
      expect(<%= camel %>).toMatchObject(input);
    });
  });

  describe('findAll', () => {
    it('returns all <%= label %>s', async () => {
      const first = await controller().create(valid<%= Pascal %>());
      const second = await controller().create(valid<%= Pascal %>());

      const all = await controller().findAll();

      expect(all).toEqual(expect.arrayContaining([first, second]));
    });
  });

  describe('findOne', () => {
    it('returns the <%= label %>', async () => {
      const created = await controller().create(valid<%= Pascal %>());

      const <%= camel %> = await controller().findOne({ id: created.id });

      expect(<%= camel %>).toEqual(created);
    });

    it('throws when the <%= label %> does not exist', async () => {
      await expect(controller().findOne({ id: randomUUID() })).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('updates the <%= label %>', async () => {
      const created = await controller().create(valid<%= Pascal %>());
      const changes = valid<%= Pascal %>Changes();

      const updated = await controller().update({ id: created.id }, changes);

      expect(updated).toEqual({ ...created, ...changes });
    });

    it('throws when the <%= label %> does not exist', async () => {
      await expect(
        controller().update({ id: randomUUID() }, valid<%= Pascal %>Changes()),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('removes the <%= label %>', async () => {
      const created = await controller().create(valid<%= Pascal %>());

      await controller().remove({ id: created.id });

      await expect(controller().findOne({ id: created.id })).rejects.toThrow(NotFoundException);
    });

    it('throws when the <%= label %> does not exist', async () => {
      await expect(controller().remove({ id: randomUUID() })).rejects.toThrow(NotFoundException);
    });
  });
});
