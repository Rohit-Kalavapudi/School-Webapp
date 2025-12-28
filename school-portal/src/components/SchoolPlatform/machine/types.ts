export interface SchoolPlatformContext {
  user: { name: string; role: 'teacher' | 'parent' | 'student' | 'admin' } | null;
}

export type SchoolPlatformEvent =
  | { type: 'NAVIGATE.HOME' }
  | { type: 'NAVIGATE.TEACHER' }
  | { type: 'NAVIGATE.STUDENT' }
  | { type: 'NAVIGATE.ADMIN' }
  | { type: 'LOGIN'; role: 'teacher' | 'parent' | 'student' | 'admin' }
  | { type: 'LOGOUT' };
