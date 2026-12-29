import { Phone } from '@/components/ui'
import type { AppProject } from '@/types/portfolio.types'

interface HeroProps {
  location: string
  headline: string
  intro: string
  portrait: string
  email: string
  cvUrl: string
  apps: AppProject[]
}

export function Hero({ location, headline, intro, portrait, email, cvUrl, apps }: HeroProps) {
  return (
    <section id="inicio" aria-labelledby="titular" className="overflow-hidden">
      <div className="shell pt-6">
        <p className="mb-5 flex items-center gap-3 text-ink-soft">
          <img src={portrait} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
          {location}
        </p>
        <h1 id="titular" className="display max-w-[27ch]">
          {headline}
        </h1>
        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[56ch] text-lg text-ink-soft">{intro}</p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href={`mailto:${email}`} className="button button-primary">
              Escríbeme
            </a>
            <a href={cvUrl} download className="button button-secondary">
              Descargar CV
            </a>
          </div>
        </div>
      </div>

      <ul className="skyline" aria-label="Mis apps">
        {apps.map((app) => (
          <li key={app.id}>
            <a href={`#${app.id}`} aria-label={`Ver ${app.name}`}>
              <Phone shot={app.heroShot} eager />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
