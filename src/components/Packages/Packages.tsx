import { SectionHeading } from '@/components/ui'
import type { OpenSourcePackage } from '@/types/portfolio.types'

/** Redondea hacia abajo: «+1,700» sigue siendo cierto aunque el número crezca. */
const atLeast = (value: number, step: number) => (Math.floor(value / step) * step).toLocaleString('es-PE')

interface PackagesProps {
  packages: OpenSourcePackage[]
  measuredOn: string
}

export function Packages({ packages, measuredOn }: PackagesProps) {
  const total = packages.reduce((sum, item) => sum + item.totalDownloads, 0)

  return (
    <section id="open-source" aria-labelledby="open-source-titulo" className="shell section">
      <SectionHeading
        id="open-source-titulo"
        title="Paquetes que otros instalan"
        lead={`Código abierto en pub.dev y npm, para Flutter y React Native. Juntos pasan las ${atLeast(total, 1000)} descargas.`}
      />
      <ul className="border-t border-line">
        {packages.map((item) => (
          <li key={item.name} className="package-row">
            <img
              src={item.thumbnail}
              alt=""
              width={80}
              height={80}
              loading="lazy"
              className="size-16 rounded-2xl object-cover lg:size-20"
            />
            <div className="min-w-0">
              <h3 className="text-lg font-semibold [overflow-wrap:anywhere]">
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="package-link">
                  {item.name}
                </a>
              </h3>
              <p className="mt-1 max-w-[60ch] text-ink-soft">{item.description}</p>
              <p className="mt-1 text-sm text-ink-soft">{item.platform}</p>
            </div>
            <dl className="package-stats">
              <div>
                <dt>Descargas totales</dt>
                <dd>+{atLeast(item.totalDownloads, 100)}</dd>
              </div>
              <div>
                <dt>{item.pubPoints ? 'Puntos pub.dev' : 'Publicado en'}</dt>
                <dd>{item.pubPoints ?? item.registry}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink-soft">Según npm y pub.dev al {measuredOn}. pub.dev solo muestra las descargas del último año.</p>
    </section>
  )
}
