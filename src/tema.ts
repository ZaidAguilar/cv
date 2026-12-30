export type Tema = 'claro' | 'oscuro'
export const LLAVE_TEMA = 'cv-tema'

/**
 * Corre en el <head> antes de pintar, para que no parpadee el tema equivocado.
 * Usa lo guardado; si no hay nada, lo que pida el sistema.
 */
export const SCRIPT_TEMA = `(function(){try{var t=localStorage.getItem('${LLAVE_TEMA}');if(t!=='claro'&&t!=='oscuro'){t=matchMedia('(prefers-color-scheme: dark)').matches?'oscuro':'claro'}document.documentElement.dataset.tema=t}catch(e){document.documentElement.dataset.tema='claro'}})()`

/** Lo mismo que SCRIPT_TEMA, para el modo desarrollo, donde no hay HTML generado. */
export function prepararTema(): void {
  if (document.documentElement.dataset.tema) return
  let guardado: string | null
  try {
    guardado = localStorage.getItem(LLAVE_TEMA)
  } catch {
    guardado = null
  }
  document.documentElement.dataset.tema =
    guardado === 'claro' || guardado === 'oscuro'
      ? guardado
      : matchMedia('(prefers-color-scheme: dark)').matches
        ? 'oscuro'
        : 'claro'
}

export function temaActual(): Tema {
  return document.documentElement.dataset.tema === 'oscuro' ? 'oscuro' : 'claro'
}

export function aplicarTema(tema: Tema): void {
  document.documentElement.dataset.tema = tema
  try {
    localStorage.setItem(LLAVE_TEMA, tema)
  } catch {
    // Navegación privada sin almacenamiento: el tema dura solo esta visita.
  }
}

export function suscribirTema(aviso: () => void): () => void {
  const observador = new MutationObserver(aviso)
  observador.observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] })
  return () => observador.disconnect()
}
