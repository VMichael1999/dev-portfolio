import type { CSSProperties } from 'react'
import { Phone } from '@/components/ui'
import type { AppProject } from '@/types/portfolio.types'

interface AppPanelProps {
  app: AppProject
}

export function AppPanel({ app }: AppPanelProps) {
  const repoLabel = app.repoLabel ?? 'Ver el código'
  const palette = {
    '--panel-bg': app.palette.background,
    '--panel-text': app.palette.text,
    '--panel-muted': app.palette.muted,
  } as CSSProperties

  return (
    <article
      id={app.id}
      aria-labelledby={`${app.id}-nombre`}
      className={`app-panel ${app.featured ? 'app-panel-wide' : ''}`}
      style={palette}
    >
      <div className="app-panel-copy">
        <h3 id={`${app.id}-nombre`} className="heading text-3xl">
          {app.name}
        </h3>
        <p className={`mt-3 font-medium ${app.featured ? 'text-xl' : 'text-lg'}`}>{app.tagline}</p>
        <p className="app-panel-muted mt-3">{app.description}</p>
        <p className="app-panel-muted mt-5 text-sm">
          {app.stack.join(', ')}
          {app.note && <span className="block">{app.note}</span>}
        </p>
        <a
          href={app.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${repoLabel} de ${app.name} en GitHub`}
          className="text-link mt-4"
        >
          {repoLabel}
        </a>
      </div>
      <div className="app-panel-shots">
        {app.shots.map((shot) => (
          <Phone key={shot.src} shot={shot} />
        ))}
      </div>
    </article>
  )
}
