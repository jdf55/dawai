import { describe, expect, it } from 'vitest';
import { publicPageOnly } from './analytics';

const send = (url: string) => publicPageOnly({ type: 'pageview', url })?.url ?? null;

describe('analytics privacy filter', () => {
  it('counts public pages', () => {
    expect(send('https://x.app/')).toBe('https://x.app/');
    expect(send('https://x.app/privacy')).toBe('https://x.app/privacy');
    expect(send('https://x.app/terms')).toBe('https://x.app/terms');
  });
  it('never reports in-app pages', () => {
    for (const p of ['/today', '/meds', '/meds/3f0c', '/meds/3f0c/edit', '/assistant', '/insights?check=1', '/settings', '/welcome']) {
      expect(send(`https://x.app${p}`)).toBeNull();
    }
  });
  it('strips the query and hash', () => {
    expect(send('https://x.app/?code=secret#access_token=secret')).toBe('https://x.app/');
  });
  it('drops malformed addresses', () => { expect(send('not a url')).toBeNull(); });
});
