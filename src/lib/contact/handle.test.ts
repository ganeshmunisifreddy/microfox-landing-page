import { afterEach, describe, expect, it, vi } from 'vitest';
import { handleEnquiry, type SendFn } from './handle';
import type { ContactConfig } from './config';

const NOW = 1_800_000_000_000;
const CONFIG: ContactConfig = { apiKey: 're_123', from: 'Site <w@microfox.co>', to: 'contact@microfox.co' };

function fd(overrides: Record<string, string> = {}) {
  const form = new FormData();
  const base = {
    name: 'Jane',
    email: 'jane@acme.com',
    company: 'Acme',
    service: '',
    message: 'We need a customer portal for our delivery partners.',
    website: '',
    startedAt: String(NOW - 10_000),
    ...overrides,
  };
  for (const [k, v] of Object.entries(base)) form.set(k, v);
  return form;
}

describe('handleEnquiry', () => {
  const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  afterEach(() => errorSpy.mockClear());

  it('sends once with reply-to and returns success', async () => {
    const send = vi.fn<SendFn>().mockResolvedValue({ ok: true });
    const state = await handleEnquiry(fd(), { config: CONFIG, send, now: NOW });
    expect(state).toEqual({ status: 'success', name: 'Jane', email: 'jane@acme.com' });
    expect(send).toHaveBeenCalledTimes(1);
    const [cfg, mail] = send.mock.calls[0];
    expect(cfg).toBe(CONFIG);
    expect(mail.replyTo).toBe('jane@acme.com');
    expect(mail.subject.startsWith('New enquiry from Jane')).toBe(true);
  });

  it('spam returns success without sending', async () => {
    const send = vi.fn<SendFn>();
    const state = await handleEnquiry(fd({ website: 'x' }), { config: CONFIG, send, now: NOW });
    expect(state.status).toBe('success');
    expect(send).not.toHaveBeenCalled();
  });

  it('logs dropped spam so a misjudged enquiry is recoverable', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await handleEnquiry(fd({ website: 'x' }), { config: CONFIG, send: vi.fn<SendFn>(), now: NOW });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('dropped as spam'), expect.objectContaining({ email: 'jane@acme.com' }));
    warn.mockRestore();
  });

  it('returns invalid without sending', async () => {
    const send = vi.fn<SendFn>();
    const state = await handleEnquiry(fd({ email: 'nope' }), { config: CONFIG, send, now: NOW });
    expect(state.status).toBe('invalid');
    expect(send).not.toHaveBeenCalled();
  });

  it('returns error with values when send fails', async () => {
    const send = vi.fn<SendFn>().mockResolvedValue({ ok: false });
    const state = await handleEnquiry(fd(), { config: CONFIG, send, now: NOW });
    expect(state.status).toBe('error');
    expect(state.status === 'error' && state.values.message).toBe(
      'We need a customer portal for our delivery partners.',
    );
    expect(errorSpy).toHaveBeenCalled();
  });

  it('never reports success without config', async () => {
    const send = vi.fn<SendFn>();
    const state = await handleEnquiry(fd(), { config: null, send, now: NOW });
    expect(state.status).toBe('error');
    expect(send).not.toHaveBeenCalled();
    expect(errorSpy).toHaveBeenCalled();
  });
});
