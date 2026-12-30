import type { Idioma, Mes } from './contenido'

/*
 * Nombres de mes propios en vez de Intl.DateTimeFormat: el HTML se genera en Node y luego
 * React lo hidrata en el navegador; si las dos versiones de ICU escriben distinto
 * ("oct 2024" contra "oct. 2024"), React tendría que repintar la página.
 */
const MESES: Record<Idioma, readonly string[]> = {
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
}

export function formatearMes(mes: Mes, idioma: Idioma): string {
  const [anio, numeroMes] = mes.split('-')
  const nombre = MESES[idioma][Number(numeroMes) - 1]
  if (!anio || !nombre) throw new Error(`Mes inválido: ${mes}`)
  return `${nombre} ${anio}`
}

export function formatearPeriodo(inicio: Mes, fin: Mes | null, idioma: Idioma, textoActual: string): string {
  return `${formatearMes(inicio, idioma)} – ${fin ? formatearMes(fin, idioma) : textoActual}`
}
