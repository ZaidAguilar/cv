import { createHash } from 'node:crypto'
import { armarPagina, hashesDeScriptsEnLinea, paginaDeEntrada, politicaDeSeguridad, robotsTxt, sitemapXml } from './html.ts'

const plantilla = `<!doctype html>
<html lang="es-MX">
  <head>
    <meta charset="UTF-8">
    <!--head-->
  </head>
  <body><div id="raiz"><!--app--></div><script type="module" src="/a.js"></script></body>
</html>`

describe('HTML generado', () => {
  it('calcula el hash solo de los scripts en línea', () => {
    const esperado = createHash('sha256').update('alert(1)').digest('base64')
    expect(hashesDeScriptsEnLinea('<script>alert(1)</script><script src="/x.js"></script>')).toEqual([`'sha256-${esperado}'`])
  })

  it('la política no permite scripts en línea ajenos ni eval', () => {
    const politica = politicaDeSeguridad('<script>uno()</script>')
    expect(politica).not.toContain('unsafe-inline')
    expect(politica).not.toContain('unsafe-eval')
    expect(politica).toContain("object-src 'none'")
  })

  it('arma la página con idioma, head, app y la política antes de cualquier script', () => {
    const html = armarPagina({ plantilla, lang: 'pt-BR', head: '<script>tema()</script>', app: '<h1>Hola</h1>' })
    expect(html).toContain('<html lang="pt-BR">')
    expect(html).toContain('<div id="raiz"><h1>Hola</h1></div>')
    expect(html.indexOf('Content-Security-Policy')).toBeLessThan(html.indexOf('<script'))
    expect(html).not.toContain('<!--head-->')
  })

  it('la entrada manda a cada idioma bajo la base', () => {
    const html = paginaDeEntrada('/cv/', ['es', 'en', 'pt'], 'es')
    expect(html).toContain('href="/cv/en/"')
    expect(html).toContain('url=/cv/es/')
    expect(html).toContain('noindex')
  })

  it('robots y sitemap siguen la decisión de indexar', () => {
    expect(robotsTxt(false, 'https://e.io/cv/')).toContain('Disallow: /')
    expect(robotsTxt(true, 'https://e.io/cv/')).toContain('Sitemap: https://e.io/cv/sitemap.xml')
    expect(sitemapXml(['https://e.io/cv/es/'])).toContain('<loc>https://e.io/cv/es/</loc>')
  })
})
