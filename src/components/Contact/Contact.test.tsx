import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Contact } from './Contact'

const contact = {
  phone: '+51 900 000 000',
  email: 'hola@ejemplo.pe',
  location: 'Lima, Perú',
  cvUrl: '/cv/ejemplo.pdf',
}

describe('Contact', () => {
  it('enlaza el correo y el teléfono', () => {
    render(<Contact contact={contact} profiles={[]} />)
    expect(screen.getByRole('link', { name: contact.email })).toHaveAttribute('href', 'mailto:hola@ejemplo.pe')
    expect(screen.getByRole('link', { name: contact.phone })).toHaveAttribute('href', 'tel:+51900000000')
  })

  it('copia el correo y lo confirma', async () => {
    const user = userEvent.setup()
    render(<Contact contact={contact} profiles={[]} />)
    await user.click(screen.getByRole('button', { name: 'Copiar correo' }))

    expect(await navigator.clipboard.readText()).toBe(contact.email)
    expect(screen.getByRole('button', { name: 'Correo copiado' })).toBeInTheDocument()
  })

  it('avisa si el navegador no deja copiar', async () => {
    const user = userEvent.setup()
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error('denegado'))
    render(<Contact contact={contact} profiles={[]} />)
    await user.click(screen.getByRole('button', { name: 'Copiar correo' }))

    expect(screen.getByRole('button', { name: 'No se pudo copiar' })).toBeInTheDocument()
  })
})
