import { SectionHeading } from '@/components/ui'
import type { AppProject } from '@/types/portfolio.types'
import { AppPanel } from './AppPanel'

interface AppsProps {
  apps: AppProject[]
}

export function Apps({ apps }: AppsProps) {
  return (
    <section id="apps" aria-labelledby="apps-titulo" className="shell section">
      <SectionHeading
        id="apps-titulo"
        title="Apps propias"
        lead="Las diseño y las programo yo. Casi todo el código está en GitHub."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        {apps.map((app) => (
          <AppPanel key={app.id} app={app} />
        ))}
      </div>
    </section>
  )
}
