import { base, type Idioma, type Textos } from '../contenido'
import { formatearPeriodo } from '../fechas'
import { Seccion } from './Seccion'

/**
 * Línea de tiempo: una línea une los puestos (conectividad uniforme) y cada puesto
 * agrupa su rol, fechas y logros (proximidad), con el formato que se espera de un CV (Ley de Jakob).
 */
export function Experiencia({ idioma, t }: { idioma: Idioma; t: Textos }) {
  return (
    <Seccion id="experiencia" titulo={t.ui.secciones.experiencia}>
      <ol className="linea-tiempo">
        {base.experiencia.map((puesto) => {
          const texto = t.experiencia[puesto.id]
          return (
            <li key={puesto.id} className="entrada entrada-tiempo">
              <div className="entrada-cabeza">
                <h3 className="entrada-titulo">
                  {texto.rol} <span className="empresa">· {puesto.empresa}</span>
                </h3>
                <time dateTime={puesto.inicio} className="entrada-fecha">
                  {formatearPeriodo(puesto.inicio, puesto.fin, idioma, t.ui.actual)}
                </time>
              </div>
              <p className="entrada-detalle">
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
