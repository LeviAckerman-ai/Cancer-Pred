import { type } from 'arktype';

export const loginParamSchema = type({
  username: '0 < string <= 50',
  password: 'string > 0',
});

export type LoginParam = typeof loginParamSchema.infer;
