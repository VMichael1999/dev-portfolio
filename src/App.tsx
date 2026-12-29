import { portfolioData } from '@/data/portfolio.data'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { Header } from '@/components/Navigation/Header'
import { Island } from '@/components/Navigation/Island'
import { Hero } from '@/components/Hero/Hero'
import { Apps } from '@/components/Apps/Apps'
import { Packages } from '@/components/Packages/Packages'
import { Experience } from '@/components/Experience/Experience'
import { Stack } from '@/components/Stack/Stack'
import { Contact } from '@/components/Contact/Contact'

const SECTION_IDS = portfolioData.nav.map((item) => item.id)

export function App() {
  const activeId = useScrollSpy(SECTION_IDS)
  const { name, headline, intro, portrait, contact, profiles, apps, packages } = portfolioData

  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Header name={name} />
      <Island items={portfolioData.nav} activeId={activeId} />
      <main id="contenido" tabIndex={-1}>
        <Hero
          location={contact.location}
          headline={headline}
          intro={intro}
          portrait={portrait}
          email={contact.email}
          cvUrl={contact.cvUrl}
          apps={apps}
        />
        <Apps apps={apps} />
        <Packages packages={packages} measuredOn={portfolioData.packagesMeasuredOn} />
        <Experience items={portfolioData.experience} />
        <Stack groups={portfolioData.stack} />
        <Contact contact={contact} profiles={profiles} />
      </main>
    </>
  )
}

export default App
