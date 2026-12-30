import { textos, type Idioma } from './contenido'
import { Educacion } from './componentes/Educacion'
import { Encabezado } from './componentes/Encabezado'
import { Experiencia } from './componentes/Experiencia'
import { Lateral } from './componentes/Lateral'
import { Proyectos } from './componentes/Proyectos'
import { Seccion } from './componentes/Seccion'

interface Props {
  idioma: Idioma
  /** Carpeta donde vive el sitio (import.meta.env.BASE_URL). */
  rutaBase?: string
}

export function App({ idioma, rutaBase = '/' }: Props) {
  const t = textos[idioma]
  return (
    <>
      <a href="#contenido" className="saltar no-imprimir">
        {t.ui.saltarAlContenido}
      </a>
      <div className="pagina">
        <Encabezado idioma={idioma} t={t} rutaBase={rutaBase} />
        <main id="contenido" tabIndex={-1} className="cuerpo">
          <div className="principal">
            <Seccion id="perfil" titulo={t.ui.secciones.perfil}>
              <p>{t.perfil}</p>
            </Seccion>
            <Experiencia idioma={idioma} t={t} />
            <Educacion t={t} />
          </div>
          <Lateral idioma={idioma} t={t} />
          <Proyectos t={t} />
        </main>
        <footer className="pie no-imprimir">
          <p>{t.ui.pie}</p>
        </footer>
      </div>
    </>
  )
}
