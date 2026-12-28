'use client'
export default function InstallButton() {
  return <button type="button" className="pwa-btn" onClick={() => dispatchEvent(new Event('pwa-open'))}>Installer AUTO’NOMIE</button>
}
