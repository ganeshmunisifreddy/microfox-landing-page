import { afterEach, describe, expect, it, vi } from 'vitest';
import { brevoSend, parseSender } from './brevo';
import type { ContactConfig } from './config';

const CFG: ContactConfig = {
  apiKey: 'xkeysib-123',
  from: 'Microfox Website <website@microfox.co>',
  to: 'contact@microfox.co',
};
const MAIL = { subject: 'New enquiry from Jane (Acme)', text: 'Name: Jane', replyTo: 'jane@acme.com' };

describe('parseSender', () => {
  it('splits a display name from the address', () => {
    expect(parseSender('Microfox Website <website@microfox.co>')).toEqual({
      name: 'Microfox Website',
      email: 'website@microfox.co',
    });
  });

  it('accepts a bare address', () => {
    expect(parseSender(' website@microfox.co ')).toEqual({ email: 'website@microfox.co' });
  });
});

describe('brevoSend', () => {
  const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  afterEach(() => {
    vi.unstubAllGlobals();
    errorSpy.mockClear();
  });

  it('posts a transactional email with reply-to and returns ok', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('{"messageId":"<1@brevo>"}', { status: 201 }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(brevoSend(CFG, MAIL)).resolves.toEqual({ ok: true });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.brevo.com/v3/smtp/email');
    expect(init.method).toBe('POST');
    expect(init.headers['api-key']).toBe('xkeysib-123');
    expect(init.signal).toBeInstanceOf(AbortSignal);
    expect(JSON.parse(init.body)).toEqual({
      sender: { name: 'Microfox Website', email: 'website@microfox.co' },
      to: [{ email: 'contact@microfox.co' }],
      replyTo: { email: 'jane@acme.com' },
      subject: 'New enquiry from Jane (Acme)',
      textContent: 'Name: Jane',
    });
  });

  it('returns not ok and logs when Brevo rejects the request', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{"code":"unauthorized"}', { status: 401 })));
    await expect(brevoSend(CFG, MAIL)).resolves.toEqual({ ok: false });
    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining('Brevo rejected'), 401, expect.any(String));
  });

  it('returns not ok when the request fails or times out', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new DOMException('timed out', 'TimeoutError')));
    await expect(brevoSend(CFG, MAIL)).resolves.toEqual({ ok: false });
    expect(errorSpy).toHaveBeenCalled();
  });
});
