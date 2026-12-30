import { IDIOMAS, type Idioma } from './contenido'

export const IDIOMA_POR_DEFECTO: Idioma = 'es'

export function esIdioma(valor: unknown): valor is Idioma {
  return typeof valor === 'string' && (IDIOMAS as readonly string[]).includes(valor)
}

/** Lee el idioma del primer segmento después de la base: /cv/en/ -> en. */
export function idiomaDesdeRuta(pathname: string, base = '/'): Idioma | null {
  const resto = pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\//, '')
  const segmento = resto.split('/')[0]
  return esIdioma(segmento) ? segmento : null
}

export function rutaDeIdioma(idioma: Idioma, base = '/'): string {
  const conDiagonal = base.endsWith('/') ? base : `${base}/`
  return `${conDiagonal}${idioma}/`
}

/** Escoge el primer idioma del navegador que el sitio tenga (es-MX -> es, pt-BR -> pt). */
export function idiomaPreferido(preferencias: readonly string[]): Idioma {
  for (const preferencia of preferencias) {
    const codigo = preferencia.toLowerCase().split('-')[0]
    if (esIdioma(codigo)) return codigo
  }
  return IDIOMA_POR_DEFECTO
}
