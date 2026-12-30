/*
 * Preferencias de lectura: tema, tamaño de texto y contraste.
 * Se guardan en el navegador y se aplican como atributos data-* en <html>,
 * así el CSS las resuelve con variables y no hay que repintar la página.
 */
export type Tema = 'claro' | 'oscuro'
export type TamanoTexto = 'normal' | 'grande' | 'muy-grande'
export type Contraste = 'normal' | 'alto'

export const TAMANOS: readonly TamanoTexto[] = ['normal', 'grande', 'muy-grande']

export const LLAVE_TEMA = 'cv-tema'
export const LLAVE_TEXTO = 'cv-texto'
export const LLAVE_CONTRASTE = 'cv-contraste'

/**
 * Corre en el <head> antes de pintar, para que no parpadee el tema equivocado.
 * Usa lo guardado; si no hay nada, lo que pida el sistema (modo oscuro, más contraste).
 */
export const SCRIPT_TEMA = `(function(){var d=document.documentElement,g=function(k){try{return localStorage.getItem(k)}catch(e){return null}},m=function(q){try{return matchMedia(q).matches}catch(e){return false}};var t=g('${LLAVE_TEMA}');d.dataset.tema=(t==='claro'||t==='oscuro')?t:(m('(prefers-color-scheme: dark)')?'oscuro':'claro');var x=g('${LLAVE_TEXTO}');d.dataset.texto=(x==='grande'||x==='muy-grande')?x:'normal';var c=g('${LLAVE_CONTRASTE}');d.dataset.contraste=(c==='alto'||c==='normal')?c:(m('(prefers-contrast: more)')?'alto':'normal')})()`

function leer(llave: string): string | null {
  try {
    return localStorage.getItem(llave)
  } catch {
    return null
  }
}

function guardar(llave: string, valor: string): void {
  try {
    localStorage.setItem(llave, valor)
  } catch {
    // Navegación privada sin almacenamiento: la preferencia dura solo esta visita.
  }
}

function pide(consulta: string): boolean {
  return typeof matchMedia === 'function' && matchMedia(consulta).matches
}

/** Lo mismo que SCRIPT_TEMA, para el modo desarrollo, donde no hay HTML generado. */
export function prepararTema(): void {
  const d = document.documentElement
  if (d.dataset.tema) return
  const tema = leer(LLAVE_TEMA)
  d.dataset.tema = tema === 'claro' || tema === 'oscuro' ? tema : pide('(prefers-color-scheme: dark)') ? 'oscuro' : 'claro'
  const texto = leer(LLAVE_TEXTO)
  d.dataset.texto = texto === 'grande' || texto === 'muy-grande' ? texto : 'normal'
  const contraste = leer(LLAVE_CONTRASTE)
  d.dataset.contraste = contraste === 'alto' || contraste === 'normal' ? contraste : pide('(prefers-contrast: more)') ? 'alto' : 'normal'
}

export function temaActual(): Tema {
  return document.documentElement.dataset.tema === 'oscuro' ? 'oscuro' : 'claro'
}

export function tamanoActual(): TamanoTexto {
  const valor = document.documentElement.dataset.texto
  return valor === 'grande' || valor === 'muy-grande' ? valor : 'normal'
}

export function contrasteActual(): Contraste {
  return document.documentElement.dataset.contraste === 'alto' ? 'alto' : 'normal'
}

export function aplicarTema(tema: Tema): void {
  document.documentElement.dataset.tema = tema
  guardar(LLAVE_TEMA, tema)
}

export function aplicarTamano(tamano: TamanoTexto): void {
  document.documentElement.dataset.texto = tamano
  guardar(LLAVE_TEXTO, tamano)
}

export function aplicarContraste(contraste: Contraste): void {
  document.documentElement.dataset.contraste = contraste
  guardar(LLAVE_CONTRASTE, contraste)
}

export function suscribirTema(aviso: () => void): () => void {
  const observador = new MutationObserver(aviso)
  observador.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-tema', 'data-texto', 'data-contraste'],
  })
  return () => observador.disconnect()
}
