import { useState } from 'react'
import { Reveal, Eyebrow } from '../ui/Reveal'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle')
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setState(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) ? 'done' : 'error')
  }
  return (
    <section className="bg-beige">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-end">
        <Reveal>
          <Eyebrow>Surat dari Atelier</Eyebrow>
          <h2 className="mt-4 font-serif font-light text-[38px] md:text-[56px] leading-[1.02]">Kabar batch baru, sebulan sekali.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          {state === 'done' ? (
            <p className="font-serif text-[24px]" role="status">Terima kasih — sampai jumpa di kotak masuk Anda.</p>
          ) : (
            <form onSubmit={submit} noValidate>
              <label htmlFor="nl-email" className="text-[11px] uppercase tracking-label text-muted">Alamat email</label>
              <div className="mt-2 flex border-b border-charcoal">
                <input id="nl-email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setState('idle') }}
                  aria-invalid={state === 'error'} aria-describedby={state === 'error' ? 'nl-err' : undefined}
                  placeholder="nama@email.com" className="flex-1 min-w-0 bg-transparent py-3 text-[16px] outline-none placeholder:text-muted/70" />
                <button className="text-[12px] uppercase tracking-[0.14em] pl-4">Daftar</button>
              </div>
              {state === 'error' && <p id="nl-err" className="mt-2 text-[12px] text-red-800">Mohon masukkan email yang valid.</p>}
              <p className="mt-3 text-[12px] text-muted">Tanpa spam. Berhenti berlangganan kapan saja.</p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
