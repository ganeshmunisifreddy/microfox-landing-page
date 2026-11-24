import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders a link with variant class and arrow svg', () => {
    const { container } = render(
      <Button href="#contact" withArrow>
        Start a project
      </Button>,
    );
    const link = screen.getByRole('link', { name: /start a project/i });
    expect(link).toHaveAttribute('href', '#contact');
    expect(link.className).toMatch(/primary/);
    expect(container.querySelector('svg')).not.toBeNull();
  });

  it('renders the ghost variant without an arrow', () => {
    const { container } = render(
      <Button href="#services" variant="ghost">
        See what we build
      </Button>,
    );
    expect(screen.getByRole('link').className).toMatch(/ghost/);
    expect(container.querySelector('svg')).toBeNull();
  });
});
