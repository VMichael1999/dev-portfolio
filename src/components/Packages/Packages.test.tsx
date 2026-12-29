import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Packages } from './Packages'
import type { OpenSourcePackage } from '@/types/portfolio.types'

const build = (name: string, totalDownloads: number): OpenSourcePackage => ({
  name,
  totalDownloads,
  registry: 'npm',
  description: '',
  platform: '',
  url: `https://ejemplo.pe/${name}`,
  thumbnail: '/a.webp',
})

describe('Packages', () => {
  it('redondea las descargas hacia abajo y suma el total', () => {
    render(<Packages packages={[build('uno', 1753), build('dos', 427)]} measuredOn="hoy" />)
    expect(screen.getByText('+1,700')).toBeInTheDocument()
    expect(screen.getByText('+400')).toBeInTheDocument()
    expect(screen.getByText(/pasan las 2,000 descargas/)).toBeInTheDocument()
  })
})
