import { base, type Idioma, type Textos } from '../contenido'
import { BotonPdf } from './BotonPdf'
import { BotonTema } from './BotonTema'
import { SelectorIdioma } from './SelectorIdioma'

interface Props {
  idioma: Idioma
  t: Textos
  rutaBase: string
}

export function Encabezado({ idioma, t, rutaBase }: Props) {
  const { correo, github, linkedin } = base.contacto
  return (
    <header className="encabezado">
      <nav aria-label={t.ui.navegacion} className="barra no-imprimir">
        <SelectorIdioma idioma={idioma} t={t} base={rutaBase} />
        <div className="acciones">
          <BotonTema t={t} />
          <BotonPdf t={t} />
        </div>
      </nav>
      <h1 className="nombre">{base.nombre}</h1>
      <p className="puesto">{t.puesto}</p>
      <address className="contacto" aria-label={t.ui.contacto}>
        <span>{t.ubicacion}</span>
        {correo && (
          <a href={`mailto:${correo}`}>
            <span className="solo-lectores">{t.ui.correo}: </span>
            {correo}
          </a>
        )}
        <a href={github} rel="me noopener">
          {github.replace('https://', '')}
        </a>
        {linkedin && (
          <a href={linkedin} rel="me noopener">
            {linkedin.replace('https://www.', '').replace('https://', '')}
          </a>
        )}
      </address>
    </header>
  )
}
