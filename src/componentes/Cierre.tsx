import type { Textos } from '../contenido'
import { Contacto } from './Contacto'

/** La página termina con una acción clara (regla del fin de pico: el final pesa en el recuerdo). */
export function Cierre({ t }: { t: Textos }) {
  return (
    <section aria-labelledby="titulo-cierre" className="cierre">
      <h2 id="titulo-cierre" className="cierre-titulo">
        {t.ui.cierre.titulo}
      </h2>
      <p>{t.ui.cierre.texto}</p>
      <Contacto t={t} destacado />
    </section>
  )
}
