import { LLAVE_CONTRASTE, LLAVE_TEXTO, SCRIPT_TEMA } from './tema'

function correrScript(): void {
  // Es el mismo texto que va en el <head> de cada página.
  new Function(SCRIPT_TEMA)()
}

describe('script de preferencias del <head>', () => {
  it('sin nada guardado usa claro, texto normal y contraste normal', () => {
    correrScript()
    const { tema, texto, contraste } = document.documentElement.dataset
    expect({ tema, texto, contraste }).toEqual({ tema: 'claro', texto: 'normal', contraste: 'normal' })
  })

  it('aplica lo que la persona eligió en otra visita', () => {
    localStorage.setItem(LLAVE_TEXTO, 'grande')
    localStorage.setItem(LLAVE_CONTRASTE, 'alto')
    correrScript()
    expect(document.documentElement.dataset.texto).toBe('grande')
    expect(document.documentElement.dataset.contraste).toBe('alto')
  })

  it('respeta que el sistema pida más contraste', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (consulta: string) => ({ matches: consulta === '(prefers-contrast: more)' }) as MediaQueryList,
    )
    correrScript()
    expect(document.documentElement.dataset.contraste).toBe('alto')
  })

  it('ignora valores guardados que no existen', () => {
    localStorage.setItem(LLAVE_TEXTO, 'gigante')
    correrScript()
    expect(document.documentElement.dataset.texto).toBe('normal')
  })
})
