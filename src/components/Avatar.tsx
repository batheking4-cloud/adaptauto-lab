export const avatarUrl = (path?: string | null) => path ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/${path}` : null
// Avatar rond : photo si elle existe, sinon silhouette neutre
export default function Avatar({ path, name = '', size = 40 }: { path?: string | null; name?: string; size?: number }) {
  const u = avatarUrl(path)
  return <span className="avatar-r" style={{ width: size, height: size }} role="img" aria-label={name ? `Photo de ${name}` : 'Avatar'}>
    {u ? <img src={u} alt="" width={size} height={size} loading="lazy" decoding="async" /> : <svg viewBox="0 0 24 24" width={size * .62} height={size * .62} aria-hidden="true"><circle cx="12" cy="8.5" r="4" fill="currentColor" opacity=".85" /><path d="M4 21a8 8 0 0 1 16 0z" fill="currentColor" opacity=".6" /></svg>}</span>
}
