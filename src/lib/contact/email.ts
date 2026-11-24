import type { Enquiry } from './types';

const SUBJECT_MAX = 150;

const istFormat = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  dateStyle: 'medium',
  timeStyle: 'short',
  hourCycle: 'h23',
});

/** Plain-text email (no HTML part), so visitor input needs no HTML escaping. */
export function buildEnquiryEmail(e: Enquiry, submittedAt: Date): { subject: string; text: string } {
  const who = e.company ? `${e.name} (${e.company})` : e.name;
  const subject = `New enquiry from ${who}`.replace(/\s+/g, ' ').trim().slice(0, SUBJECT_MAX);

  const text = [
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    `Company: ${e.company ?? '—'}`,
    `Service: ${e.service ?? '—'}`,
    `Submitted: ${istFormat.format(submittedAt)} IST`,
    '',
    'Message:',
    e.message,
  ].join('\n');

  return { subject, text };
}
