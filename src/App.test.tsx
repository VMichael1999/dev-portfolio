import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from './App'
import { portfolioData } from '@/data/portfolio.data'

describe('App', () => {
  it('cada enlace de la isla lleva a una sección que existe', () => {
    const { container } = render(<App />)
    portfolioData.nav.forEach(({ id }) => {
      expect(container.querySelector(`section#${id}`)).toBeInTheDocument()
    })
  })

  it('cada teléfono del inicio lleva al panel de su app', () => {
    const { container } = render(<App />)
    portfolioData.apps.forEach(({ id, name }) => {
      expect(screen.getByRole('link', { name: `Ver ${name}` })).toHaveAttribute('href', `#${id}`)
      expect(container.querySelector(`article#${id}`)).toBeInTheDocument()
    })
  })

  it('tiene un solo h1', () => {
    render(<App />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('muestra todos los paquetes y todas las empresas', () => {
    render(<App />)
    portfolioData.packages.forEach(({ name, url }) => {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', url)
    })
    expect(screen.getByText('En paralelo a Toolrides')).toBeInTheDocument()
  })
})
