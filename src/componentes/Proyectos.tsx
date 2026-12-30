import { base, type Textos } from '../contenido'
import { Seccion } from './Seccion'

export function Proyectos({ t }: { t: Textos }) {
  return (
    <Seccion id="proyectos" titulo={t.ui.secciones.proyectos} className="proyectos">
      <p className="nota">{t.ui.notaProyectos}</p>
      <ul className="rejilla-proyectos">
        {base.proyectos.map((proyecto) => {
          const texto = t.proyectos[proyecto.id]
          return (
            <li key={proyecto.id}>
              <article className="tarjeta" aria-labelledby={`proyecto-${proyecto.id}`}>
                <header className="tarjeta-encabezado">
                  <h3 id={`proyecto-${proyecto.id}`} className="entrada-titulo">
                    {proyecto.nombre}
                  </h3>
                  <span className={`estado estado-${proyecto.estado}`}>{t.ui.estados[proyecto.estado]}</span>
                </header>
                <p>{texto.resumen}</p>
                <p className="tenue">{texto.destacado}</p>
                <ul className="etiquetas" aria-label={t.ui.stack}>
                  {proyecto.stack.map((tec) => (
                    <li key={tec}>{tec}</li>
                  ))}
                </ul>
              </article>
            </li>
          )
        })}
      </ul>
    </Seccion>
  )
}
