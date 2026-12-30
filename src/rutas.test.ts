import { idiomaDesdeRuta, idiomaPreferido, rutaDeIdioma } from './rutas'

describe('rutas por idioma', () => {
  it('lee el idioma de la ruta con y sin base', () => {
    expect(idiomaDesdeRuta('/en/')).toBe('en')
    expect(idiomaDesdeRuta('/cv/pt/', '/cv/')).toBe('pt')
    expect(idiomaDesdeRuta('/cv/', '/cv/')).toBeNull()
    expect(idiomaDesdeRuta('/fr/')).toBeNull()
  })

  it('arma la ruta de cada idioma', () => {
    expect(rutaDeIdioma('es')).toBe('/es/')
    expect(rutaDeIdioma('en', '/cv/')).toBe('/cv/en/')
    expect(rutaDeIdioma('pt', '/cv')).toBe('/cv/pt/')
  })

  it('elige el idioma del navegador o español', () => {
    expect(idiomaPreferido(['pt-BR', 'en'])).toBe('pt')
    expect(idiomaPreferido(['fr-FR', 'EN-gb'])).toBe('en')
    expect(idiomaPreferido(['de'])).toBe('es')
    expect(idiomaPreferido([])).toBe('es')
  })
})
