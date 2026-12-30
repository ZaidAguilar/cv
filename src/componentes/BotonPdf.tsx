import type { Textos } from '../contenido'

/**
 * La acción principal de la página va resaltada (efecto Von Restorff).
 * El navegador ofrece "Guardar como PDF" al imprimir; la hoja de impresión deja el CV limpio.
 */
export function BotonPdf({ t }: { t: Textos }) {
  return (
    <button type="button" className="boton boton-principal" onClick={() => window.print()}>
      {t.ui.descargarPdf}
    </button>
  )
}
