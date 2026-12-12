import React from 'react';
import type {Domain} from '../data/catalog';

const paper = 'var(--ifm-background-color)';
const wash = 'var(--art-wash)';
const tint = 'var(--art-tint)';

function Orbit() {
  return (
    <g transform="translate(80 55)">
      <ellipse rx="68" ry="16" transform="rotate(-25)" opacity=".65"/>
      <g transform="rotate(22)">
        <circle r="39" fill={wash}/>
        <g strokeWidth="1" opacity=".8">
          {[15, 28, 36].map(r => <ellipse key={r} rx={r} ry="39"/>)}
          <path d="M0 -39V39 M-39 0Q0 18 39 0 M-36 -15Q0 1 36 -15 M-27 -28Q0 -16 27 -28
            M-36 15Q0 31 36 15 M-27 28Q0 40 27 28"/>
        </g>
      </g>
      <g transform="rotate(-25)">
        <path d="M-68 0a68 16 0 0 0 136 0" stroke={paper} strokeWidth="5"/>
        <path d="M-68 0a68 16 0 0 0 136 0" strokeWidth="1.8"/>
        <circle cx="57" cy="8.8" r="3.6" fill="currentColor"/>
      </g>
      <path d="M-51 -30v11m-5.5 -5.5h11 M48 15v9m-4.5 -4.5h9 M-32 38v5m-2.5 -2.5h5"/>
      <circle cx="48" cy="-38" r="2" fill="currentColor"/>
    </g>
  );
}

function Network() {
  const layers = [[32, 55, 78], [16, 42, 68, 94], [16, 42, 68, 94], [32, 55, 78]];
  return (
    <>
      <g strokeWidth="1.05" opacity=".64">
        {layers.slice(1).map((ys, i) => ys.map(y => layers[i].map(z => (
          <line key={`${i}-${y}-${z}`} x1={26 + i * 36} y1={z} x2={62 + i * 36} y2={y}/>
        ))))}
      </g>
      <path d="M26 55 62 16 98 68 134 32 M26 78 62 42 98 42 134 78" strokeWidth="1.6"/>
      {layers.map((ys, i) => ys.map((y, j) => (
        <circle key={`${i}-${y}`} cx={26 + i * 36} cy={y} r="5.3"
          fill={(i + j) % 3 === 1 ? 'currentColor' : wash} strokeWidth="1.7"/>
      )))}
    </>
  );
}

function Processor() {
  return (
    <g strokeLinejoin="round">
      {[-1, 1].map(scale => (
        <g key={scale} transform={`translate(80 0) scale(${scale} 1)`}>
          <path d="M31 39l20 -10h12l6 -3M39 45l27 -13M47 54l13 -6 10 5
            M40 63l20 10h10M32 68l24 12v6M21 73l21 11v8l7 4M10 78l13 7v9" opacity=".65"/>
          {[[70,26],[67,32],[71,53],[71,73],[56,88],[50,97],[23,96]].map(([x,y]) =>
            <circle key={y} cx={x} cy={y} r="1.9" fill={paper}/>)}
          {Array.from({length: 9}, (_, i) => (
            <path key={i} transform={`translate(${i * 5} ${-i * 2.5})`} d="M3 78v6l5 2.5" strokeWidth="2"/>
          ))}
        </g>
      ))}
      <path d="M32 48v12l48 24 48 -24V48" fill={tint}/>
      <path d="M80 84V71l48 -24v13Z" fill="currentColor" opacity=".6"/>
      <path d="m32 48 48 -24 48 24 -48 24Z" fill={wash}/>
      <path d="M43 36v10l37 19 37 -19V36" fill={tint}/>
      <path d="M80 65v-9l37 -20v10Z" fill="currentColor" opacity=".45"/>
      <path d="m43 36 37 -19 37 19 -37 19Z" fill={paper}/>
      <path d="m54 36 26 -13 26 13 -26 13Z" fill={wash}/>
      <path d="m64 36 16 -8 16 8 -16 8Z" fill={tint}/>
      <path d="m72 36 8 -4 8 4 -8 4Z" fill="currentColor"/>
    </g>
  );
}

function Robot() {
  return (
    <>
      <path d="M24 80a61 61 0 0 1 108 -46 M91 96h46M119 29h28M133 11v61"
        opacity=".5" strokeDasharray="3 4"/>
      <path d="m20 91 41 -11 42 11 -42 13Z" fill={wash} strokeWidth="1"/>
      <g fill={tint}>
        <path d="M38 84v6c0 9 46 9 46 0v-6Z"/>
        <ellipse cx="61" cy="84" rx="23" ry="6.5" fill={paper}/>
        <path d="M46 84v-7h30v7c0 5 -30 5 -30 0Z"/>
        <path d="M46 77l5 -17h20l5 17c0 5 -30 5 -30 0Z" fill={wash}/>
        <path d="M66 79l-3 -17h8l5 15Z"/>
        <path d="m54 67 -15 -31 13 -9 19 32Z"/>
        <path d="M49 66 35 36l11 -6 19 31Z" fill={wash}/>
        <path d="m42 23 46 -10 4 14 -40 15Z"/>
        <path d="m41 21 42 -9 3 12 -43 14Z" fill={wash}/>
        <path d="m55 25 17 -4m-18 7 18 -5 M47 44l5 10"/>
        <path d="m89 12 30 24 -6 10 -34 -21Z"/>
        <path d="M82 12l30 24 -5 9 -29 -20Z" fill={wash}/>
        <path d="m92 27 11 9"/>
        <path d="M119 43l7 6 -6 8 -9 -9Z"/>
        <path d="m121 54 11 1 5 9 -4 1 -4 -6h-6v8l5 4 -2 3 -8 -5v-12Z" fill={wash}/>
      </g>
      {[[57,63,11],[44,31,11],[84,19,8],[112,42,7]].map(([x,y,r]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={r} fill={paper} strokeWidth="1.8"/>
          <circle cx={x} cy={y} r={r * .6} fill={tint}/>
          <circle cx={x} cy={y} r={r * .23} fill="currentColor"/>
        </g>
      ))}
    </>
  );
}

// Isometric view of a Gaussian surface. Draw the mesh from back to front.
function Gaussian() {
  const steps = Array.from({length: 17}, (_, i) => (i - 8) / 8);
  const rows = steps.map(y => steps.map(x => {
    const z = 56 * Math.exp(-3 * (x * x + y * y));
    return `${80 + 33 * (x - y)},${(73 + 14 * (x + y) - z).toFixed(2)}`;
  }));
  return (
    <>
      <path strokeDasharray="3 3" opacity=".65" d="M80 5v96 M12 40l136 58 M12 98l136 -58"/>
      <path d="m76 10 4 -6 4 6m61 29 7 -1 -4 6M15 39l-7 -1 4 6"/>
      {rows.slice(1).map((row, i) => (
        <g key={i} strokeWidth="1.05">
          <polygon points={[...rows[i], ...row.slice().reverse()].join(' ')} fill={wash}/>
          <path d={row.map((p, j) => `M${rows[i][j]}L${p}`).join('')}/>
        </g>
      ))}
    </>
  );
}

const art = {all: Orbit, ai: Network, computing: Processor, physical: Robot, mathematics: Gaussian};

export default function DirectionArt({slug}: {slug: Domain | 'all'}) {
  const Drawing = art[slug];
  return (
    <svg aria-hidden="true" viewBox="0 0 160 110" fill="none" stroke="currentColor"
      strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
      <Drawing />
    </svg>
  );
}
