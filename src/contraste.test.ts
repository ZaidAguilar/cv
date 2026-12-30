import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/*
 * Revisa los colores de estilos.css contra WCAG 2.2 AA en los cuatro modos:
 * 4.5:1 para texto (1.4.3) y 3:1 para bordes de controles y foco (1.4.11).
 */
const css = readFileSync(join(import.meta.dirname, 'estilos.css'), 'utf8')

function variablesDe(selector: string): Record<string, string> {
  const inicio = css.indexOf(`${selector} {`)
  if (inicio < 0) throw new Error(`No encontré ${selector} en estilos.css`)
  const bloque = css.slice(inicio, css.indexOf('}', inicio))
  return Object.fromEntries([...bloque.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]))
}

const claro = variablesDe(':root')
const oscuro = { ...claro, ...variablesDe(":root[data-tema='oscuro']") }
const altoClaro = { ...claro, ...variablesDe(":root[data-contraste='alto']") }
const altoOscuro = { ...oscuro, ...variablesDe(":root[data-contraste='alto']"), ...variablesDe(":root[data-contraste='alto'][data-tema='oscuro']") }

function luminancia(hex: string): number {
  const canales = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const [r, g, b] = canales.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contraste(a: string, b: string): number {
  const [claroL, oscuroL] = [luminancia(a), luminancia(b)].sort((x, y) => y - x) as [number, number]
  return (claroL + 0.05) / (oscuroL + 0.05)
}

const TEXTO: [string, string][] = [
  ['texto', 'fondo'],
  ['texto', 'superficie'],
  ['tenue', 'fondo'],
  ['tenue', 'superficie'],
  ['acento', 'fondo'],
  ['acento', 'superficie'],
  ['texto', 'acento-suave'],
  ['sobre-acento', 'acento'],
]
const CONTROLES: [string, string][] = [
  ['borde-fuerte', 'superficie'],
  ['borde-fuerte', 'fondo'],
  ['enfoque', 'fondo'],
  ['enfoque', 'superficie'],
]

describe.each([
  ['claro', claro],
  ['oscuro', oscuro],
  ['alto contraste claro', altoClaro],
  ['alto contraste oscuro', altoOscuro],
])('colores en modo %s', (_modo, vars) => {
  it.each(TEXTO)('texto %s sobre %s llega a 4.5:1', (frente, fondo) => {
    expect(contraste(vars[frente] ?? '', vars[fondo] ?? '')).toBeGreaterThanOrEqual(4.5)
  })
  it.each(CONTROLES)('%s sobre %s llega a 3:1', (frente, fondo) => {
    expect(contraste(vars[frente] ?? '', vars[fondo] ?? '')).toBeGreaterThanOrEqual(3)
  })
})

it('el alto contraste supera 7:1 en el texto principal (nivel AAA)', () => {
  expect(contraste(altoClaro.texto ?? '', altoClaro.fondo ?? '')).toBeGreaterThanOrEqual(7)
  expect(contraste(altoOscuro.texto ?? '', altoOscuro.fondo ?? '')).toBeGreaterThanOrEqual(7)
})
