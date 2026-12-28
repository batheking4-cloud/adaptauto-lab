import Link from 'next/link'
import Logo from './Logo'
import './auth.css'
// Cadre commun aux deux pages de connexion : photo à gauche (remplaçable dans « Photos et médias » → « Connexion »), formulaire à droite.
export default function AuthShell({ actif, titre, texte, children }: { actif: 'eleve' | 'admin'; titre: string; texte: string; children: React.ReactNode }) {
  return (<main className="au">
    <aside className="au-photo">
      <img src="/photos/connexion.jpg" data-slot="connexion" alt="Une élève au volant d’une voiture auto-école, accompagnée de son moniteur" />
      <p className="au-lieu"><Logo round height={22} />Auto’Nomie, Pikine, Dakar</p>
      <div className="au-legende"><b>L’indépendance par la conduite, accessible à tous.</b><span>Auto-école et conduite adaptée à Dakar</span></div>
    </aside>
    <section className="au-cote"><div className="au-carte">
      <Link href="/" className="au-marque" aria-label="Retour au site AUTO’NOMIE"><Logo round height={52} /><span><em>Auto’</em>Nomie</span></Link>
      <h1>{titre}</h1><p className="au-texte">{texte}</p>
      <nav className="au-onglets" aria-label="Type de compte">
        <Link href="/login" aria-current={actif === 'eleve' ? 'page' : undefined}>Élève</Link>
        <Link href="/connexion-admin" aria-current={actif === 'admin' ? 'page' : undefined}>Administration</Link>
      </nav>
      {children}
      <div className="au-m au-contacts"><span>Ou contactez-nous</span><div>
        <a href="https://wa.me/221772846335" aria-label="WhatsApp">💬</a><a href="tel:+221772846335" aria-label="Appeler">📞</a><Link href="/" aria-label="Retour au site">🌐</Link></div></div>
      <p className="au-aide">Assistance : <a href="tel:+221772846335">+221 77 284 63 35</a></p>
      <Link href="/" className="au-lien">Retour au site</Link>
    </div></section>
  </main>)
}
