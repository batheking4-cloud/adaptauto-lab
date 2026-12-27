const P: Record<string, React.ReactNode> = {
  home: <><path d="M3 11l9-8 9 8" /><path d="M5 9.500V21h14V9.500M10 21v-6h4v6" /></>,
  users: <><circle cx="9" cy="8" r="3.500" /><path d="M2.500 20a6.500 6.500 0 0 1 13 0M17 4.500a3.500 3.500 0 0 1 0 7M18 14a6.500 6.500 0 0 1 3.500 6" /></>,
  book: <><path d="M4 19.500A2.500 2.500 0 0 1 6.500 17H20" /><path d="M6.500 2H20v20H6.500A2.500 2.500 0 0 1 4 19.500v-15A2.500 2.500 0 0 1 6.500 2z" /></>,
  check: <><rect x="4" y="4" width="16" height="18" rx="2" /><path d="M9 2h6v4H9zM8.500 13.500l2.500 2.500 4.500-5" /></>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></>,
  son: <><path d="M11 5 6 9H3v6h3l5 4zM15.500 8.500a5 5 0 0 1 0 7M18.500 5.500a9 9 0 0 1 0 13" /></>,
  access: <><circle cx="11" cy="4" r="2" /><path d="M11 7v7h6l3 6M11 10h5M8 11a5.500 5.500 0 1 0 7 7" /></>,
  wheel: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="2.500" /><path d="M3.500 10.500 9.500 12M20.500 10.500 14.500 12M12 14.500V21" /></>,
  bot: <><rect x="4" y="8" width="16" height="12" rx="4" /><path d="M12 8V4M9 13v1M15 13v1M9 17h6" /></>,
  blocs: <><rect x="3" y="3" width="18" height="6" rx="1.500" /><rect x="3" y="13" width="8" height="8" rx="1.500" /><rect x="15" y="13" width="6" height="8" rx="1.500" /></>,
  texte: <path d="M5 6V4h14v2M12 4v16M9 20h6" />,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.800" /><path d="m21 16-5-5L5 20" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  car: <><path d="M4 16v-4l2-5h12l2 5v4zM4 12h16M6 16v3M18 16v3" /></>,
  palette: <><path d="M12 3a9 9 0 0 0 0 18c2 0 2-1.500 1.500-2.500s0-2 1.500-2h3a3 3 0 0 0 3-3C21 7.500 17 3 12 3z" /><path d="M7.500 11h.01M10 7.500h.01M15 7.500h.01" /></>,
  sliders: <><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></>,
  out: <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m21 21-4.300-4.300" /></>,
  cloche: <path d="M18 9a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M10 21h4" />,
  chevron: <path d="m15 6-6 6 6 6" />,
  export: <path d="M12 15V3m0 0L8 7m4-4 4 4M4 14v6h16v-6" />,
}
export default function AIco({ k, size = 20 }: { k: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[k]}</svg>
}
