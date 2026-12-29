import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { Header } from './Header'

describe('Header', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.dataset.theme = 'light'
  })

  it('cambia el tema y lo recuerda', async () => {
    render(<Header name="Michael" />)
    await userEvent.click(screen.getByRole('button', { name: 'Usar tema oscuro' }))

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('theme')).toBe('dark')
    expect(screen.getByRole('button', { name: 'Usar tema claro' })).toBeInTheDocument()
  })
})
