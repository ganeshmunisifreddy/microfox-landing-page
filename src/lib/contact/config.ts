import { site } from '@/content/site';

export type ContactConfig = { apiKey: string; from: string; to: string };

/** Resend settings from the environment, or null when the form can't send yet. */
export function getContactConfig(env: Record<string, string | undefined> = process.env): ContactConfig | null {
  const apiKey = env.RESEND_API_KEY?.trim();
  const from = env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !from) return null;
  return { apiKey, from, to: env.CONTACT_TO_EMAIL?.trim() || site.email };
}
