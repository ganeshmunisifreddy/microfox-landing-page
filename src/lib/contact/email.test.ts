import { describe, expect, it } from 'vitest';
import { buildEnquiryEmail } from './email';

const AT = new Date('2026-11-24T06:30:00Z'); // 12:00 IST

describe('buildEnquiryEmail', () => {
  it('subject names the sender and company', () => {
    const { subject } = buildEnquiryEmail(
      { name: 'Jane', email: 'jane@acme.com', company: 'Acme', message: 'm'.repeat(30) },
      AT,
    );
    expect(subject).toBe('New enquiry from Jane (Acme)');
  });

  it('subject collapses newlines and caps length', () => {
    const { subject } = buildEnquiryEmail(
      { name: 'Jane\r\nBcc: x', email: 'jane@acme.com', company: 'Acme', message: 'm'.repeat(30) },
      AT,
    );
    expect(subject).not.toMatch(/[\r\n]/);
    expect(subject.startsWith('New enquiry from Jane Bcc: x (Acme)')).toBe(true);

    const long = buildEnquiryEmail({ name: 'n'.repeat(300), email: 'a@b.co', message: 'm'.repeat(30) }, AT);
    expect(long.subject.length).toBeLessThanOrEqual(150);
  });

  it('body lists every field and IST time', () => {
    const { text } = buildEnquiryEmail(
      {
        name: 'Jane Doe',
        email: 'jane@acme.com',
        service: 'Something else',
        message: 'Line one\nLine two of the project details.',
      },
      AT,
    );
    expect(text).toContain('Name: Jane Doe');
    expect(text).toContain('Email: jane@acme.com');
    expect(text).toContain('Company: —');
    expect(text).toContain('Service: Something else');
    expect(text).toContain('Line one\nLine two of the project details.');
    expect(text).toMatch(/Submitted: .*12:00.*IST/i);
  });
});
