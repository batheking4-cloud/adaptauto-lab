export default function RoadHero({ title, sub, onRegister }: { title: string; sub: string; onRegister: () => void }) {
  return (<section id="top" className="sx-scene kh" data-scene><div className="sx-stick">
    <svg className="kh-road" viewBox="0 130 800 370" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path className="edge" pathLength="1" d="M392 190 L40 500 M408 190 L760 500" /><path className="horizon" d="M-900 190 H1700" />
      <path className="mid" d="M400 192 L400 500" />
      <g transform="translate(590 150)"><path d="M14 92V190" /><rect width="28" height="92" rx="14" /><circle className="r" cx="14" cy="18" r="8" /><circle className="o" cx="14" cy="46" r="8" /><circle className="g" cx="14" cy="74" r="8" /></g>
      <g transform="translate(180 205)"><circle r="24" className="ban" /><text textAnchor="middle" dy="6">50</text><path d="M0 24V110" /></g>
      <g transform="translate(265 185)"><path d="M0 -16 L17 14 H-17 Z" className="ban" /><path d="M0 14V62" /></g>
      <g className="wheel" transform="translate(400 468)"><g><circle r="78" /><circle r="17" /><path d="M-76 -12 L-17 0 M76 -12 L17 0 M0 17 V77" /></g></g>
    </svg>
    <div className="kh-copy"><p>AUTO’NOMIE · École de conduite</p><h1>{title}</h1><p className="s">{sub}</p>
      <div className="sx-cta"><a className="sx-pill pri" href="#espace">Découvrir</a><button type="button" className="sx-pill" onClick={onRegister}>S’inscrire</button></div></div>
  </div></section>)
}
