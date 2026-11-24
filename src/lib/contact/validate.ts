import { services, somethingElse } from '@/content/site';
import type { Enquiry, EnquiryValues, FieldErrors } from './types';

/** Submissions faster than this after the form rendered are treated as bots. */
export const MIN_FILL_MS = 3000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_SERVICES = new Set([...services.map((s) => s.name), somethingElse]);

const MSG = {
  name: 'Please tell us your name.',
  email: 'Please enter a valid email address.',
  messageShort: 'Please add a few more details (at least 20 characters).',
  messageLong: 'Please keep your message under 5,000 characters.',
  tooLong: 'Please keep this under 100 characters.',
};

export type ValidationResult =
  | { kind: 'spam' }
  | { kind: 'invalid'; errors: FieldErrors; values: EnquiryValues }
  | { kind: 'ok'; enquiry: Enquiry; values: EnquiryValues };

function str(form: FormData, key: string): string {
  const v = form.get(key);
  return typeof v === 'string' ? v : '';
}

/** The five visible fields exactly as submitted, for re-filling the form. */
export function readValues(form: FormData): EnquiryValues {
  return {
    name: str(form, 'name'),
    email: str(form, 'email'),
    company: str(form, 'company'),
    service: str(form, 'service'),
    message: str(form, 'message'),
  };
}

export function validateEnquiry(form: FormData, now: number): ValidationResult {
  const values = readValues(form);

  const startedAt = Number(str(form, 'startedAt') || NaN);
  if (str(form, 'website').trim() !== '' || !Number.isFinite(startedAt) || now - startedAt < MIN_FILL_MS) {
    return { kind: 'spam' };
  }

  const name = values.name.trim();
  const email = values.email.trim();
  const company = values.company.trim();
  const service = values.service.trim();
  const message = values.message.trim();

  const errors: FieldErrors = {};
  if (!name) errors.name = MSG.name;
  else if (name.length > 100) errors.name = MSG.tooLong;
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) errors.email = MSG.email;
  if (company.length > 100) errors.company = MSG.tooLong;
  if (message.length < 20) errors.message = MSG.messageShort;
  else if (message.length > 5000) errors.message = MSG.messageLong;

  if (Object.keys(errors).length > 0) return { kind: 'invalid', errors, values };

  return {
    kind: 'ok',
    values,
    enquiry: {
      name,
      email,
      company: company || undefined,
      service: ALLOWED_SERVICES.has(service) ? service : undefined,
      message,
    },
  };
}
