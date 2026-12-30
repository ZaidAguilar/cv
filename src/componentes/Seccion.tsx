import type { ReactNode } from 'react'

interface Props {
  id: string
  titulo: string
  children: ReactNode
  className?: string
}

export function Seccion({ id, titulo, children, className = '' }: Props) {
  return (
    <section aria-labelledby={`titulo-${id}`} className={`seccion ${className}`}>
      <h2 id={`titulo-${id}`} className="titulo-seccion">
        {titulo}
      </h2>
      {children}
    </section>
  )
}
