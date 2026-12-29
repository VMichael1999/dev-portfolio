import { useState, useEffect } from 'react'

/** Devuelve el id de la sección que ocupa el tercio superior de la ventana. */
export function useScrollSpy(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    const update = () => {
      const { scrollHeight } = document.documentElement
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2
      if (atBottom) {
        setActiveId(sectionIds[sectionIds.length - 1])
        return
      }

      const line = window.innerHeight / 3
      const current = sectionIds.findLast((id) => {
        const section = document.getElementById(id)
        return section !== null && section.getBoundingClientRect().top <= line
      })
      setActiveId(current ?? sectionIds[0] ?? '')
    }

    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [sectionIds])

  return activeId
}
