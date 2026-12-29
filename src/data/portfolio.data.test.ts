import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { portfolioData } from './portfolio.data'

const publicFile = (url: string) => join(process.cwd(), 'public', url)

describe('portfolioData', () => {
  it('solo apunta a archivos que existen en public/', () => {
    const files = [
      portfolioData.portrait,
      portfolioData.contact.cvUrl,
      ...portfolioData.packages.map((item) => item.thumbnail),
      ...portfolioData.apps.flatMap((app) => [app.heroShot.src, ...app.shots.map((shot) => shot.src)]),
    ]
    expect(files.filter((file) => !existsSync(publicFile(file)))).toEqual([])
  })

  it('no repite ids entre secciones y apps', () => {
    const ids = [...portfolioData.nav, ...portfolioData.apps].map((item) => item.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('solo declara ramales de empresas que están en la trayectoria', () => {
    const companies = portfolioData.experience.map((item) => item.company)
    const parallels = portfolioData.experience.flatMap((item) => item.parallelTo ?? [])
    parallels.forEach((company) => expect(companies).toContain(company))
  })
})
