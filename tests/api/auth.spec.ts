import { test, expect } from '../helpers/fixtures';
import { routes, credentials } from '../helpers/config';

test.describe('Authentication: negative cases', () => {
  test('wrong password is rejected', async ({ anonApi }) => {
    const res = await anonApi.post(routes.login, {
      data: { email: credentials.admin.email, password: 'definitely-wrong' },
    });
    expect([400, 401]).toContain(res.status());
  });

  test('missing fields are rejected', async ({ anonApi }) => {
    const res = await anonApi.post(routes.login, { data: {} });
    expect([400, 401, 422]).toContain(res.status());
  });

  test('protected route without a token returns 401', async ({ anonApi }) => {
    const res = await anonApi.get(routes.workshops);
    expect(res.status()).toBe(401);
  });

  test('tampered token is rejected', async ({ baseURL, playwright }) => {
    const api = await playwright.request.newContext({
      baseURL,
      extraHTTPHeaders: { Authorization: 'Bearer not.a.real.token' },
    });
    const res = await api.get(routes.workshops);
    expect(res.status()).toBe(401);
    await api.dispose();
  });
});
