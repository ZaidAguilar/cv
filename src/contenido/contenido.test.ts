import { base, IDIOMAS, textos } from '.'

function textosPlanos(valor: unknown): string[] {
  if (typeof valor === 'string') return [valor]
  if (Array.isArray(valor)) return valor.flatMap(textosPlanos)
  if (valor && typeof valor === 'object') return Object.values(valor).flatMap(textosPlanos)
  return []
}

describe('contenido del CV', () => {
  it.each(IDIOMAS)('%s no tiene textos vacíos', (idioma) => {
    for (const texto of textosPlanos(textos[idioma])) {
      expect(texto.trim()).not.toBe('')
    }
  })

  it.each(IDIOMAS)('%s tiene un nombre por cada grupo de frameworks y por cada estudio', (idioma) => {
    expect(textos[idioma].gruposFrameworks).toHaveLength(base.frameworks.length)
    expect(textos[idioma].educacion).toHaveLength(base.educacion.length)
  })

  it('cada idioma está traducido de verdad (no se copió el español)', () => {
    expect(textos.en.perfil).not.toBe(textos.es.perfil)
    expect(textos.pt.perfil).not.toBe(textos.es.perfil)
    expect(textos.pt.perfil).not.toBe(textos.en.perfil)
    for (const proyecto of base.proyectos) {
      expect(textos.pt.proyectos[proyecto.id].resumen).not.toBe(textos.es.proyectos[proyecto.id].resumen)
    }
  })

  it('la experiencia va de la más reciente a la más antigua', () => {
    const inicios = base.experiencia.map((p) => p.inicio)
    expect([...inicios].sort().reverse()).toEqual(inicios)
  })

  it('cada fecha es AAAA-MM válida y ningún periodo termina antes de empezar', () => {
    const periodos = [...base.experiencia, ...base.educacion]
    for (const { inicio, fin } of periodos) {
      expect(inicio).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/)
      if (fin) {
        expect(fin).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/)
        expect(fin >= inicio).toBe(true)
      }
    }
  })
})
