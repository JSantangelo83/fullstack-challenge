import { adminCredentials } from '../../src/database/typeorm/seeds/users.seeder.js';
import {
  validNotification,
  validNotificationChanges,
} from '../fixtures/notifications.fixtures.js';
import { validUser } from '../fixtures/users.fixtures.js';
import { e2eTestSetup } from './e2e.setup.js';

describe('Notifications authorization (e2e)', () => {
  const t = e2eTestSetup();

  let adminToken: string;
  let userToken: string;

  const bearer = (token: string) => ({ Authorization: `Bearer ${token}` });

  const createNotification = async () => {
    const { body } = await t
      .request()
      .post('/notifications')
      .set(bearer(adminToken))
      .send(validNotification())
      .expect(201);
    return body.id as string;
  };

  beforeEach(async () => {
    const { email, password } = adminCredentials();
    const admin = await t
      .request()
      .post('/auth/sign-in')
      .send({ email, password })
      .expect(200);
    adminToken = admin.body.accessToken;

    const user = await t
      .request()
      .post('/auth/sign-up')
      .send(validUser({ name: 'Someone', email: 'user@example.com' }))
      .expect(201);
    userToken = user.body.accessToken;
  });

  describe('regular user', () => {
    it('cannot list notifications', async () => {
      await t
        .request()
        .get('/notifications')
        .set(bearer(userToken))
        .expect(403);
    });

    it('cannot view a notification', async () => {
      const id = await createNotification();
      await t
        .request()
        .get(`/notifications/${id}`)
        .set(bearer(userToken))
        .expect(403);
    });

    it('cannot create a notification', async () => {
      await t
        .request()
        .post('/notifications')
        .set(bearer(userToken))
        .send(validNotification())
        .expect(403);
    });

    it('cannot update a notification', async () => {
      const id = await createNotification();
      await t
        .request()
        .patch(`/notifications/${id}`)
        .set(bearer(userToken))
        .send(validNotificationChanges())
        .expect(403);
    });

    it('cannot delete a notification', async () => {
      const id = await createNotification();
      await t
        .request()
        .delete(`/notifications/${id}`)
        .set(bearer(userToken))
        .expect(403);
    });
  });

  describe('admin', () => {
    it('can list notifications', async () => {
      await createNotification();
      const { body } = await t
        .request()
        .get('/notifications')
        .set(bearer(adminToken))
        .expect(200);
      expect(body).toHaveLength(1);
    });

    it('can view a notification', async () => {
      const id = await createNotification();
      await t
        .request()
        .get(`/notifications/${id}`)
        .set(bearer(adminToken))
        .expect(200);
    });

    it('can update a notification', async () => {
      const id = await createNotification();
      const changes = validNotificationChanges();
      const { body } = await t
        .request()
        .patch(`/notifications/${id}`)
        .set(bearer(adminToken))
        .send(changes)
        .expect(200);
      expect(body).toMatchObject({ id, ...changes });
    });

    it('can delete a notification', async () => {
      const id = await createNotification();
      await t
        .request()
        .delete(`/notifications/${id}`)
        .set(bearer(adminToken))
        .expect(200);
      await t
        .request()
        .get(`/notifications/${id}`)
        .set(bearer(adminToken))
        .expect(404);
    });
  });
});
