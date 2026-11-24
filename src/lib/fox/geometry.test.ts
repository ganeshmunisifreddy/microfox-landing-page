import { describe, expect, it } from 'vitest';
import { DEFAULT_LIGHT, buildFacets, facetFill } from './geometry';

function luminance(rgb: string) {
  const [r, g, b] = rgb.match(/\d+/g)!.map(Number);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

describe('fox geometry', () => {
  it('builds 20 facets with unit normals facing the viewer', () => {
    const facets = buildFacets();
    expect(facets).toHaveLength(20);
    for (const f of facets) {
      expect(Math.hypot(...f.normal)).toBeCloseTo(1, 6);
      expect(f.normal[2]).toBeGreaterThan(0);
    }
  });

  it('facets facing the light are brighter', () => {
    const facets = buildFacets();
    // Take the most tilted facet and light it from the side it faces vs. the opposite side.
    const f = facets.reduce((a, b) => (Math.hypot(b.normal[0], b.normal[1]) > Math.hypot(a.normal[0], a.normal[1]) ? b : a));
    const [nx, ny] = f.normal;
    const lit = facetFill(f, { x: f.centroid[0] + nx * 600, y: f.centroid[1] + ny * 600 });
    const unlit = facetFill(f, { x: f.centroid[0] - nx * 600, y: f.centroid[1] - ny * 600 });
    expect(luminance(lit)).toBeGreaterThan(luminance(unlit));
  });

  it('facetFill returns an rgb() colour within the ramp', () => {
    for (const f of buildFacets()) {
      const fill = facetFill(f, DEFAULT_LIGHT);
      expect(fill).toMatch(/^rgb\(\d+,\d+,\d+\)$/);
      const [r] = fill.match(/\d+/g)!.map(Number);
      expect(r).toBeGreaterThanOrEqual(34);
      expect(r).toBeLessThanOrEqual(255);
    }
  });
});
