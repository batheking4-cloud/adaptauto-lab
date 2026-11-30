export default function Loading() {
  return (<div className="max-w-6xl mx-auto p-3 sm:p-5" aria-busy="true" aria-live="polite"><span className="sr-only">Chargement…</span><div className="grid gap-4">
    <div className="glass skel" style={{ height: 64 }} /><div className="grid gap-4 sm:grid-cols-3"><div className="glass skel" style={{ height: 150 }} /><div className="glass skel" style={{ height: 150 }} /><div className="glass skel" style={{ height: 150 }} /></div><div className="glass skel" style={{ height: 220 }} /></div></div>)
}
