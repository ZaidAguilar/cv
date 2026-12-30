import { base, type Textos } from '../contenido'

/** Enlaces de contacto como botones grandes (Ley de Fitts: fáciles de tocar en el celular). */
export function Contacto({ t, destacado = false }: { t: Textos; destacado?: boolean }) {
  const { correo, github, linkedin } = base.contacto
  return (
    <address className="contacto" aria-label={t.ui.contacto}>
      {correo && (
        <a href={`mailto:${correo}`} className={`boton enlace-contacto ${destacado ? 'boton-principal' : ''}`}>
          <span className="solo-lectores">{t.ui.correo}: </span>
          {correo}
        </a>
      )}
      {linkedin && (
        <a href={linkedin} rel="me noopener" className="boton enlace-contacto">
          LinkedIn
        </a>
      )}
      <a href={github} rel="me noopener" className="boton enlace-contacto">
        GitHub
      </a>
    </address>
  )
}
