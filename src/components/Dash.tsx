// Petits graphiques des tableaux de bord (SVG léger, sans dépendance)
export function Gauge({ value, label }: { value: number; label?: string }) {
  const v = Math.max(0, Math.min(100, value)), N = 40
  const ticks = Array.from({ length: N + 1 }, (_, i) => { const t = Math.PI + (i / N) * Math.PI, c = Math.cos(t), s = Math.sin(t), long = i % 5 === 0
    return <line key={i} x1={110 + c * (long ? 70 : 74)} y1={108 + s * (long ? 70 : 74)} x2={110 + c * 88} y2={108 + s * 88} strokeWidth={long ? 3 : 2} strokeLinecap="round" stroke={i / N <= v / 100 ? 'var(--accent)' : 'var(--line)'} style={{ transition: 'stroke .6s' }} /> })
  return (<div className="gauge" role="img" aria-label={`${label ?? 'Score'} : ${v} %`}><svg viewBox="0 0 220 120">{ticks}</svg><div className="gauge-v"><b>{v}%</b>{label && <small>{label}</small>}</div></div>)
}
export function Spark({ values }: { values: number[] }) {
  const v = values.length > 1 ? values : [0, ...values, ...(values.length ? [] : [0])]; const max = Math.max(100, ...v), w = 160, h = 56
  const pts = v.map((x, i) => [i * (w / Math.max(1, v.length - 1)), h - 4 - (x / max) * (h - 10)])
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
  return (<svg viewBox={`0 0 ${w} ${h}`} width="100%" height="56" aria-hidden="true" preserveAspectRatio="none"><defs><linearGradient id="spk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--accent)" stopOpacity=".4" /><stop offset="1" stopColor="var(--accent)" stopOpacity="0" /></linearGradient></defs>
    <path d={`${d} L${w} ${h} L0 ${h} Z`} fill="url(#spk)" /><path d={d} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>)
}
export function Wave({ amp = 50 }: { amp?: number }) {
  const a = 6 + amp * .22, p = (ph: number, k: number) => Array.from({ length: 61 }, (_, i) => `${i ? 'L' : 'M'}${i * 5} ${40 + Math.sin(i / 6 + ph) * a * k}`).join(' ')
  return (<svg viewBox="0 0 300 80" width="100%" height="64" preserveAspectRatio="none" aria-hidden="true"><path d={p(0, 1)} fill="none" stroke="var(--accent)" strokeWidth="2" opacity=".95" /><path d={p(1.6, .7)} fill="none" stroke="#ff9f0a" strokeWidth="2" opacity=".75" /><path d={p(3.2, .45)} fill="none" stroke="var(--muted)" strokeWidth="1.5" opacity=".6" /></svg>)
}
export function Equalizer({ values }: { values: number[] }) {
  const v = values.length ? values : [0]
  return (<div className="eq" aria-hidden="true">{v.map((x, i) => <i key={i} style={{ height: `${Math.max(10, x)}%`, opacity: x > 0 ? 1 : .35, animationDelay: `${i * .05}s` }} />)}</div>)
}
export function MiniBars({ values, labels }: { values: number[]; labels?: string[] }) {
  const m = Math.max(1, ...values)
  return (<div className="mbars" aria-hidden="true">{values.map((x, i) => <div key={i}><i style={{ height: `${Math.max(8, 100 * x / m)}%`, opacity: x ? 1 : .3 }} />{labels && <span>{labels[i]}</span>}</div>)}</div>)
}
