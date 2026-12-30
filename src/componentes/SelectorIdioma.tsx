import { IDIOMAS, LOCALES, type Idioma, type Textos } from '../contenido'
import { rutaDeIdioma } from '../rutas'

interface Props {
  idioma: Idioma
  t: Textos
  base: string
}

export function SelectorIdioma({ idioma, t, base }: Props) {
  return (
    <ul className="selector-idioma" aria-label={t.ui.idioma}>
      {IDIOMAS.map((i) => (
        <li key={i}>
          <a
            href={rutaDeIdioma(i, base)}
            hrefLang={LOCALES[i]}
            lang={LOCALES[i]}
            aria-current={i === idioma ? 'page' : undefined}
            className="boton boton-idioma"
          >
            <span aria-hidden="true">{i.toUpperCase()}</span>
            <span className="solo-lectores">{t.ui.nombresIdioma[i]}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
