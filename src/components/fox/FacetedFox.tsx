'use client';

import { useEffect, useRef } from 'react';
import { DEFAULT_LIGHT, FOX_VIEWBOX, buildFacets, facetFill, type Light } from '@/lib/fox/geometry';
import styles from './FacetedFox.module.css';

const FACETS = buildFacets();
const EASE = 0.08;

type Props = { label: string; interactive?: boolean; className?: string };

export function FacetedFox({ label, interactive = false, className }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!interactive) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const svg = svgRef.current;
    if (!fine || reduce || !svg) return;

    const polys = svg.querySelectorAll('polygon');
    const cur: Light = { ...DEFAULT_LIGHT };
    let target: Light = { ...DEFAULT_LIGHT };
    let frame = 0;

    const paint = () => {
      FACETS.forEach((f, i) => polys[i]?.setAttribute('fill', facetFill(f, cur)));
      const wrap = wrapRef.current;
      if (wrap) {
        wrap.style.setProperty('--spill-x', `${((cur.x - FOX_VIEWBOX.width / 2) * 0.06).toFixed(1)}px`);
        wrap.style.setProperty('--spill-y', `${((cur.y - FOX_VIEWBOX.height / 2) * 0.04).toFixed(1)}px`);
      }
    };
    const tick = () => {
      cur.x += (target.x - cur.x) * EASE;
      cur.y += (target.y - cur.y) * EASE;
      paint();
      frame = Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      if (!r.width || !r.height) return;
      target = {
        x: ((e.clientX - r.left) / r.width) * FOX_VIEWBOX.width,
        y: ((e.clientY - r.top) / r.height) * FOX_VIEWBOX.height,
      };
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [interactive]);

  return (
    <div ref={wrapRef} className={[styles.wrap, className].filter(Boolean).join(' ')}>
      <svg
        ref={svgRef}
        className={styles.svg}
        viewBox={`0 0 ${FOX_VIEWBOX.width} ${FOX_VIEWBOX.height}`}
        role="img"
        aria-label={label}
      >
        {FACETS.map((f) => (
          <polygon key={f.points} points={f.points} fill={facetFill(f, DEFAULT_LIGHT)} />
        ))}
      </svg>
    </div>
  );
}
