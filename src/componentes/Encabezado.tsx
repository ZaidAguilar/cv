import { base, type Idioma, type Textos } from '../contenido'
import { BotonPdf } from './BotonPdf'
import { BotonTema } from './BotonTema'
import { Contacto } from './Contacto'
import { PanelAccesibilidad } from './PanelAccesibilidad'
import { SelectorIdioma } from './SelectorIdioma'

interface Props {
  idioma: Idioma
  t: Textos
  rutaBase: string
}

export function Encabezado({ idioma, t, rutaBase }: Props) {
  return (
    <header className="encabezado">
      <nav aria-label={t.ui.navegacion} className="barra no-imprimir">
        <SelectorIdioma idioma={idioma} t={t} base={rutaBase} />
        <div className="acciones">
          <PanelAccesibilidad t={t} />
          <BotonTema t={t} />
          <BotonPdf t={t} />
        </div>
      </nav>
      <h1 className="nombre">{base.nombre}</h1>
      <p className="puesto">{t.puesto}</p>
      <p className="enfoque">{t.enfoque}</p>
      <p className="credencial">{t.credencial}</p>
      <p className="ubicacion">{t.ubicacion}</p>
      <Contacto t={t} />
    </header>
  )
}
