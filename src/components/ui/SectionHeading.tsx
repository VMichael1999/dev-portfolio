interface SectionHeadingProps {
  id: string
  title: string
  lead?: string
}

export function SectionHeading({ id, title, lead }: SectionHeadingProps) {
  return (
    <header className="mb-10 max-w-2xl lg:mb-14">
      <h2 id={id} className="heading text-4xl lg:text-5xl">
        {title}
      </h2>
      {lead && <p className="mt-4 text-lg text-ink-soft">{lead}</p>}
    </header>
  )
}
