import { ImageResponse } from 'next/og';
import { hero } from '@/content/site';
import { DEFAULT_LIGHT, FOX_VIEWBOX, buildFacets, facetFill } from '@/lib/fox/geometry';

export const alt = 'Microfox Technologies: we build your software like it’s our own product.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  const facets = buildFacets();
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#0B0C10',
          color: '#F4F2EE',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', width: 620 }}>
          <div style={{ fontSize: 28, letterSpacing: 6, fontWeight: 700 }}>MICROFOX</div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 68, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>
            <span>{hero.headingLead}</span>
            <span style={{ color: '#FE9D02' }}>{hero.headingEmphasis}</span>
          </div>
          <div style={{ fontSize: 26, color: '#A9ADB8' }}>microfox.co · Bengaluru, India</div>
        </div>
        <svg width={420} height={371} viewBox={`0 0 ${FOX_VIEWBOX.width} ${FOX_VIEWBOX.height}`}>
          {facets.map((f) => (
            <polygon
              key={f.points}
              points={f.points}
              fill={facetFill(f, DEFAULT_LIGHT)}
              stroke="#0B0C10"
              strokeWidth={3.5}
              strokeLinejoin="round"
            />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
