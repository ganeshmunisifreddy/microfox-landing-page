import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactForm } from './ContactForm';
import type { ContactState, EnquiryValues } from '@/lib/contact/types';

const VALUES: EnquiryValues = {
  name: 'Jane',
  email: 'jane@acme',
  company: 'Acme',
  service: '',
  message: 'We need a customer portal for our partners.',
};

type Action = (prev: ContactState, form: FormData) => Promise<ContactState>;

async function submitWith(action: Action) {
  const user = userEvent.setup();
  render(<ContactForm startedAt={0} action={action} />);
  await user.click(screen.getByRole('button', { name: 'Send message' }));
  return user;
}

describe('ContactForm', () => {
  it('renders labelled fields and privacy line', () => {
    render(<ContactForm startedAt={123} action={vi.fn()} />);
    for (const label of ['Name', 'Work email', 'Company', 'What do you need?', 'Message']) {
      expect(screen.getByLabelText(new RegExp(`^${label.replace('?', '\\?')}`))).toBeInTheDocument();
    }
    expect(screen.getByText('We only use your details to reply to your enquiry.')).toBeInTheDocument();
    expect(screen.queryByLabelText(/website/i)).toBeNull();
    expect(document.querySelector('input[name="startedAt"]')).toHaveValue('123');
    expect(screen.getByRole('option', { name: 'Something else' })).toBeInTheDocument();
  });

  it('shows field errors and keeps typed values', async () => {
    const action = vi.fn<Action>().mockResolvedValue({
      status: 'invalid',
      errors: { email: 'Please enter a valid email address.' },
      values: VALUES,
    });
    await submitWith(action);
    const email = await screen.findByLabelText(/^Work email/);
    expect(email).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
    expect(screen.getByLabelText(/^Name/)).toHaveValue('Jane');
    expect(screen.getByLabelText(/^Message/)).toHaveValue(VALUES.message);
  });

  it('shows success message with name and email', async () => {
    await submitWith(vi.fn<Action>().mockResolvedValue({ status: 'success', name: 'Jane', email: 'jane@acme.com' }));
    expect(
      await screen.findByText("Thanks, Jane. We'll reply to jane@acme.com within one business day."),
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Send message' })).toBeNull();
  });

  it('shows error with mailto fallback', async () => {
    await submitWith(vi.fn<Action>().mockResolvedValue({ status: 'error', values: VALUES }));
    expect(await screen.findByText(/Couldn't send your message/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'contact@microfox.co' })).toHaveAttribute('href', 'mailto:contact@microfox.co');
    expect(screen.getByLabelText(/^Company/)).toHaveValue('Acme');
  });

  it('disables submit while pending', async () => {
    // Settle the action afterwards: React entangles later actions with a still-pending one.
    let settle: (s: ContactState) => void = () => {};
    const action = vi.fn<Action>(() => new Promise<ContactState>((resolve) => (settle = resolve)));
    await submitWith(action);
    await waitFor(() => expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled());
    expect(action).toHaveBeenCalledTimes(1);
    settle({ status: 'success', name: 'Jane', email: 'jane@acme.com' });
    await screen.findByText(/Thanks, Jane/);
  });

  it('keeps values and shows the error when the request itself fails', async () => {
    const user = userEvent.setup();
    render(<ContactForm startedAt={0} action={vi.fn<Action>().mockRejectedValue(new Error('network'))} />);
    await user.type(screen.getByLabelText(/^Company/), 'Acme');
    await user.type(screen.getByLabelText(/^Message/), 'We need a customer portal for our partners.');
    await user.click(screen.getByRole('button', { name: 'Send message' }));
    expect(await screen.findByText(/Couldn't send your message/)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Company/)).toHaveValue('Acme');
    expect(screen.getByLabelText(/^Message/)).toHaveValue('We need a customer portal for our partners.');
  });

  it('announces results in a live region that stays mounted', async () => {
    const user = userEvent.setup();
    render(<ContactForm startedAt={0} action={vi.fn<Action>().mockResolvedValue({ status: 'error', values: VALUES })} />);
    const region = screen.getByRole('status');
    expect(region).toHaveAttribute('aria-live', 'polite');
    await user.click(screen.getByRole('button', { name: 'Send message' }));
    await screen.findByText(/Couldn't send your message/);
    expect(screen.getByRole('status')).toBe(region);
    expect(region).toHaveTextContent(/Couldn't send your message/);
  });

  it('moves focus to the first invalid field', async () => {
    await submitWith(
      vi.fn<Action>().mockResolvedValue({
        status: 'invalid',
        errors: { email: 'Please enter a valid email address.', message: 'Please add a few more details (at least 20 characters).' },
        values: VALUES,
      }),
    );
    await waitFor(() => expect(screen.getByLabelText(/^Work email/)).toHaveFocus());
  });

  it('moves focus to the result message after success or error', async () => {
    await submitWith(vi.fn<Action>().mockResolvedValue({ status: 'success', name: 'Jane', email: 'jane@acme.com' }));
    const msg = await screen.findByText(/Thanks, Jane/);
    await waitFor(() => expect(msg).toHaveFocus());
  });
});
