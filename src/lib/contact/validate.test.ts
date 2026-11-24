import { describe, expect, it } from 'vitest';
import { validateEnquiry } from './validate';

const NOW = 1_800_000_000_000;

function fd(overrides: Record<string, string | undefined> = {}) {
  const base: Record<string, string | undefined> = {
    name: 'Jane Doe',
    email: 'jane@acme.com',
    company: '',
    service: '',
    message: 'We need a customer portal for our delivery partners.',
    website: '',
    startedAt: String(NOW - 10_000),
    ...overrides,
  };
  const form = new FormData();
  for (const [k, v] of Object.entries(base)) if (v !== undefined) form.set(k, v);
  return form;
}

describe('validateEnquiry', () => {
  it('accepts a valid enquiry', () => {
    const result = validateEnquiry(fd(), NOW);
    expect(result.kind).toBe('ok');
    if (result.kind !== 'ok') return;
    expect(result.enquiry.name).toBe('Jane Doe');
    expect(result.enquiry.company).toBeUndefined();
    expect(result.enquiry.service).toBeUndefined();
  });

  it('trims and accepts mixed-case email', () => {
    const result = validateEnquiry(fd({ email: '  Jane@Acme.COM ' }), NOW);
    expect(result.kind).toBe('ok');
    if (result.kind !== 'ok') return;
    expect(result.enquiry.email).toBe('Jane@Acme.COM');
  });

  it('flags each required field with the exact copy', () => {
    const result = validateEnquiry(fd({ name: ' ', email: '', message: '' }), NOW);
    expect(result.kind).toBe('invalid');
    if (result.kind !== 'invalid') return;
    expect(result.errors).toEqual({
      name: 'Please tell us your name.',
      email: 'Please enter a valid email address.',
      message: 'Please add a few more details (at least 20 characters).',
    });
    expect(result.values.name).toBe(' ');
  });

  it('rejects an invalid email address', () => {
    const result = validateEnquiry(fd({ email: 'jane@acme' }), NOW);
    expect(result.kind === 'invalid' && result.errors.email).toBe('Please enter a valid email address.');
  });

  it('rejects message shorter than 20 and longer than 5000', () => {
    const short = validateEnquiry(fd({ message: 'Too short' }), NOW);
    expect(short.kind === 'invalid' && short.errors.message).toBe(
      'Please add a few more details (at least 20 characters).',
    );
    const long = validateEnquiry(fd({ message: 'x'.repeat(5001) }), NOW);
    expect(long.kind === 'invalid' && long.errors.message).toBe('Please keep your message under 5,000 characters.');
  });

  it('rejects name or company over 100 characters', () => {
    const result = validateEnquiry(fd({ name: 'n'.repeat(101), company: 'c'.repeat(101) }), NOW);
    expect(result.kind === 'invalid' && result.errors).toEqual({
      name: 'Please keep this under 100 characters.',
      company: 'Please keep this under 100 characters.',
    });
  });

  it('keeps known services and drops unknown service values', () => {
    const known = validateEnquiry(fd({ service: 'Mobile apps' }), NOW);
    expect(known.kind === 'ok' && known.enquiry.service).toBe('Mobile apps');
    const other = validateEnquiry(fd({ service: 'Something else' }), NOW);
    expect(other.kind === 'ok' && other.enquiry.service).toBe('Something else');
    const unknown = validateEnquiry(fd({ service: 'Hacking' }), NOW);
    expect(unknown.kind === 'ok' && unknown.enquiry.service).toBeUndefined();
  });

  it('treats honeypot as spam', () => {
    expect(validateEnquiry(fd({ website: 'http://spam.example' }), NOW).kind).toBe('spam');
  });

  it('treats fast submissions as spam', () => {
    expect(validateEnquiry(fd({ startedAt: String(NOW - 1000) }), NOW).kind).toBe('spam');
  });

  it('treats missing or non-numeric startedAt as spam', () => {
    expect(validateEnquiry(fd({ startedAt: undefined }), NOW).kind).toBe('spam');
    expect(validateEnquiry(fd({ startedAt: 'yesterday' }), NOW).kind).toBe('spam');
  });
});
