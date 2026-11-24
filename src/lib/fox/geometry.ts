// The faceted fox: the logo's three planes (two ears + diamond face) subdivided into
// 20 lit facets. This module is the single place a future logo change touches.

export type Vec3 = [number, number, number];
export type Facet = { points: string; normal: Vec3; centroid: [number, number] };
export type Light = { x: number; y: number };

export const FOX_VIEWBOX = { width: 600, height: 530 } as const;
export const DEFAULT_LIGHT: Light = { x: 210, y: 90 };

// x, y in viewBox units; z is a height used only for lighting.
const V: Record<string, Vec3> = {
  eA: [42, 40, 0], eP: [66, 152, 34], eB: [88, 268, 10], eC: [172, 164, 46],
  rA: [558, 40, 0], rP: [534, 152, 34], rB: [512, 268, 10], rC: [428, 164, 46],
  TL: [180, 168, 24], C: [300, 168, 78], TR: [420, 168, 24],
  OL: [92, 278, 0], OR: [508, 278, 0],
  EL: [226, 234, 70], ER: [374, 234, 70], N: [300, 292, 128],
  SL: [202, 330, 52], SR: [398, 330, 52], SN: [300, 408, 96],
  CH: [300, 490, 18],
};

const T: [string, string, string][] = [
  ['eA', 'eC', 'eP'], ['eP', 'eC', 'eB'],
  ['rA', 'rP', 'rC'], ['rP', 'rB', 'rC'],
  ['TL', 'C', 'EL'], ['C', 'N', 'EL'], ['C', 'ER', 'N'], ['C', 'TR', 'ER'],
  ['TL', 'EL', 'OL'], ['TR', 'OR', 'ER'],
  ['OL', 'EL', 'SL'], ['OR', 'SR', 'ER'],
  ['EL', 'N', 'SL'], ['ER', 'SR', 'N'],
  ['SL', 'N', 'SN'], ['SR', 'SN', 'N'],
  ['OL', 'SL', 'CH'], ['OR', 'CH', 'SR'],
  ['SL', 'SN', 'CH'], ['SN', 'SR', 'CH'],
];

/** Shadow → fox orange → amber → highlight. */
export const FACET_RAMP: Vec3[] = [
  [0x22, 0x0c, 0x04],
  [0x6e, 0x26, 0x04],
  [0xd6, 0x4e, 0x00],
  [0xff, 0x67, 0x01],
  [0xfe, 0x9d, 0x02],
  [0xff, 0xd6, 0x96],
];
const STOPS = [0, 0.22, 0.45, 0.62, 0.82, 1];
const LIGHT_HEIGHT = 420;
const AMBIENT = 0.14;

function rampColor(t: number): string {
  const v = Math.min(1, Math.max(0, t));
  let i = 0;
  while (i < STOPS.length - 2 && v > STOPS[i + 1]) i++;
  const k = (v - STOPS[i]) / (STOPS[i + 1] - STOPS[i]);
  const a = FACET_RAMP[i];
  const b = FACET_RAMP[i + 1];
  return `rgb(${a.map((c, j) => Math.round(c + (b[j] - c) * k)).join(',')})`;
}

export function buildFacets(): Facet[] {
  return T.map((tri) => {
    const [p0, p1, p2] = tri.map((k) => V[k]);
    const u = p1.map((c, i) => c - p0[i]);
    const w = p2.map((c, i) => c - p0[i]);
    let n: Vec3 = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    if (n[2] < 0) n = [-n[0], -n[1], -n[2]];
    const len = Math.hypot(...n);
    n = [n[0] / len, n[1] / len, n[2] / len];
    return {
      points: [p0, p1, p2].map((p) => `${p[0]},${p[1]}`).join(' '),
      normal: n,
      centroid: [(p0[0] + p1[0] + p2[0]) / 3, (p0[1] + p1[1] + p2[1]) / 3],
    };
  });
}

/** Lambert-style shading from a point light hovering over the fox at `light`. */
export function facetFill(f: Facet, light: Light): string {
  const l = [light.x - f.centroid[0], light.y - f.centroid[1], LIGHT_HEIGHT];
  const len = Math.hypot(l[0], l[1], l[2]);
  const d = (f.normal[0] * l[0] + f.normal[1] * l[1] + f.normal[2] * l[2]) / len;
  return rampColor(AMBIENT + Math.max(0, d) ** 1.5 * 0.98);
}
