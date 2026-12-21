import type { CreateUserInput, UpdateUserInput } from '../../src/users/user.js';

// Valid request bodies used by the user integration and e2e tests.
// They are typed by the schemas in src/users/user.ts, so when a field is added
// there, the type checker points here.

// A valid body for createUserSchema (also the sign-up body). Pass overrides
// for unique fields, e.g. `validUser({ email: 'bob@example.com' })`.
export const validUser = (
  overrides: Partial<CreateUserInput> = {},
): CreateUserInput => ({
  name: 'Ana',
  email: 'ana@example.com',
  password: 'supersecret123',
  ...overrides,
});

// A valid body for updateUserSchema.
export const validUserChanges = (
  overrides: Partial<UpdateUserInput> = {},
): UpdateUserInput => ({
  name: 'Ana María',
  ...overrides,
});
