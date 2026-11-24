'use server';

import { getContactConfig } from '@/lib/contact/config';
import { brevoSend } from '@/lib/contact/brevo';
import { handleEnquiry } from '@/lib/contact/handle';
import type { ContactState } from '@/lib/contact/types';

export async function sendEnquiry(_prev: ContactState, form: FormData): Promise<ContactState> {
  return handleEnquiry(form, { config: getContactConfig(), send: brevoSend, now: Date.now() });
}
