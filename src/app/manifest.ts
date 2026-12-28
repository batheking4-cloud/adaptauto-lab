import type { MetadataRoute } from 'next'
export default function manifest(): MetadataRoute.Manifest {
  return { name: 'AUTO’NOMIE Mobile', short_name: 'AUTO’NOMIE', start_url: '/eleve', display: 'standalone', background_color: '#000000', theme_color: '#000000',
    icons: [192, 512].map(s => ({ src: `/icons/${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })) }
}
