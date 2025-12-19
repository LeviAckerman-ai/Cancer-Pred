import { env } from '@/env';

import { typedFetch } from '@/lib/fetch';

import { LoginParam } from '../schemas/login-params.schema';
import { loginResponseSchema } from '../schemas/login-response.schema';

export const loginApi = async (data: LoginParam) => {
  return await typedFetch({
    url: `${env.API_URL}/account/api/login/`,
    method: 'POST',
    body: data,
    schema: loginResponseSchema,
  });
};
