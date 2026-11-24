import type { SendFn } from './handle';

const BREVO_ENDPOINT = 'https://api.brevo.com/v3/smtp/email';
const TIMEOUT_MS = 10_000;

/** "Name <email>" or a bare address → Brevo's sender object. */
export function parseSender(from: string): { name?: string; email: string } {
  const match = from.trim().match(/^(.*?)\s*<([^>]+)>$/);
  if (!match) return { email: from.trim() };
  const name = match[1].trim().replace(/^"|"$/g, '');
  return name ? { name, email: match[2].trim() } : { email: match[2].trim() };
}

/** Sends the enquiry through Brevo's transactional email API (no SDK needed). */
export const brevoSend: SendFn = async (cfg, mail) => {
  try {
    const res = await fetch(BREVO_ENDPOINT, {
      method: 'POST',
      headers: { 'api-key': cfg.apiKey, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        sender: parseSender(cfg.from),
        to: [{ email: cfg.to }],
        replyTo: { email: mail.replyTo },
        subject: mail.subject,
        textContent: mail.text,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      console.error('[contact] Brevo rejected the enquiry email:', res.status, await res.text().catch(() => ''));
      return { ok: false };
    }
    return { ok: true };
  } catch (err) {
    console.error('[contact] Brevo request failed:', err);
    return { ok: false };
  }
};
