import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { IDIOMAS, textos, base } from './contenido'

/*
 * El sitio es público: estas pruebas fallan si se cuela un dato que no debe verse.
 * Si algún día decides mostrar el teléfono, cambia la prueba a propósito, no por accidente.
 */
const PROHIBIDOS: [string, RegExp][] = [
  ['teléfono', /\(?\b\d{2}\)?[\s.-]?\d{4}[\s.-]?\d{4}\b/],
  ['código postal', /\bC\.?\s?P\.?\s?\d{5}\b/i],
  ['colonia o alcaldía', /azcapotzalco|02150/i],
  ['CURP', /\b[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z\d]\d\b/],
  ['fecha de nacimiento', /nacimiento|birth|nascimento|990210/i],
]

const todoElTexto = [JSON.stringify(base.experiencia), JSON.stringify(textos), ...IDIOMAS.map((i) => renderToString(<App idioma={i} />))]
  .join('\n')
  // El usuario del correo es un dato que ya decidiste mostrar; se quita para no confundirlo con una fecha.
  .replaceAll(base.contacto.correo ?? '', '')

describe('datos privados', () => {
  it.each(PROHIBIDOS)('no aparece: %s', (_nombre, patron) => {
    expect(todoElTexto).not.toMatch(patron)
  })
})

describe('autoría', () => {
  // Armado por partes para que esta misma prueba no se encuentre a sí misma.
  const marcas = new RegExp([['cla', 'ude'].join(''), ['anthro', 'pic'].join('')].join('|'), 'i')
  const raiz = join(import.meta.dirname, '..')
  const ignorar = new Set(['node_modules', 'dist', 'coverage', '.git', 'package-lock.json'])

  function archivos(dir: string): string[] {
    return readdirSync(dir).flatMap((nombre) => {
      if (ignorar.has(nombre)) return []
      const ruta = join(dir, nombre)
      return statSync(ruta).isDirectory() ? archivos(ruta) : [ruta]
    })
  }

  it('ningún archivo del repo menciona herramientas de terceros como autoras', () => {
    const conMarca = archivos(raiz).filter((ruta) => marcas.test(readFileSync(ruta, 'utf8')))
    expect(conMarca).toEqual([])
  })
})
