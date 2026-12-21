---
to: test/e2e/<%= kebabPlural %>-authorization.e2e.spec.ts
---
import { adminCredentials } from '../../src/database/typeorm/seeds/users.seeder.js';
import {
  valid<%= Pascal %>,
  valid<%= Pascal %>Changes,
} from '../fixtures/<%= kebabPlural %>.fixtures.js';
import { validUser } from '../fixtures/users.fixtures.js';
import { e2eTestSetup } from './e2e.setup.js';

describe('<%= PascalPlural %> authorization (e2e)', () => {
  const t = e2eTestSetup();

  let adminToken: string;
  let userToken: string;

  const bearer = (token: string) => ({ Authorization: `Bearer ${token}` });

  const create<%= Pascal %> = async () => {
    const { body } = await t
      .request()
      .post('/<%= kebabPlural %>')
      .set(bearer(adminToken))
      .send(valid<%= Pascal %>())
      .expect(201);
    return body.id as string;
  };

  beforeEach(async () => {
    const { email, password } = adminCredentials();
    const admin = await t.request().post('/auth/sign-in').send({ email, password }).expect(200);
    adminToken = admin.body.accessToken;

    const user = await t
      .request()
      .post('/auth/sign-up')
      .send(validUser({ name: 'Someone', email: 'user@example.com' }))
      .expect(201);
    userToken = user.body.accessToken;
  });

  describe('regular user', () => {
    it('cannot list <%= label %>s', async () => {
      await t.request().get('/<%= kebabPlural %>').set(bearer(userToken)).expect(403);
    });

    it('cannot view a <%= label %>', async () => {
      const id = await create<%= Pascal %>();
      await t.request().get(`/<%= kebabPlural %>/${id}`).set(bearer(userToken)).expect(403);
    });

    it('cannot create a <%= label %>', async () => {
      await t
        .request()
        .post('/<%= kebabPlural %>')
        .set(bearer(userToken))
        .send(valid<%= Pascal %>())
        .expect(403);
    });

    it('cannot update a <%= label %>', async () => {
      const id = await create<%= Pascal %>();
      await t
        .request()
        .patch(`/<%= kebabPlural %>/${id}`)
        .set(bearer(userToken))
        .send(valid<%= Pascal %>Changes())
        .expect(403);
    });

    it('cannot delete a <%= label %>', async () => {
      const id = await create<%= Pascal %>();
      await t.request().delete(`/<%= kebabPlural %>/${id}`).set(bearer(userToken)).expect(403);
    });
  });

  describe('admin', () => {
    it('can list <%= label %>s', async () => {
      await create<%= Pascal %>();
      const { body } = await t.request().get('/<%= kebabPlural %>').set(bearer(adminToken)).expect(200);
      expect(body).toHaveLength(1);
    });

    it('can view a <%= label %>', async () => {
      const id = await create<%= Pascal %>();
      await t.request().get(`/<%= kebabPlural %>/${id}`).set(bearer(adminToken)).expect(200);
    });

    it('can update a <%= label %>', async () => {
      const id = await create<%= Pascal %>();
      const changes = valid<%= Pascal %>Changes();
      const { body } = await t
        .request()
        .patch(`/<%= kebabPlural %>/${id}`)
        .set(bearer(adminToken))
        .send(changes)
        .expect(200);
      expect(body).toMatchObject({ id, ...changes });
    });

    it('can delete a <%= label %>', async () => {
      const id = await create<%= Pascal %>();
      await t.request().delete(`/<%= kebabPlural %>/${id}`).set(bearer(adminToken)).expect(200);
      await t.request().get(`/<%= kebabPlural %>/${id}`).set(bearer(adminToken)).expect(404);
    });
  });
});
