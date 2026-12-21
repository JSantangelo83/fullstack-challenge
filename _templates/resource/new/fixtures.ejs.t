---
to: test/fixtures/<%= kebabPlural %>.fixtures.ts
---
import type {
  Create<%= Pascal %>Input,
  Update<%= Pascal %>Input,
} from '../../src/<%= kebabPlural %>/<%= kebab %>.js';

// Valid request bodies used by the <%= label %> integration and e2e tests.
// They are typed by the schemas in src/<%= kebabPlural %>/<%= kebab %>.ts, so when
// a field is added there, the type checker points here.

// A valid body for create<%= Pascal %>Schema. Pass overrides for unique
// fields or for the values a test checks.
export const valid<%= Pascal %> = (
  overrides: Partial<Create<%= Pascal %>Input> = {},
): Create<%= Pascal %>Input =>
  Object.assign<Create<%= Pascal %>Input, Partial<Create<%= Pascal %>Input>>(
    {
      // One valid value per field, e.g. `title: 'A <%= label %>',`.
    },
    overrides,
  );

// A valid body for update<%= Pascal %>Schema. Changing at least one field makes
// the update tests meaningful.
export const valid<%= Pascal %>Changes = (
  overrides: Partial<Update<%= Pascal %>Input> = {},
): Update<%= Pascal %>Input =>
  Object.assign<Update<%= Pascal %>Input, Partial<Update<%= Pascal %>Input>>(
    {
      // One valid value per field, e.g. `title: 'A <%= label %>',`.
    },
    overrides,
  );
