import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { getContactConfig } from '@/lib/contact/config';
import { Contact } from './Contact';

vi.mock('@/lib/contact/config', () => ({ getContactConfig: vi.fn() }));
vi.mock('@/app/actions/contact', () => ({ sendEnquiry: vi.fn() }));

describe('Contact', () => {
  it('renders fallback panel when not configured', () => {
    vi.mocked(getContactConfig).mockReturnValue(null);
    const { container } = render(<Contact startedAt={0} />);
    expect(screen.getByRole('heading', { name: 'Tell us about your project.' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'contact@microfox.co' })[0]).toHaveAttribute('href', 'mailto:contact@microfox.co');
    expect(container.querySelector('form')).toBeNull();
    expect(container.querySelector('#contact')).not.toBeNull();
  });

  it('renders the form when Resend is configured', () => {
    vi.mocked(getContactConfig).mockReturnValue({ apiKey: 'k', from: 'f', to: 't' });
    const { container } = render(<Contact startedAt={0} />);
    expect(container.querySelector('form')).not.toBeNull();
  });
});
