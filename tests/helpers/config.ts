export type Role = 'admin' | 'student';

function required(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env var ${name}. Copy .env.example to .env`);
  return v;
}

export const credentials: Record<Role, { email: string; password: string }> = {
  admin: { email: required('ADMIN_EMAIL'), password: required('ADMIN_PASSWORD') },
  student: { email: required('STUDENT_EMAIL'), password: required('STUDENT_PASSWORD') },
};

// ADAPT: change these paths to match your backend routes.
export const routes = {
  login: '/api/auth/login',
  workshops: '/api/workshops',
};
