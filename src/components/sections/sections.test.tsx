import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { Nav } from './Nav';
import { Hero } from './Hero';
import { Services } from './Services';
import { Hapo } from './Hapo';
import { HowWeWork } from './HowWeWork';
import { Footer } from './Footer';

describe('page sections', () => {
  it('nav links to sections and contact', () => {
    render(<Nav />);
    expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '#services');
    expect(screen.getByRole('link', { name: 'Contact us' })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: /microfox home/i })).toHaveAttribute('href', '#top');
  });

  it('hero shows headline, primary action to #contact and true proof', () => {
    render(<Hero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("We build your software like it's our own product.");
    expect(screen.getByRole('link', { name: /start a project/i })).toHaveAttribute('href', '#contact');
    expect(screen.getByText('Village Delivery')).toBeInTheDocument();
    expect(screen.getByText('Hapo, in production')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Microfox faceted fox' })).toBeInTheDocument();
  });

  it('hero keeps the cursor hint out of the accessibility tree', () => {
    render(<Hero />);
    const hint = screen.getByText('light follows your cursor');
    expect(hint).toHaveAttribute('aria-hidden', 'true');
  });

  it('services lists five rows plus the something-else row linking to contact', () => {
    render(<Services />);
    const list = screen.getByRole('list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(6);
    expect(within(list).getByRole('link', { name: /tell us what you need/i })).toHaveAttribute('href', '#contact');
    expect(screen.getByText('the same playbook we run on Hapo')).toBeInTheDocument();
  });

  it('hapo hides the visit link while url is null', () => {
    render(<Hapo />);
    expect(screen.getByRole('heading', { name: 'We build Hapo, our own SaaS.' })).toBeInTheDocument();
    expect(screen.getByText('Village Delivery runs on Hapo.')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /visit hapo/i })).toBeNull();
  });

  it('hapo introduces the product: logo, launch status, what it does and what it covers', () => {
    render(<Hapo />);
    expect(screen.getByRole('img', { name: 'Hapo' })).toBeInTheDocument();
    expect(screen.getByText('Launching soon')).toBeInTheDocument();
    expect(screen.getByText('Make it happen.')).toBeInTheDocument();
    expect(screen.getByText(/runs orders, deliveries, stock and staff from one place/)).toBeInTheDocument();
    const modules = screen.getByRole('list', { name: 'What Hapo covers' });
    expect(within(modules).getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      'Store app',
      'Orders & payments',
      'Deliveries & rider app',
      'Warehouse & stock',
      'Wholesale',
      'Staff & attendance',
    ]);
    // The old placeholder copy is gone, and the Microfox fox no longer stands in for Hapo.
    expect(screen.queryByText(/more about it soon/)).toBeNull();
    expect(screen.queryByRole('img', { name: /faceted fox|built by Microfox/i })).toBeNull();
  });

  it('how we work renders four ordered steps', () => {
    const { container } = render(<HowWeWork />);
    const ol = container.querySelector('ol')!;
    expect(within(ol).getAllByRole('listitem').map((li) => li.querySelector('h3')?.textContent)).toEqual([
      'Discover',
      'Design',
      'Build',
      'Support',
    ]);
  });

  it('footer shows year, CIN, office address and email', () => {
    render(<Footer year={2031} />);
    expect(screen.getByText(/© 2031 Microfox Technologies Private Limited/)).toBeInTheDocument();
    expect(screen.getByText(/U58200TS2024PTC182485/)).toBeInTheDocument();
    expect(screen.getByText(/Brookefield, Bengaluru, Karnataka 560048/)).toBeInTheDocument();
    expect(screen.getByText('Office')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'contact@microfox.co' })).toHaveAttribute('href', 'mailto:contact@microfox.co');
  });

  it('no section renders the old product name', () => {
    render(
      <>
        <Nav />
        <Hero />
        <Services />
        <Hapo />
        <HowWeWork />
        <Footer year={2026} />
      </>,
    );
    expect(document.body.textContent).not.toMatch(/bizzz/i);
  });
});
