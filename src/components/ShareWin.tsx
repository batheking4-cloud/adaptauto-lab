'use client'
import { useState } from 'react'
// Partage de réussite : carte joyeuse animée + image générée (trophée, emojis, score, logo) envoyée directement à WhatsApp quand le téléphone le permet
export default function ShareWin({ label, pct, correct, total, exam }: { label: string; pct: number; correct: number; total: number; exam: boolean }) {
  const [busy, setBusy] = useState(false), [msg, setMsg] = useState('')
  const what = exam ? 'mon examen blanc' : 'mon entraînement'
  const text = () => `🎉🏆 YES ! J’ai réussi ${what} « ${label} » avec ${pct} % (${correct}/${total} bonnes réponses) ! 🚗💨\n💪 Et toi, tu te lances ? 🙌\n👉 ${typeof window !== 'undefined' ? window.location.origin : ''}\n#AUTO’NOMIE 🎓✨`
  async function makeImage(): Promise<Blob | null> {
    const S = 1080, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); if (!x) return null
    const acc = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#1a8cff'
    const g = x.createLinearGradient(0, 0, S, S); g.addColorStop(0, acc); g.addColorStop(1, '#25d366'); x.fillStyle = g; x.fillRect(0, 0, S, S)
    for (let i = 0; i < 60; i++) { x.fillStyle = `hsla(${(i * 47) % 360},90%,65%,.75)`; x.beginPath(); x.arc((i * 337) % S, (i * 211) % S, 8 + (i % 5) * 5, 0, 7); x.fill() }
    x.fillStyle = 'rgba(255,255,255,.95)'; x.beginPath(); x.roundRect(70, 150, S - 140, S - 300, 60); x.fill()
    x.textAlign = 'center'; x.fillStyle = '#16233b'
    x.font = '220px sans-serif'; x.fillText('🏆', S / 2, 400)
    x.font = '900 96px sans-serif'; x.fillStyle = '#ff9f0a'; x.fillText('BRAVO !', S / 2, 520)
    x.font = '700 44px sans-serif'; x.fillStyle = '#16233b'; x.fillText(label.length > 38 ? label.slice(0, 36) + '…' : label, S / 2, 590)
    x.font = '900 230px sans-serif'; x.fillStyle = '#1f9d55'; x.fillText(`${pct} %`, S / 2, 810)
    x.font = '700 48px sans-serif'; x.fillStyle = '#16233b'; x.fillText(`${correct} / ${total} bonnes réponses`, S / 2, 890)
    x.font = '70px sans-serif'; x.fillText('🎉 🚗 💨 🎓 ✨', S / 2, 960)
    x.font = '900 52px sans-serif'; x.fillStyle = '#fff'; x.fillText('AUTO’NOMIE LAB', S / 2, 1040)
    try { const im = new Image(); im.src = '/logo-rond.png'; await new Promise((r, j) => { im.onload = r; im.onerror = j }); x.save(); x.beginPath(); x.arc(S / 2, 100, 70, 0, 7); x.clip(); x.fillStyle = '#fff'; x.fillRect(S / 2 - 70, 30, 140, 140); x.drawImage(im, S / 2 - 70, 30, 140, 140); x.restore() } catch {}
    return await new Promise<Blob | null>(r => c.toBlob(r, 'image/png'))
  }
  async function share() {
    setBusy(true); setMsg('')
    try {
      const blob = await makeImage(); const file = blob ? new File([blob], 'ma-reussite-adaptauto.png', { type: 'image/png' }) : null
      const nav: any = navigator
      if (file && nav.canShare?.({ files: [file] })) { await nav.share({ files: [file], text: text() }) }
      else {
        if (blob) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'ma-reussite-adaptauto.png'; a.click(); setMsg('Image enregistrée : joins-la à ton message WhatsApp 📎') }
        window.open(`https://wa.me/?text=${encodeURIComponent(text())}`, '_blank', 'noopener,noreferrer')
      }
    } catch (e: any) { if (e?.name !== 'AbortError') window.open(`https://wa.me/?text=${encodeURIComponent(text())}`, '_blank', 'noopener,noreferrer') }
    setBusy(false)
  }
  return (<div className="sharecard" role="group" aria-label="Partager ma réussite">
    {['🎉', '✨', '🚗', '🎓', '💪', '🥳'].map((e, i) => <span key={i} className="shfl" aria-hidden="true" style={{ left: `${6 + i * 17}%`, top: i % 2 ? '58%' : '6%', animationDelay: `${i * .4}s` }}>{e}</span>)}
    <span className="shtro" aria-hidden="true">🏆</span><b className="shtt">Bravo, {pct} % : partage ta victoire !</b>
    <button type="button" className="shbtn" disabled={busy} onClick={share}>{busy ? 'Préparation…' : '📲 Partager sur WhatsApp'}</button>{msg && <small role="status">{msg}</small>}
  </div>)
}
