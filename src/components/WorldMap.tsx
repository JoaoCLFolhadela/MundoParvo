import { useEffect, useMemo, useRef, useState } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { select } from 'd3-selection';
import { zoom, zoomIdentity, type ZoomBehavior, type ZoomTransform } from 'd3-zoom';
import 'd3-transition';
import { feature } from 'topojson-client';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import type { GeometryCollection, Topology } from 'topojson-specification';
import world from 'world-atlas/countries-50m.json';
import { countries } from '../data';

const WIDTH = 1000;
const HEIGHT = 520;

type CountryFeature = Feature<Geometry, { name: string }>;

// Muted "old atlas" political colours. Each country gets a stable one from its id.
const PALETTE = ['#b9a57a', '#a7b07f', '#c4a27f', '#9fae96', '#c9b48a', '#b49a86', '#a3a988', '#bfae95', '#9db0a2', '#c2a98e'];
const colourFor = (id: string) => PALETTE[(Number(id) * 7 + id.length) % PALETTE.length] ?? PALETTE[0];

interface Props {
  selectedId: string | null;
  onSelect: (id: string, name: string) => void;
}

export function WorldMap({ selectedId, onSelect }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [transform, setTransform] = useState<ZoomTransform>(zoomIdentity);
  const [narrow, setNarrow] = useState(() => window.innerWidth < 700);
  const [hover, setHover] = useState<{ name: string; x: number; y: number; charted: boolean } | null>(null);

  const { features, path, graticule, outline } = useMemo(() => {
    const topo = world as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>;
    const fc = feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { name: string }>;
    const projection = geoNaturalEarth1().fitExtent([[8, 8], [WIDTH - 8, HEIGHT - 8]], { type: 'Sphere' });
    const p = geoPath(projection);
    return {
      features: fc.features.filter((f) => f.properties.name !== 'Antarctica') as CountryFeature[],
      path: p,
      graticule: p(geoGraticule10()) ?? '',
      outline: p({ type: 'Sphere' }) ?? '',
    };
  }, []);

  useEffect(() => {
    const onResize = () => setNarrow(window.innerWidth < 700);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!svgRef.current) return;
    const behaviour = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 12])
      .translateExtent([[0, 0], [WIDTH, HEIGHT]])
      .on('zoom', (e) => setTransform(e.transform));
    zoomRef.current = behaviour;
    select(svgRef.current).call(behaviour);
  }, []);

  // Fly the camera to the selected country, leaving room on the right for the ledger panel.
  useEffect(() => {
    if (!svgRef.current || !zoomRef.current || !selectedId) return;
    const f = features.find((x) => String(x.id) === selectedId);
    if (!f) return;
    const [[x0, y0], [x1, y1]] = path.bounds(f);
    const k = Math.min(4, 0.35 / Math.max((x1 - x0) / WIDTH, (y1 - y0) / HEIGHT));
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    // Where on screen the country should land: left of the ledger on desktop, above the bottom sheet on phones.
    const rect = svgRef.current.getBoundingClientRect();
    const s = (narrow ? Math.max : Math.min)(rect.width / WIDTH, rect.height / HEIGHT);
    const offX = (rect.width - WIDTH * s) / 2;
    const offY = (rect.height - HEIGHT * s) / 2;
    const screenX = narrow ? rect.width / 2 : (rect.width - 474) / 2;
    const screenY = narrow ? rect.height * 0.16 : rect.height / 2;
    const tx = (screenX - offX) / s;
    const ty = (screenY - offY) / s;
    const target = zoomIdentity.translate(tx, ty).scale(Math.max(1.5, k)).translate(-cx, -cy);
    select(svgRef.current).transition().duration(750).call(zoomRef.current.transform, target);
  }, [selectedId, features, path, narrow]);

  const strokeScale = 1 / transform.k;
  const selected = features.find((f) => String(f.id) === selectedId);

  return (
    <div className="map-frame">
      <svg ref={svgRef} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio={narrow ? 'xMidYMid slice' : 'xMidYMid meet'} className="world-map" role="img" aria-label="World map">
        <defs>
          <radialGradient id="sea" cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor="#4f7378" />
            <stop offset="100%" stopColor="#2b4448" />
          </radialGradient>
          <filter id="paper" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.10 0" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
        <g transform={transform.toString()}>
          <path d={outline} fill="url(#sea)" />
          <path d={graticule} fill="none" stroke="#9fc1bd" strokeOpacity={0.18} strokeWidth={0.6 * strokeScale} />
          {features.map((f) => {
            const id = String(f.id);
            const charted = id in countries;
            return (
              <path
                key={id + f.properties.name}
                d={path(f) ?? ''}
                className={`country${charted ? ' charted' : ''}${id === selectedId ? ' selected' : ''}`}
                fill={colourFor(id)}
                strokeWidth={0.5 * strokeScale}
                onMouseMove={(e) => setHover({ name: f.properties.name, x: e.clientX, y: e.clientY, charted })}
                onMouseLeave={() => setHover(null)}
                onClick={() => onSelect(id, f.properties.name)}
              />
            );
          })}
          {/* Banners over charted nations */}
          {features
            .filter((f) => String(f.id) in countries)
            .map((f) => {
              const [x, y] = path.centroid(f);
              return (
                <g key={'pin' + f.id} transform={`translate(${x},${y}) scale(${strokeScale})`} className="pin" pointerEvents="none">
                  <circle r={5} fill="#c9a24a" stroke="#3a2a14" strokeWidth={1.2} />
                  <circle r={2} fill="#3a2a14" />
                </g>
              );
            })}
          {selected && (
            <path d={path(selected) ?? ''} fill="none" stroke="#f3d27a" strokeWidth={2 * strokeScale} pointerEvents="none" className="selected-outline" />
          )}
          <path d={outline} fill="none" stroke="#1d2b2d" strokeWidth={2 * strokeScale} />
        </g>
        <rect width={WIDTH} height={HEIGHT} filter="url(#paper)" pointerEvents="none" fill="#000" />
      </svg>
      {hover && (
        <div className="map-tooltip" style={{ left: hover.x + 14, top: hover.y + 14 }}>
          <strong>{hover.name}</strong>
          <span>{hover.charted ? 'Ledger available' : 'Uncharted'}</span>
        </div>
      )}
      <div className="map-legend">
        <span className="legend-pin" /> Charted nation · {narrow ? 'tap a country, pinch to zoom' : 'scroll to zoom, drag to pan'}
      </div>
    </div>
  );
}
