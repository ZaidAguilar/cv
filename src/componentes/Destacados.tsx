import type { Textos } from '../contenido'

/** Cifras clave al inicio (efecto de posición en serie y Von Restorff: lo primero y lo distinto se recuerda). */
export function Destacados({ t }: { t: Textos }) {
  return (
    <section aria-labelledby="titulo-destacados" className="destacados">
      <h2 id="titulo-destacados" className="solo-lectores">
        {t.ui.destacados}
      </h2>
      <ul className="rejilla-destacados">
        {t.destacados.map((d) => (
          <li key={d.valor} className="destacado">
            <span className="destacado-valor">{d.valor}</span>
            <span className="destacado-etiqueta">{d.etiqueta}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
