import { base, type Idioma, type Textos } from '../contenido'
import { formatearMes } from '../fechas'
import { Seccion } from './Seccion'

export function Lateral({ idioma, t }: { idioma: Idioma; t: Textos }) {
  return (
    <aside className="lateral">
      <Seccion id="habilidades" titulo={t.ui.secciones.habilidades}>
        {/* Grupos cortos de etiquetas en vez de listas largas (fragmentación y Ley de Miller). */}
        <dl className="grupos">
          {t.habilidades.map((grupo) => (
            <div key={grupo.grupo}>
              <dt>{grupo.grupo}</dt>
              <dd>
                <ul className="etiquetas etiquetas-compactas">
                  {grupo.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Seccion>

      <Seccion id="certificaciones" titulo={t.ui.secciones.certificaciones}>
        <ul className="lista-certificaciones">
          {base.certificaciones.map((c) => (
            <li key={c.nombre}>
              <span>{c.nombre}</span>
              <time dateTime={c.fecha} className="tenue">
                {formatearMes(c.fecha, idioma)}
              </time>
            </li>
          ))}
        </ul>
        <p className="nota-lateral">{t.ui.trailhead}</p>
      </Seccion>

      <Seccion id="idiomas" titulo={t.ui.secciones.idiomas}>
        <dl className="grupos">
          {base.idiomas.map((i) => (
            <div key={i.codigo}>
              <dt>{t.ui.nombresIdioma[i.codigo]}</dt>
              <dd>{t.ui.niveles[i.nivel]}</dd>
            </div>
          ))}
        </dl>
      </Seccion>
    </aside>
  )
}
