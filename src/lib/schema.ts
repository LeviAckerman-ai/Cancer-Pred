import { Type, type } from 'arktype';

export const jwtTokenSchema = type('/^[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]+$/').describe(
  'must be in a valid jwt format'
) as Type<string>;

