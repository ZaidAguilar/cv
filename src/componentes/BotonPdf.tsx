import type { Textos } from '../contenido'

/** El navegador ofrece "Guardar como PDF" al imprimir; la hoja de impresión deja el CV limpio. */
export function BotonPdf({ t }: { t: Textos }) {
  return (
    <button type="button" className="boton" onClick={() => window.print()}>
      {t.ui.descargarPdf}
    </button>
  )
}
