import { SectionHeading } from '@/components/ui'
import type { ExperienceItem } from '@/types/portfolio.types'
import { Stop } from './Stop'

interface ExperienceProps {
  items: ExperienceItem[]
}

export function Experience({ items }: ExperienceProps) {
  return (
    <section id="experiencia" aria-labelledby="experiencia-titulo" className="shell section">
      <SectionHeading id="experiencia-titulo" title="Trayectoria" lead="De configurar los GPS de los buses a programar las apps que los usan." />
      <ol className="route">
        {items.map((item) => (
          <Stop key={`${item.company}-${item.start}`} item={item} />
        ))}
      </ol>
    </section>
  )
}
