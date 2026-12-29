import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Island } from './Island'

const items = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'apps', label: 'Apps' },
]

describe('Island', () => {
  it('marca la sección actual', () => {
    render(<Island items={items} activeId="apps" />)
    expect(screen.getByRole('link', { name: 'Apps' })).toHaveAttribute('aria-current', 'location')
    expect(screen.getByRole('link', { name: 'Inicio' })).not.toHaveAttribute('aria-current')
  })

  it('se abre con el botón, y Escape la cierra y devuelve el foco', async () => {
    const user = userEvent.setup()
    render(<Island items={items} activeId="inicio" />)
    const toggle = screen.getByRole('button')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    await user.tab({ shift: true })
    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
  })

  it('se cierra al elegir una sección o tocar fuera', async () => {
    const user = userEvent.setup()
    render(<Island items={items} activeId="inicio" />)
    const toggle = screen.getByRole('button')

    await user.click(toggle)
    await user.click(screen.getByRole('link', { name: 'Apps' }))
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)
    await user.click(document.body)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})
