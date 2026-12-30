import { base, type Idioma, type Textos } from '../contenido'
import { formatearPeriodo } from '../fechas'
import { Seccion } from './Seccion'

export function Experiencia({ idioma, t }: { idioma: Idioma; t: Textos }) {
  return (
    <Seccion id="experiencia" titulo={t.ui.secciones.experiencia}>
      <ol className="lista-entradas">
        {base.experiencia.map((puesto) => {
          const texto = t.experiencia[puesto.id]
          return (
            <li key={puesto.id} className="entrada">
              <h3 className="entrada-titulo">
                {texto.rol} <span className="tenue">· {puesto.empresa}</span>
              </h3>
              <p className="entrada-detalle">
                <time dateTime={puesto.inicio}>{formatearPeriodo(puesto.inicio, puesto.fin, idioma, t.ui.actual)}</time>
                <span aria-hidden="true"> · </span>
                {texto.lugar}
                {texto.detalle && (
                  <>
                    <span aria-hidden="true"> · </span>
                    {texto.detalle}
                  </>
                )}
              </p>
              <ul className="logros">
                {texto.logros.map((logro) => (
                  <li key={logro}>{logro}</li>
                ))}
              </ul>
              <ul className="etiquetas" aria-label={t.ui.tecnologias}>
                {puesto.tecnologias.map((tec) => (
                  <li key={tec}>{tec}</li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>
    </Seccion>
  )
}
