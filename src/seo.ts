import { base, IDIOMAS, LOCALES, textos, type Idioma } from './contenido'

export interface OpcionesSeo {
  urlPublica: string
  indexable: boolean
}

export function escaparHtml(texto: string): string {
  return texto
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

/** JSON dentro de <script>: escapa < para que ningún texto pueda cerrar la etiqueta. */
function jsonSeguro(valor: unknown): string {
  return JSON.stringify(valor).replaceAll('<', '\\u003c')
}

export function urlDeIdioma(idioma: Idioma, urlPublica: string): string {
  return new URL(`${idioma}/`, urlPublica).href
}

export function datosEstructurados(idioma: Idioma, urlPublica: string): Record<string, unknown> {
  const t = textos[idioma]
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: base.nombreCompleto,
    alternateName: base.nombre,
    jobTitle: t.puesto,
    url: urlDeIdioma(idioma, urlPublica),
    address: { '@type': 'PostalAddress', addressLocality: 'Ciudad de México', addressCountry: 'MX' },
    alumniOf: base.educacion.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.institucion })),
    knowsLanguage: base.idiomas.map((i) => LOCALES[i.codigo]),
    knowsAbout: t.habilidades.flatMap((g) => g.items),
    hasCredential: base.certificaciones.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      name: c.nombre,
      dateCreated: c.fecha,
    })),
    sameAs: [base.contacto.github, base.contacto.linkedin].filter((u): u is string => u !== null),
  }
}

/** Etiquetas del <head> de cada página: título, descripción, idiomas alternos, Open Graph y JSON-LD. */
export function etiquetasHead(idioma: Idioma, opciones: OpcionesSeo): string {
  const t = textos[idioma]
  const url = urlDeIdioma(idioma, opciones.urlPublica)
  const alternos = IDIOMAS.map(
    (i) => `<link rel="alternate" hreflang="${LOCALES[i]}" href="${urlDeIdioma(i, opciones.urlPublica)}">`,
  )
  alternos.push(`<link rel="alternate" hreflang="x-default" href="${urlDeIdioma('es', opciones.urlPublica)}">`)
  const otrosLocales = IDIOMAS.filter((i) => i !== idioma).map(
    (i) => `<meta property="og:locale:alternate" content="${LOCALES[i].replace('-', '_')}">`,
  )

  return [
    `<title>${escaparHtml(t.meta.titulo)}</title>`,
    `<meta name="description" content="${escaparHtml(t.meta.descripcion)}">`,
    `<meta name="author" content="${escaparHtml(base.nombreCompleto)}">`,
    `<meta name="robots" content="${opciones.indexable ? 'index, follow' : 'noindex, nofollow'}">`,
    `<link rel="canonical" href="${url}">`,
    ...alternos,
    `<meta property="og:type" content="profile">`,
    `<meta property="og:title" content="${escaparHtml(t.meta.titulo)}">`,
    `<meta property="og:description" content="${escaparHtml(t.meta.descripcion)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:locale" content="${LOCALES[idioma].replace('-', '_')}">`,
    ...otrosLocales,
    `<meta name="twitter:card" content="summary">`,
    `<script type="application/ld+json">${jsonSeguro(datosEstructurados(idioma, opciones.urlPublica))}</script>`,
  ].join('\n    ')
}
