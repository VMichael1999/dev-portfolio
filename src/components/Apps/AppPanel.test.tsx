import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppPanel } from './AppPanel'
import type { AppProject } from '@/types/portfolio.types'

const app: AppProject = {
  id: 'demo',
  name: 'Demo',
  tagline: 'Una app de prueba.',
  description: 'Descripción.',
  stack: ['Flutter'],
  repoUrl: 'https://github.com/ejemplo/demo',
  palette: { background: '#000', text: '#fff', muted: '#ccc' },
  heroShot: { src: '/a.webp', alt: 'Inicio' },
  shots: [{ src: '/b.webp', alt: 'Detalle' }],
  featured: false,
}

describe('AppPanel', () => {
  it('enlaza el código', () => {
    render(<AppPanel app={app} />)
    expect(screen.getByRole('link', { name: 'Ver el código de Demo en GitHub' })).toHaveAttribute('href', app.repoUrl)
  })

  it('usa otro texto si el repo no es el código de lo que se muestra', () => {
    render(<AppPanel app={{ ...app, repoLabel: 'Ver la versión pública' }} />)
    expect(screen.getByRole('link', { name: 'Ver la versión pública de Demo en GitHub' })).toBeInTheDocument()
  })
})
