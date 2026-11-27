import { test as base, expect, APIRequestContext, request } from '@playwright/test';
import { credentials, routes, Role } from './config';

async function loginAs(apiURL: string, role: Role): Promise<APIRequestContext> {
  const anon = await request.newContext({ baseURL: apiURL });
  const res = await anon.post(routes.login, { data: credentials[role] });
  expect(res.ok(), `login as ${role} should succeed`).toBeTruthy();
  // ADAPT: change `token` if your API returns a different field name.
  const { token } = await res.json();
  expect(token, 'login response should contain a token').toBeTruthy();
  await anon.dispose();

  return request.newContext({
    baseURL: apiURL,
    extraHTTPHeaders: { Authorization: `Bearer ${token}` },
  });
}

type Fixtures = {
  adminApi: APIRequestContext;
  studentApi: APIRequestContext;
  anonApi: APIRequestContext;
};

export const test = base.extend<Fixtures>({
  adminApi: async ({ baseURL }, use) => {
    const api = await loginAs(baseURL!, 'admin');
    await use(api);
    await api.dispose();
  },
  studentApi: async ({ baseURL }, use) => {
    const api = await loginAs(baseURL!, 'student');
    await use(api);
    await api.dispose();
  },
  anonApi: async ({ baseURL }, use) => {
    const api = await request.newContext({ baseURL });
    await use(api);
    await api.dispose();
  },
});

export { expect };
