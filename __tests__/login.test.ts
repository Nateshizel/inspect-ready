import { DEMO_ACCOUNTS, checkLogin } from '@/data/demoAccounts';

describe('demo login', () => {
  const [a] = DEMO_ACCOUNTS;
  it('accepts a sample account', () => expect(checkLogin(a.email, a.password)?.name).toBe(a.name));
  it('ignores email case and spaces', () => expect(checkLogin(`  ${a.email.toUpperCase()} `, a.password)).not.toBeNull());
  it('rejects a wrong password', () => expect(checkLogin(a.email, 'wrong')).toBeNull());
  it('rejects an unknown email', () => expect(checkLogin('nobody@example.com', a.password)).toBeNull());
});
