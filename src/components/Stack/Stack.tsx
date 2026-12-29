import { SectionHeading } from '@/components/ui'
import type { StackGroup } from '@/types/portfolio.types'

interface StackProps {
  groups: StackGroup[]
}

export function Stack({ groups }: StackProps) {
  return (
    <section id="stack" aria-labelledby="stack-titulo" className="shell section">
      <SectionHeading id="stack-titulo" title="Con qué trabajo" />
      <dl className="grid gap-x-16 lg:grid-cols-2">
        {groups.map((group) => (
          <div key={group.category} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
            <dt className="font-semibold">{group.category}</dt>
            <dd className="text-ink-soft">{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
