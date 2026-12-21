---
to: src/<%= kebabPlural %>/<%= kebab %>.ts
---
import { z } from 'zod';

export const <%= camel %>Schema = z.object({
  id: z.uuid(),
  // Add the <%= label %> fields here, e.g. `title: z.string().min(1).max(255),`.
  // Then add them to the entity, the mapper, the schemas below and
  // test/fixtures/<%= kebabPlural %>.fixtures.ts.
});

// Fields a client sends to create a <%= label %>, e.g. `.pick({ title: true })`.
export const create<%= Pascal %>Schema = <%= camel %>Schema.pick({});

// Fields a client may change, e.g. `.pick({ title: true }).partial()`.
export const update<%= Pascal %>Schema = <%= camel %>Schema.pick({}).partial();

export type <%= Pascal %> = z.infer<typeof <%= camel %>Schema>;
export type Create<%= Pascal %>Input = z.infer<typeof create<%= Pascal %>Schema>;
export type Update<%= Pascal %>Input = z.infer<typeof update<%= Pascal %>Schema>;
