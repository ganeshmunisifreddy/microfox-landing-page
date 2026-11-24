import { Resend } from 'resend';
import type { ContactConfig } from './config';
import { buildEnquiryEmail } from './email';
import type { ContactState } from './types';
import { readValues, validateEnquiry } from './validate';

export type SendFn = (
  cfg: ContactConfig,
  mail: { subject: string; text: string; replyTo: string },
) => Promise<{ ok: boolean }>;

export const resendSend: SendFn = async (cfg, mail) => {
  try {
    const { error } = await new Resend(cfg.apiKey).emails.send({
      from: cfg.from,
      to: cfg.to,
      subject: mail.subject,
      text: mail.text,
      replyTo: mail.replyTo,
    });
    if (error) console.error('[contact] Resend rejected the enquiry email:', error);
    return { ok: !error };
  } catch (err) {
    console.error('[contact] Resend request failed:', err);
    return { ok: false };
  }
};

export async function handleEnquiry(
  form: FormData,
  deps: { config: ContactConfig | null; send: SendFn; now: number },
): Promise<ContactState> {
  const result = validateEnquiry(form, deps.now);

  if (result.kind === 'spam') {
    // Look successful so bots get no signal; nothing is sent. Logged so a misjudged
    // real enquiry can still be recovered from the server logs.
    const values = readValues(form);
    console.warn('[contact] Enquiry dropped as spam:', values);
    return { status: 'success', name: values.name.trim(), email: values.email.trim() };
  }
  if (result.kind === 'invalid') return { status: 'invalid', errors: result.errors, values: result.values };

  const { enquiry, values } = result;
  if (!deps.config) {
    console.error('[contact] Resend is not configured; enquiry not delivered:', enquiry);
    return { status: 'error', values };
  }

  const mail = { ...buildEnquiryEmail(enquiry, new Date(deps.now)), replyTo: enquiry.email };
  const { ok } = await deps.send(deps.config, mail);
  if (!ok) {
    console.error('[contact] Enquiry email failed to send:', enquiry);
    return { status: 'error', values };
  }
  return { status: 'success', name: enquiry.name, email: enquiry.email };
}
