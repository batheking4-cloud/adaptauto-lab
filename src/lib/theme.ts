export type Theme = { mode: 'dark' | 'light'; palette: string; custom: Record<string, string> }
export const DEFAUT: Theme = { mode: 'dark', palette: 'Rouge & Noir', custom: {} }
// principale, secondaire, accent, fond sombre, carte sombre
export const PALETTES: Record<string, string[]> = { 'Rouge & Noir': ['#e5232e', '#8f1119', '#ff5a63', '#0a0a0b', '#17171a'], 'Gris sidéral': ['#8e96a3', '#4a505a', '#c3cad4', '#1b1d21', '#292c32'], 'Bleu nuit': ['#4f6fd8', '#23336b', '#8ea6ff', '#0a0f1f', '#141c36'], 'Bleu électrique': ['#0a84ff', '#0050a8', '#4fd1ff', '#05080f', '#101826'], 'Vert émeraude': ['#10a372', '#0f5c43', '#6fe0b5', '#07110d', '#10201a'], Violet: ['#8b5cf6', '#4c2a99', '#c4a7ff', '#0e0a17', '#1b142b'], 'Orange & Anthracite': ['#f57c1f', '#9a4708', '#ffb066', '#16181b', '#24272c'], 'Blanc & Argent': ['#6b7280', '#9ca3af', '#c9ced6', '#111214', '#1d1f23'] }
export const CHAMPS: [string, string][] = [['p', 'Principale'], ['s', 'Secondaire'], ['a', 'Accentuation'], ['btn', 'Boutons'], ['text', 'Textes'], ['bg', 'Arrière-plans'], ['card', 'Cartes']]
const lum = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4).reduce((t, c, i) => t + c * [.2126, .7152, .0722][i], 0)
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05) }
const sur = (bg: string) => ratio('#ffffff', bg) >= 4 ? '#ffffff' : '#000000'
export function tokens(t: Theme): Record<string, string> {
  const [p, s, a, dbg, dcard] = PALETTES[t.palette] ?? PALETTES['Rouge & Noir'], d = t.mode === 'dark'
  const v: Record<string, string> = { p, s, a, btn: p, bg: d ? dbg : '#f7f7f8', card: d ? dcard : '#ffffff', text: d ? '#f5f5f6' : '#141416' }
  for (const [k, c] of Object.entries(t.custom ?? {})) if (/^#[0-9a-f]{6}$/i.test(c)) v[k] = c
  if (ratio(v.text, v.bg) < 4.5) v.text = sur(v.bg)
  if (ratio(v.text, v.card) < 4.5) v.card = v.bg
  v.link = ratio(v.p, v.bg) >= 3 && ratio(v.p, v.card) >= 3 ? v.p : v.text
  v.on = sur(v.btn)
  return v
}
export const css = (t: Theme) => { const v = tokens(t); return `:root{${Object.entries(v).map(([k, c]) => `--t-${k}:${c}`).join(';')}}
html:root,html [data-mode]{--bg:var(--t-bg);--text:var(--t-text);--muted:color-mix(in srgb,var(--t-text) 72%,var(--t-bg));--surf:var(--t-card);--line:color-mix(in srgb,var(--t-text) 16%,transparent);--accent:var(--t-btn);color-scheme:${t.mode === 'light' ? 'light' : 'dark'}}
html .v1{--g:var(--t-link);--m:var(--t-btn);--i:var(--t-text);background:var(--t-bg)}
html .v1 .v-btn:not(.line):not(.glass){color:var(--t-on)}html .v1 .v-btn.line{color:var(--t-text)}
html .v1 :is(.v-grid>article,.v-grid>li,.v-car figure,.v-faq details[open],.v-panel,.pa>article){background:var(--t-card);color:var(--t-text);border-color:var(--line)}
html .v1 .v-warm{background:linear-gradient(var(--t-bg) 55%,color-mix(in srgb,var(--t-s) 30%,var(--t-bg)))}
html .v1 .v-color{background:color-mix(in srgb,var(--t-s) 30%,var(--t-bg))}html .v1 .v-foot{background:#08080a;color:#fff}` }
