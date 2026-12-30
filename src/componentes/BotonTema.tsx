import { useSyncExternalStore } from 'react'
import type { Textos } from '../contenido'
import { aplicarTema, suscribirTema, temaActual, type Tema } from '../tema'

// En el servidor no hay tema; React vuelve a pintar el botón con el real al hidratar.
const temaServidor = (): Tema => 'claro'

export function BotonTema({ t }: { t: Textos }) {
  const tema = useSyncExternalStore(suscribirTema, temaActual, temaServidor)
  const siguiente: Tema = tema === 'oscuro' ? 'claro' : 'oscuro'
  const etiqueta = siguiente === 'oscuro' ? t.ui.temaOscuro : t.ui.temaClaro

  return (
    <button type="button" className="boton" onClick={() => aplicarTema(siguiente)} aria-label={etiqueta} title={etiqueta}>
      <span aria-hidden="true">{tema === 'oscuro' ? '☀' : '☾'}</span>
    </button>
  )
}
