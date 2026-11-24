import { describe, expect, it } from 'vitest';
import { getContactConfig } from './config';

describe('getContactConfig', () => {
  it('returns null without api key or from', () => {
    expect(getContactConfig({})).toBeNull();
    expect(getContactConfig({ BREVO_API_KEY: 'xkeysib-123' })).toBeNull();
    expect(getContactConfig({ CONTACT_FROM_EMAIL: 'Site <w@microfox.co>' })).toBeNull();
    expect(getContactConfig({ BREVO_API_KEY: '  ', CONTACT_FROM_EMAIL: 'Site <w@microfox.co>' })).toBeNull();
  });

  it('defaults to to contact@microfox.co', () => {
    expect(getContactConfig({ BREVO_API_KEY: 'xkeysib-123', CONTACT_FROM_EMAIL: 'Site <w@microfox.co>' })).toEqual({
      apiKey: 'xkeysib-123',
      from: 'Site <w@microfox.co>',
      to: 'contact@microfox.co',
    });
  });

  it('uses CONTACT_TO_EMAIL when set', () => {
    const cfg = getContactConfig({
      BREVO_API_KEY: 'xkeysib-123',
      CONTACT_FROM_EMAIL: 'Site <w@microfox.co>',
      CONTACT_TO_EMAIL: 'sales@microfox.co',
    });
    expect(cfg?.to).toBe('sales@microfox.co');
  });
});
