import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { LOCALES, textos } from './contenido'
import { idiomaDesdeRuta, idiomaPreferido } from './rutas'
import { prepararTema } from './tema'
import './estilos.css'

prepararTema()

const rutaBase = import.meta.env.BASE_URL
const idioma = idiomaDesdeRuta(location.pathname, rutaBase) ?? idiomaPreferido(navigator.languages)
const raiz = document.getElementById('raiz')

if (raiz) {
  const app = (
    <StrictMode>
      <App idioma={idioma} rutaBase={rutaBase} />
    </StrictMode>
  )
  if (raiz.hasChildNodes()) {
    // Página generada en el build: React solo conecta los botones.
    hydrateRoot(raiz, app)
  } else {
    // Modo desarrollo (npm run dev): no hay HTML generado, se pinta en el navegador.
    document.documentElement.lang = LOCALES[idioma]
    document.title = textos[idioma].meta.titulo
    createRoot(raiz).render(app)
  }
}
