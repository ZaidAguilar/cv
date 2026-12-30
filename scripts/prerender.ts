/**
 * Genera una página HTML por idioma (dist/sitio/es/, /en/, /pt/) con el CV ya pintado,
 * para que cargue rápido, se lea sin JavaScript y los buscadores vean cada idioma.
 * Se corre al final de `npm run build`.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { armarPagina, paginaDeEntrada, robotsTxt, sitemapXml } from './html.ts'

const raiz = join(import.meta.dirname, '..')
const salida = join(raiz, 'dist', 'sitio')
const rutaBase = process.env.BASE_PATH ?? '/'

interface Servidor {
  renderizar: (idioma: string, rutaBase: string) => string
  etiquetasHead: (idioma: string, opciones: { urlPublica: string; indexable: boolean }) => string
  SCRIPT_TEMA: string
  IDIOMAS: readonly string[]
  LOCALES: Record<string, string>
  sitio: { urlPublica: string; indexable: boolean }
}

const servidor = (await import(pathToFileURL(join(raiz, 'dist', 'servidor', 'entrada-servidor.js')).href)) as Servidor
const plantilla = await readFile(join(salida, 'index.html'), 'utf8')
const { sitio } = servidor

for (const idioma of servidor.IDIOMAS) {
  const html = armarPagina({
    plantilla,
    lang: servidor.LOCALES[idioma] ?? idioma,
    head: `<script>${servidor.SCRIPT_TEMA}</script>\n    ${servidor.etiquetasHead(idioma, sitio)}`,
    app: servidor.renderizar(idioma, rutaBase),
  })
  await mkdir(join(salida, idioma), { recursive: true })
  await writeFile(join(salida, idioma, 'index.html'), html)
  console.log(`  ${idioma}/index.html`)
}

const entrada = paginaDeEntrada(rutaBase, servidor.IDIOMAS, 'es')
await writeFile(join(salida, 'index.html'), entrada)
await writeFile(join(salida, '404.html'), entrada)
await writeFile(join(salida, 'robots.txt'), robotsTxt(sitio.indexable, sitio.urlPublica))
if (sitio.indexable) {
  const urls = servidor.IDIOMAS.map((i) => new URL(`${i}/`, sitio.urlPublica).href)
  await writeFile(join(salida, 'sitemap.xml'), sitemapXml(urls))
}
// GitHub Pages: servir los archivos tal cual, sin Jekyll.
await writeFile(join(salida, '.nojekyll'), '')
console.log(`Listo: ${servidor.IDIOMAS.length} idiomas en dist/sitio (base ${rutaBase})`)
