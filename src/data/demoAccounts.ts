// Sample accounts for the demo login. These are NOT real accounts and NOT secure:
// anyone can read them in the app's code. They let people try the sign-in flow.
// Real sign-in (for example Supabase or Firebase Auth) comes in roadmap Phase 4.

export type DemoAccount = { email: string; password: string; name: string; role: string };

export const DEMO_ACCOUNTS: DemoAccount[] = [
  { email: 'inspector@example.com', password: 'Inspect2027!', name: 'Demo Inspector', role: 'Inspector in training' },
  { email: 'trainer@example.com', password: 'Trainer2027!', name: 'Demo Trainer', role: 'Trainer' },
];

/** Returns the matching account, or null. Email is not case sensitive; password is. */
export function checkLogin(email: string, password: string): DemoAccount | null {
  const e = email.trim().toLowerCase();
  return DEMO_ACCOUNTS.find((a) => a.email === e && a.password === password) ?? null;
}
