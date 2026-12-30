import { useSyncExternalStore } from 'react'
import type { Textos } from '../contenido'
import {
  aplicarContraste,
  aplicarTamano,
  contrasteActual,
  suscribirTema,
  TAMANOS,
  tamanoActual,
  type Contraste,
  type TamanoTexto,
} from '../tema'

const tamanoServidor = (): TamanoTexto => 'normal'
const contrasteServidor = (): Contraste => 'normal'

/**
 * Un solo botón abre las opciones (Ley de Hick: la barra no crece con cada opción).
 * <details> funciona con teclado y lectores de pantalla sin código extra.
 */
export function PanelAccesibilidad({ t }: { t: Textos }) {
  const a = t.ui.accesibilidad
  const tamano = useSyncExternalStore(suscribirTema, tamanoActual, tamanoServidor)
  const contraste = useSyncExternalStore(suscribirTema, contrasteActual, contrasteServidor)

  return (
    <details className="panel-a11y">
      <summary className="boton">{a.boton}</summary>
      <div className="panel-a11y-cuerpo">
        <div role="group" aria-labelledby="titulo-tamano" className="grupo-opciones">
          <p id="titulo-tamano" className="etiqueta-opcion">
            {a.tamanoTexto}
          </p>
          <div className="segmentado">
            {TAMANOS.map((opcion) => (
              <button
                key={opcion}
                type="button"
                className="boton"
                aria-pressed={tamano === opcion}
                onClick={() => aplicarTamano(opcion)}
              >
                {a.tamanos[opcion]}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={contraste === 'alto'}
          className="boton interruptor"
          onClick={() => aplicarContraste(contraste === 'alto' ? 'normal' : 'alto')}
        >
          <span>{a.altoContraste}</span>
          <span className="interruptor-pista" aria-hidden="true" />
        </button>
      </div>
    </details>
  )
}
