import Link from 'next/link'
const IMG = ['p11_1', 'p14_1', 'p19_1', 'p22_1', 'p15_1', 'p28_1']
type C = { id: string; title: string; sections: { id: string; done: boolean }[] }
export default function ChapterSlides({ chapters }: { chapters: C[] }) {
  const list = chapters.filter(c => c.sections.length)
  if (!list.length) return null
  return <section className="m-slides" aria-label="Chapitres illustrés"><h2>Tes chapitres</h2><div className="m-row">{list.map((c, i) => {
    const n = c.sections.filter(s => s.done).length, s = c.sections.find(x => !x.done) ?? c.sections[0]
    return <Link key={c.id} href={`/eleve/cours/${c.id}/${s.id}`} className="m-cover">
      <span style={{ backgroundImage: `url(/cours/${IMG[i % IMG.length]}.jpg)` }} />
      <b>{c.title}</b><small>{n} / {c.sections.length} leçons</small><div className="m-bar"><i style={{ width: `${100 * n / c.sections.length}%` }} /></div></Link>
  })}</div></section>
}
