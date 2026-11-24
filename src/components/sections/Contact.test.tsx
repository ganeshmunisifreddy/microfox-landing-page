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

  it('fallback shows the email and reply promise once each', () => {
    vi.mocked(getContactConfig).mockReturnValue(null);
    render(<Contact startedAt={0} />);
    expect(screen.getAllByRole('link', { name: 'contact@microfox.co' })).toHaveLength(1);
    expect(screen.getAllByText('We reply within one business day.')).toHaveLength(1);
    expect(screen.getByText('Bangalore, India')).toBeInTheDocument();
  });

  it('renders the form when email sending is configured', () => {
    vi.mocked(getContactConfig).mockReturnValue({ apiKey: 'k', from: 'f', to: 't' });
    const { container } = render(<Contact startedAt={0} />);
    expect(container.querySelector('form')).not.toBeNull();
  });
});
