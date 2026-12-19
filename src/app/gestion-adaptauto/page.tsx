import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
// Adresse discrète d'accès à l'administration : elle mène simplement à la connexion administrateur.
// Aucune donnée ni fonction d'administration n'est exposée ici : l'accès réel exige une authentification et le rôle « admin » (vérifié côté serveur et par les règles de la base).
export const metadata: Metadata = { robots: { index: false, follow: false } }
export default function GestionAdaptauto() { redirect('/connexion-admin') }
