import z from 'zod';

export const roleSchema = z.enum(['admin', 'user']);

export const userSchema = z.object({
  id: z.uuid(),
  roles: z.array(roleSchema),
  name: z.string().min(1).max(255),
  email: z.email(),
  phone: z.e164().nullable(),
  pushToken: z.string().min(1).nullable(),
});

export const createUserSchema = userSchema
  .pick({ name: true, email: true })
  .extend({
    phone: userSchema.shape.phone.default(null),
    pushToken: userSchema.shape.pushToken.default(null),
    password: z.string().min(8).max(72),
  });

export const updateUserSchema = userSchema
  .pick({ name: true, email: true, phone: true, pushToken: true })
  .partial();

export const DEFAULT_ROLES: Role[] = ['user'];

export type User = z.infer<typeof userSchema>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type Role = z.infer<typeof roleSchema>;
