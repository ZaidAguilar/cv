import { base } from './base'
import { en } from './en'
import { es } from './es'
import { pt } from './pt'
import type { Idioma, Textos } from './tipos'

export { base }
export * from './tipos'

export const textos: Record<Idioma, Textos> = { es, en, pt }

/** Etiqueta BCP 47 para Intl y para el atributo lang. */
export const LOCALES: Record<Idioma, string> = { es: 'es-MX', en: 'en-US', pt: 'pt-BR' }
