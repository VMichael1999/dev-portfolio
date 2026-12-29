import { useState } from 'react'
import type { ContactInfo, OnlineProfile } from '@/types/portfolio.types'

interface ContactProps {
  contact: ContactInfo
  profiles: OnlineProfile[]
}

type CopyState = 'idle' | 'copied' | 'failed'

const COPY_LABEL: Record<CopyState, string> = {
  idle: 'Copiar correo',
  copied: 'Correo copiado',
  failed: 'No se pudo copiar',
}

export function Contact({ contact, profiles }: ContactProps) {
  const [copyState, setCopyState] = useState<CopyState>('idle')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="bg-signal text-on-signal">
      <div className="shell pt-20 pb-32 lg:py-28">
        <h2 id="contacto-titulo" className="heading text-4xl lg:text-5xl">
          Conversemos
        </h2>
        <p className="mt-4 max-w-[52ch] text-lg">
          Escríbeme por una vacante, un proyecto o una duda sobre alguno de los paquetes.
        </p>
        <a href={`mailto:${contact.email}`} className="contact-email">
          {contact.email}
        </a>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <button type="button" onClick={copyEmail} className="button button-ink">
            <span aria-live="polite">{COPY_LABEL[copyState]}</span>
          </button>
          <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="text-link">
            {contact.phone}
          </a>
          {profiles.map((profile) => (
            <a key={profile.url} href={profile.url} target="_blank" rel="noopener noreferrer" className="text-link">
              {profile.label}
            </a>
          ))}
          <a href={contact.cvUrl} download className="text-link">
            Descargar CV
          </a>
        </div>
      </div>
    </section>
  )
}
