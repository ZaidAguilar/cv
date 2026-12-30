import { IDIOMAS } from './contenido'
import { datosEstructurados, escaparHtml, etiquetasHead, urlDeIdioma } from './seo'

const opciones = { urlPublica: 'https://ejemplo.github.io/cv/', indexable: false }

describe('SEO', () => {
  it('arma la URL absoluta de cada idioma', () => {
    expect(urlDeIdioma('pt', opciones.urlPublica)).toBe('https://ejemplo.github.io/cv/pt/')
  })

  it.each(IDIOMAS)('%s tiene canonical propio y los tres idiomas alternos más x-default', (idioma) => {
    const head = etiquetasHead(idioma, opciones)
    expect(head).toContain(`<link rel="canonical" href="https://ejemplo.github.io/cv/${idioma}/">`)
    expect(head.match(/hreflang=/g)).toHaveLength(IDIOMAS.length + 1)
    expect(head).toContain('hreflang="x-default"')
  })

  it('respeta si el sitio se puede indexar', () => {
    expect(etiquetasHead('es', opciones)).toContain('noindex, nofollow')
    expect(etiquetasHead('es', { ...opciones, indexable: true })).toContain('"index, follow"')
  })

  it('el JSON-LD es válido y describe a una persona', () => {
    const head = etiquetasHead('en', opciones)
    const json = head.match(/<script type="application\/ld\+json">(.*)<\/script>/)?.[1]
    expect(json).toBeDefined()
    const datos = JSON.parse(json ?? '{}') as Record<string, unknown>
    expect(datos['@type']).toBe('Person')
    expect(datos).toEqual(datosEstructurados('en', opciones.urlPublica))
  })

  it('escapa HTML en los textos', () => {
    expect(escaparHtml(`<a href="x">'&'</a>`)).toBe('&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;')
  })
})
