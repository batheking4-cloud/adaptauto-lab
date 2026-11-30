// Les pages déjà visitées restent en mémoire quelques secondes : changer d'onglet est instantané.
const nextConfig = { typescript: { ignoreBuildErrors: true }, experimental: { staleTimes: { dynamic: 30, static: 180 } } }
export default nextConfig
