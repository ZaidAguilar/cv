import { createHash } from 'node:crypto'

/** Hash de cada <script> en línea, para que la política de seguridad solo permita esos. */
export function hashesDeScriptsEnLinea(html: string): string[] {
  const hashes: string[] = []
  for (const coincidencia of html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
    const contenido = coincidencia[1] ?? ''
    hashes.push(`'sha256-${createHash('sha256').update(contenido, 'utf8').digest('base64')}'`)
  }
  return [...new Set(hashes)]
}

export function politicaDeSeguridad(html: string): string {
  return [
    "default-src 'self'",
    `script-src 'self' ${hashesDeScriptsEnLinea(html).join(' ')}`.trim(),
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "base-uri 'self'",
    "form-action 'none'",
    "object-src 'none'",
  ].join('; ')
}

/** Pone la política justo después de <meta charset>, antes de cualquier script. */
export function insertarPolitica(html: string): string {
  const politica = `<meta http-equiv="Content-Security-Policy" content="${politicaDeSeguridad(html)}">`
  return html.replace(/(<meta charset="UTF-8">)/i, `$1\n    ${politica}`)
}

interface Pagina {
  plantilla: string
  lang: string
  head: string
  app: string
}

export function armarPagina({ plantilla, lang, head, app }: Pagina): string {
  const html = plantilla
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace('<!--head-->', head)
    .replace('<!--app-->', app)
  return insertarPolitica(html)
}

/** Página de la raíz: manda al idioma del navegador (o al último que se eligió). */
export function paginaDeEntrada(rutaBase: string, idiomas: readonly string[], porDefecto: string): string {
  const lista = JSON.stringify(idiomas)
  const script = `(function(){var l=${lista},b=${JSON.stringify(rutaBase)},p=(navigator.languages||[navigator.language||'']);for(var i=0;i<p.length;i++){var c=String(p[i]).toLowerCase().split('-')[0];if(l.indexOf(c)>-1){location.replace(b+c+'/');return}}location.replace(b+${JSON.stringify(porDefecto)}+'/')})()`
  const enlaces = idiomas.map((i) => `<li><a href="${rutaBase}${i}/">${i.toUpperCase()}</a></li>`).join('')
  const html = `<!doctype html>
<html lang="es-MX">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>Zaid Aguilar · CV</title>
    <script>${script}</script>
    <noscript><meta http-equiv="refresh" content="0; url=${rutaBase}${porDefecto}/"></noscript>
  </head>
  <body>
    <ul>${enlaces}</ul>
  </body>
</html>
`
  return insertarPolitica(html)
}

export function robotsTxt(indexable: boolean, urlPublica: string): string {
  return indexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', urlPublica).href}\n`
    : 'User-agent: *\nDisallow: /\n'
}

export function sitemapXml(urls: readonly string[]): string {
  const entradas = urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entradas}\n</urlset>\n`
}
