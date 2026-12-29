import { useEffect, useRef, useState } from 'react'
import type { NavItem } from '@/types/portfolio.types'

interface IslandProps {
  items: NavItem[]
  activeId: string
}

/**
 * Navegación con forma de Dynamic Island: en escritorio muestra las secciones
 * arriba; en el teléfono queda al alcance del pulgar y se expande al tocarla.
 */
export function Island({ items, activeId }: IslandProps) {
  const [open, setOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const activeLabel = items.find((item) => item.id === activeId)?.label ?? items[0]?.label

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  return (
    <nav ref={navRef} aria-label="Secciones" className="island" data-open={open}>
      <div className="island-panel">
        <ul id="island-menu" className="island-list">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={item.id === activeId ? 'location' : undefined}
                className="island-link"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <button
        ref={buttonRef}
        type="button"
        className="island-toggle"
        aria-expanded={open}
        aria-controls="island-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? (
          'Cerrar'
        ) : (
          <>
            <span className="sr-only">Abrir menú. Sección actual: </span>
            {activeLabel}
            <svg className="island-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 15 6-6 6 6" />
            </svg>
            <span aria-hidden="true" className="island-progress" />
          </>
        )}
      </button>
    </nav>
  )
}
