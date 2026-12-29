export interface ContactInfo {
  phone: string
  email: string
  location: string
  cvUrl: string
}

export interface OnlineProfile {
  label: string
  url: string
}

export interface Screenshot {
  src: string
  alt: string
}

/** Colores del panel de una app, tomados de su propia interfaz. */
export interface AppPalette {
  background: string
  text: string
  muted: string
}

export interface AppProject {
  id: string
  name: string
  tagline: string
  description: string
  /** Aclaración honesta sobre el estado de la app. */
  note?: string
  stack: string[]
  repoUrl: string
  /** Texto del enlace cuando el repo no es el código de lo que se muestra. */
  repoLabel?: string
  palette: AppPalette
  heroShot: Screenshot
  shots: Screenshot[]
  featured: boolean
}

export interface OpenSourcePackage {
  name: string
  registry: 'pub.dev' | 'npm'
  description: string
  platform: string
  pubPoints?: string
  /** npm: desde que se publicó. pub.dev: último año, que es lo que muestra en su gráfico. */
  totalDownloads: number
  url: string
  thumbnail: string
}

export interface ExperienceItem {
  role: string
  company: string
  client?: string
  start: string
  end: string
  /** Trabajo hecho a la vez que el anterior de la lista: se dibuja como ramal. */
  parallelTo?: string
  highlights: string[]
}

export interface StackGroup {
  category: string
  items: string[]
}

export interface NavItem {
  id: string
  label: string
}

export interface PortfolioData {
  name: string
  headline: string
  intro: string
  portrait: string
  contact: ContactInfo
  profiles: OnlineProfile[]
  apps: AppProject[]
  packages: OpenSourcePackage[]
  packagesMeasuredOn: string
  experience: ExperienceItem[]
  stack: StackGroup[]
  nav: NavItem[]
}
