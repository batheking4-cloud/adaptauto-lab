export default function Astro() {
  const w = 'var(--as-w)', g = 'var(--as-g)', p = 'var(--t-p)'
  return (<svg className="astro" viewBox="0 0 320 380" role="img" aria-label="Astronaute tenant un volant">
    <g className="as-float" stroke={g} strokeWidth="3" strokeLinejoin="round">
      <rect x="92" y="135" width="136" height="120" rx="30" fill={g} />
      <path d="M128 265l-26 70q-8 22 18 24h22q10-3 8-18l8-62zM192 265l26 70q8 22-18 24h-22q-10-3-8-18l-8-62z" fill={w} />
      <path d="M102 340h44M174 340h44" stroke={p} strokeWidth="9" />
      <rect x="104" y="145" width="112" height="140" rx="48" fill={w} />
      <rect x="130" y="166" width="60" height="30" rx="9" fill={g} /><circle cx="145" cy="181" r="6" fill={p} stroke="none" /><circle cx="175" cy="181" r="6" fill="var(--t-a)" stroke="none" />
      <circle cx="160" cy="92" r="72" fill={w} />
      <rect x="108" y="56" width="104" height="76" rx="38" fill="#0b1020" />
      <path d="M126 80q10-14 28-16" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <g className="as-shade"><rect x="108" y="56" width="104" height="76" rx="38" fill={p} /><path d="M130 96q10 8 20 0M170 96q10 8 20 0" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></g>
      <g className="as-drive">
        <path d="M112 172q-52 24-30 78l36 6M208 172q52 24 30 78l-36 6" fill="none" stroke={w} strokeWidth="30" strokeLinecap="round" />
        <g fill="none" stroke="var(--as-v)" strokeLinecap="round"><circle cx="160" cy="256" r="52" strokeWidth="13" /><path d="M110 252q50-16 100 0M160 258v48" strokeWidth="10" /><circle cx="160" cy="256" r="13" fill={p} strokeWidth="5" /></g>
        <circle cx="112" cy="252" r="18" fill={w} /><circle cx="208" cy="252" r="18" fill={w} />
      </g>
    </g></svg>)
}
