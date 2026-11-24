import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { FacetedFox } from './FacetedFox';

function stubMatchMedia(matches: (q: string) => boolean) {
  window.matchMedia = vi.fn((query: string) => ({
    matches: matches(query),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia;
}

describe('FacetedFox', () => {
  it('renders 20 polygons and an accessible name', () => {
    const { container } = render(<FacetedFox label="Microfox faceted fox" />);
    expect(screen.getByRole('img', { name: 'Microfox faceted fox' })).toBeInTheDocument();
    const polys = container.querySelectorAll('polygon');
    expect(polys).toHaveLength(20);
    polys.forEach((p) => expect(p.getAttribute('fill')).toMatch(/^rgb\(/));
  });

  it('does not animate under reduced motion', () => {
    stubMatchMedia((q) => q.includes('reduce') || q.includes('pointer: fine'));
    const raf = vi.spyOn(window, 'requestAnimationFrame');
    const { container } = render(<FacetedFox label="fox" interactive />);
    const before = [...container.querySelectorAll('polygon')].map((p) => p.getAttribute('fill'));
    fireEvent.pointerMove(window, { clientX: 900, clientY: 900 });
    const after = [...container.querySelectorAll('polygon')].map((p) => p.getAttribute('fill'));
    expect(after).toEqual(before);
    expect(raf).not.toHaveBeenCalled();
    raf.mockRestore();
  });

  it('follows the pointer when interactive on a fine pointer', () => {
    stubMatchMedia((q) => q.includes('pointer: fine'));
    const raf = vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 1);
    const rect = vi
      .spyOn(Element.prototype, 'getBoundingClientRect')
      .mockReturnValue({ left: 0, top: 0, width: 600, height: 530 } as DOMRect);
    render(<FacetedFox label="fox" interactive />);
    fireEvent.pointerMove(window, { clientX: 900, clientY: 900 });
    expect(raf).toHaveBeenCalled();
    raf.mockRestore();
    rect.mockRestore();
  });
});
