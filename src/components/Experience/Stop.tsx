import type { ExperienceItem } from '@/types/portfolio.types'

interface StopProps {
  item: ExperienceItem
}

export function Stop({ item }: StopProps) {
  return (
    <li className={`stop ${item.parallelTo ? 'stop-branch' : ''}`}>
      <span aria-hidden="true" className="stop-track" />
      <div className="stop-head">
        <h3 className="text-xl font-semibold">{item.company}</h3>
        <p>{item.role}</p>
        {item.client && <p className="text-ink-soft">Cliente: {item.client}</p>}
        <p className="mt-1 text-ink-soft">
          {item.start} a {item.end === 'Actualidad' ? 'la actualidad' : item.end}
        </p>
        {item.parallelTo && <p className="text-ink-soft">En paralelo a {item.parallelTo}</p>}
      </div>
      <ul className="stop-highlights">
        {item.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </li>
  )
}
