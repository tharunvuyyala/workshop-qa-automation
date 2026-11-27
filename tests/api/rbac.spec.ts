import { test, expect } from '../helpers/fixtures';
import { routes } from '../helpers/config';

// Test-data factory: unique data per run so tests never collide.
function newWorkshop() {
  const id = Date.now() + '-' + Math.floor(Math.random() * 1e4);
  // ADAPT: match the fields your create-workshop API expects.
  return { title: `QA Workshop ${id}`, description: 'Created by automated test', capacity: 50 };
}

test.describe('Role-based access control', () => {
  test('admin can create a workshop', async ({ adminApi }) => {
    const res = await adminApi.post(routes.workshops, { data: newWorkshop() });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body).toHaveProperty('_id');
  });

  test('student cannot create a workshop (403)', async ({ studentApi }) => {
    const res = await studentApi.post(routes.workshops, { data: newWorkshop() });
    expect(res.status()).toBe(403);
  });

  test('student can list workshops but not see admin-only fields', async ({ studentApi }) => {
    const res = await studentApi.get(routes.workshops);
    expect(res.ok()).toBeTruthy();
    const list = await res.json();
    expect(Array.isArray(list)).toBeTruthy();
    // ADAPT: replace with a field your API must never expose to students.
    for (const w of list) {
      expect(w).not.toHaveProperty('adminNotes');
    }
  });

  test('student cannot delete a workshop (403)', async ({ adminApi, studentApi }) => {
    const created = await adminApi.post(routes.workshops, { data: newWorkshop() });
    const { _id } = await created.json();

    const res = await studentApi.delete(`${routes.workshops}/${_id}`);
    expect(res.status()).toBe(403);

    // Cleanup with the admin account
    await adminApi.delete(`${routes.workshops}/${_id}`);
  });
});

test.describe('Input validation (negative and boundary cases)', () => {
  test('rejects a workshop with no title', async ({ adminApi }) => {
    const res = await adminApi.post(routes.workshops, { data: { ...newWorkshop(), title: '' } });
    expect([400, 422]).toContain(res.status());
  });

  test('rejects negative capacity', async ({ adminApi }) => {
    const res = await adminApi.post(routes.workshops, { data: { ...newWorkshop(), capacity: -1 } });
    expect([400, 422]).toContain(res.status());
  });

  test('rejects capacity of zero (boundary)', async ({ adminApi }) => {
    const res = await adminApi.post(routes.workshops, { data: { ...newWorkshop(), capacity: 0 } });
    expect([400, 422]).toContain(res.status());
  });
});
