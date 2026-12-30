import { base, type Textos } from '../contenido'
import { Seccion } from './Seccion'

export function Lateral({ t }: { t: Textos }) {
  return (
    <aside className="lateral">
      <Seccion id="habilidades" titulo={t.ui.secciones.habilidades}>
        <ul className="lista-simple">
          {t.habilidades.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </Seccion>

      <Seccion id="frameworks" titulo={t.ui.secciones.frameworks}>
        <dl className="grupos">
          {base.frameworks.map((grupo, i) => (
            <div key={grupo.grupo}>
              <dt>{t.gruposFrameworks[i] ?? grupo.grupo}</dt>
              <dd>{grupo.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Seccion>

      <Seccion id="idiomas" titulo={t.ui.secciones.idiomas}>
        <dl className="grupos grupos-en-linea">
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
