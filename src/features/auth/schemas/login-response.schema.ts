import { type } from 'arktype';

import { jwtTokenSchema } from '@/lib/schema';

export const loginResponseSchema = type({
  status: 'string',
  username: 'string',
  access: jwtTokenSchema,
  refresh: jwtTokenSchema,
});

export type LoginResponse = typeof loginResponseSchema.infer;
