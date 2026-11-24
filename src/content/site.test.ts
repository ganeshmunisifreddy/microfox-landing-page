import { expect, it } from 'vitest';
import { site, services, hapo, steps, contactCopy } from './site';

it('uses the public contact email and real legal facts', () => {
  expect(site.email).toBe('contact@microfox.co');
  expect(site.cin).toBe('U58200TS2024PTC182485');
  expect(site.officeAddress).toContain('Brookefield, Bengaluru, Karnataka 560048');
  expect(site.url).toBe('https://microfox.co');
});

it('lists the five placeholder services with SaaS tagged', () => {
  expect(services.map((s) => s.id)).toEqual(['web', 'mobile', 'saas', 'ai', 'cloud']);
  expect(services.find((s) => s.id === 'saas')?.tag).toBe('the same playbook we run on Hapo');
});

it('has no Hapo URL yet and four steps', () => {
  expect(hapo.url).toBeNull();
  expect(steps).toHaveLength(4);
  expect(contactCopy.privacy).toBe('We only use your details to reply to your enquiry.');
});

it('never uses the old product name', () => {
  expect(JSON.stringify({ site, services, hapo, steps, contactCopy })).not.toMatch(/bizzz/i);
});
