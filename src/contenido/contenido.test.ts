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

  it.each(IDIOMAS)('%s tiene los mismos grupos de habilidades y estudios que el español', (idioma) => {
    expect(textos[idioma].educacion).toHaveLength(base.educacion.length)
    expect(textos[idioma].habilidades.map((g) => g.items.length)).toEqual(textos.es.habilidades.map((g) => g.items.length))
  })

  it.each(IDIOMAS)('%s tiene los mismos logros por puesto que el español', (idioma) => {
    for (const puesto of base.experiencia) {
      expect(textos[idioma].experiencia[puesto.id].logros).toHaveLength(textos.es.experiencia[puesto.id].logros.length)
    }
  })

  it.each(IDIOMAS)('%s tiene entre 3 y 4 cifras clave, las mismas que el español', (idioma) => {
    expect(textos[idioma].destacados.length).toBeGreaterThanOrEqual(3)
    expect(textos[idioma].destacados.length).toBeLessThanOrEqual(4)
    expect(textos[idioma].destacados).toHaveLength(textos.es.destacados.length)
  })

  it('cada idioma está traducido de verdad (no se copió el español)', () => {
    expect(textos.en.perfil).not.toBe(textos.es.perfil)
    expect(textos.pt.perfil).not.toBe(textos.es.perfil)
    expect(textos.pt.perfil).not.toBe(textos.en.perfil)
    for (const proyecto of base.proyectos) {
      expect(textos.pt.proyectos[proyecto.id].resumen).not.toBe(textos.es.proyectos[proyecto.id].resumen)
    }
  })

  it('la experiencia muestra primero los puestos actuales y luego por fecha de salida', () => {
    const fines = base.experiencia.map((p) => p.fin ?? '9999-12')
    expect([...fines].sort().reverse()).toEqual(fines)
  })

  it('cada fecha es AAAA-MM válida y ningún periodo termina antes de empezar', () => {
    for (const { inicio, fin } of base.experiencia) {
      expect(inicio).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/)
      if (fin) {
        expect(fin).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/)
        expect(fin >= inicio).toBe(true)
      }
    }
    for (const { fecha } of base.certificaciones) expect(fecha).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/)
    for (const { inicio, fin } of base.educacion) expect(fin).toBeGreaterThanOrEqual(inicio)
  })
})
