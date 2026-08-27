import React from 'react';

/**
 * Plan-view drawing of a tent footprint with dimension lines and the perimeter
 * safety area. This is the outline language of the manual used as a page graphic:
 * 1px lines, square corners, no fills.
 */
export function PlanFigure({ width = 20, depth = 10, safety = 1.5, tables = 0, unitLabel = 'm', tone = 'light', style }) {
  const line = tone === 'dark' ? 'rgba(255,255,255,.5)' : 'var(--jv-grafito-500)';
  const strong = tone === 'dark' ? '#fff' : 'var(--jv-grafito-700)';
  const text = tone === 'dark' ? 'rgba(255,255,255,.8)' : 'var(--text-muted)';
  const pad = 34, scale = 18;
  const w = width * scale, d = depth * scale, s = safety * scale;
  const vbW = w + s * 2 + pad * 2, vbH = d + s * 2 + pad * 2;
  const ox = pad + s, oy = pad + s;

  const cols = Math.max(0, Math.floor(Math.sqrt(tables * (width / depth))));
  const rows = cols ? Math.ceil(tables / cols) : 0;
  const marks = [];
  for (let i = 0; i < tables; i++) {
    const c = i % cols, r = Math.floor(i / cols);
    marks.push(
      <circle key={i} cx={ox + (w / cols) * (c + 0.5)} cy={oy + (d / rows) * (r + 0.5)} r={Math.min(w / cols, d / rows) * 0.28}
        fill="none" stroke={line} strokeWidth="1" />
    );
  }

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} width="100%" role="img"
      aria-label={`Planta de carpa de ${width} por ${depth} ${unitLabel} con área de seguridad de ${safety} ${unitLabel}`}
      style={{ display: 'block', fontFamily: 'var(--font-sans)', ...style }}>
      {/* safety perimeter */}
      <rect x={ox - s} y={oy - s} width={w + s * 2} height={d + s * 2} fill="none" stroke={line} strokeWidth="1" strokeDasharray="4 4" />
      {/* tent footprint */}
      <rect x={ox} y={oy} width={w} height={d} fill="none" stroke={strong} strokeWidth="1.5" />
      {/* structural bays every 5 m */}
      {Array.from({ length: Math.max(0, Math.round(width / 5) - 1) }, (_, i) => (
        <line key={i} x1={ox + (w / Math.round(width / 5)) * (i + 1)} y1={oy} x2={ox + (w / Math.round(width / 5)) * (i + 1)} y2={oy + d} stroke={line} strokeWidth="1" strokeDasharray="2 5" />
      ))}
      {marks}
      {/* width dimension */}
      <line x1={ox} y1={oy + d + s + 18} x2={ox + w} y2={oy + d + s + 18} stroke={line} strokeWidth="1" />
      <line x1={ox} y1={oy + d + s + 12} x2={ox} y2={oy + d + s + 24} stroke={line} strokeWidth="1" />
      <line x1={ox + w} y1={oy + d + s + 12} x2={ox + w} y2={oy + d + s + 24} stroke={line} strokeWidth="1" />
      <text x={ox + w / 2} y={oy + d + s + 14} textAnchor="middle" fontSize="11" fill={text} letterSpacing=".08em">{width} {unitLabel}</text>
      {/* depth dimension */}
      <line x1={ox + w + s + 18} y1={oy} x2={ox + w + s + 18} y2={oy + d} stroke={line} strokeWidth="1" />
      <line x1={ox + w + s + 12} y1={oy} x2={ox + w + s + 24} y2={oy} stroke={line} strokeWidth="1" />
      <line x1={ox + w + s + 12} y1={oy + d} x2={ox + w + s + 24} y2={oy + d} stroke={line} strokeWidth="1" />
      <text x={ox + w + s + 14} y={oy + d / 2} textAnchor="middle" fontSize="11" fill={text} letterSpacing=".08em"
        transform={`rotate(-90 ${ox + w + s + 14} ${oy + d / 2})`}>{depth} {unitLabel}</text>
      {/* safety label */}
      <text x={ox - s} y={oy - s - 8} fontSize="10" fill={text} letterSpacing=".14em">SEGURIDAD {safety} {unitLabel}</text>
    </svg>
  );
}
