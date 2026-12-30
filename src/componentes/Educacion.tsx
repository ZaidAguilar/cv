import { base, type Textos } from '../contenido'
import { Seccion } from './Seccion'

export function Educacion({ t }: { t: Textos }) {
  return (
    <Seccion id="educacion" titulo={t.ui.secciones.educacion}>
      <ul className="lista-entradas">
        {base.educacion.map((estudio, i) => {
          const texto = t.educacion[i]
          return (
            <li key={estudio.institucion} className="entrada">
              <h3 className="entrada-titulo">{texto?.titulo}</h3>
              <p className="entrada-detalle">
                {estudio.institucion}
                <span aria-hidden="true"> · </span>
                {texto?.lugar}
                <span aria-hidden="true"> · </span>
                <time dateTime={String(estudio.inicio)}>{estudio.inicio}</time> –{' '}
                <time dateTime={String(estudio.fin)}>{estudio.fin}</time>
              </p>
            </li>
          )
        })}
      </ul>
    </Seccion>
  )
}
