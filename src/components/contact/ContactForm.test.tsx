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
    const action = vi.fn<Action>(() => new Promise<ContactState>(() => {}));
    await submitWith(action);
    await waitFor(() => expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled());
    expect(action).toHaveBeenCalledTimes(1);
  });
});
