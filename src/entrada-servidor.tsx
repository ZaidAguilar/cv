import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import type { Idioma } from './contenido'

export { etiquetasHead } from './seo'
export { SCRIPT_TEMA } from './tema'
export { IDIOMAS, LOCALES } from './contenido'
export { sitio } from './sitio'

/** HTML de la página de un idioma, para escribirlo en dist/sitio/<idioma>/index.html. */
export function renderizar(idioma: Idioma, rutaBase: string): string {
  return renderToString(
    <StrictMode>
      <App idioma={idioma} rutaBase={rutaBase} />
    </StrictMode>,
  )
}
