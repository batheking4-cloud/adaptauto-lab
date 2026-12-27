import { siGooglemaps, siWaze } from 'simple-icons'
import { routeUrl, wazeUrl } from '@/lib/siteShared'
const icone = (i: { path: string; hex: string }) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#${i.hex}"><path d="${i.path}"/></svg>`)
// Les logos peuvent être remplacés dans Photos et médias (emplacements logo-gmaps et logo-waze)
export default function NavLinks({ lat, lng }: { lat: number; lng: number }) {
  return <div className="nav-apps">{([['Google Maps', routeUrl(lat, lng), siGooglemaps, 'logo-gmaps'], ['Waze', wazeUrl(lat, lng), siWaze, 'logo-waze']] as const).map(([nom, href, i, slot]) =>
    <a key={nom} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Itinéraire avec ${nom}`}><img data-slot={slot} src={icone(i)} alt="" width={22} height={22} />{nom}</a>)}</div>
}
