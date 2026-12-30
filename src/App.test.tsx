import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { act } from 'react'
import { App } from './App'
import { base, IDIOMAS, textos } from './contenido'
import { LLAVE_TEMA } from './tema'

describe('página del CV', () => {
  it.each(IDIOMAS)('en %s muestra nombre, secciones y los cinco proyectos', (idioma) => {
    const t = textos[idioma]
    render(<App idioma={idioma} />)
    expect(screen.getByRole('heading', { level: 1, name: base.nombre })).toBeInTheDocument()
    for (const titulo of Object.values(t.ui.secciones)) {
      expect(screen.getByRole('heading', { level: 2, name: titulo })).toBeInTheDocument()
    }
    const proyectos = screen.getByRole('region', { name: t.ui.secciones.proyectos })
    expect(within(proyectos).getAllByRole('article')).toHaveLength(base.proyectos.length)
  })

  it('el selector marca el idioma actual y enlaza a los otros con la base del sitio', () => {
    render(<App idioma="en" rutaBase="/cv/" />)
    const actual = screen.getByRole('link', { current: 'page' })
    expect(actual).toHaveAttribute('href', '/cv/en/')
    expect(screen.getByRole('link', { name: 'Português' })).toHaveAttribute('href', '/cv/pt/')
    expect(screen.getByRole('link', { name: 'Español' })).toHaveAttribute('hreflang', 'es-MX')
  })

  it('el botón de tema cambia entre claro y oscuro y lo recuerda', async () => {
    document.documentElement.dataset.tema = 'claro'
    const usuario = userEvent.setup()
    render(<App idioma="es" />)
    await usuario.click(screen.getByRole('button', { name: textos.es.ui.temaOscuro }))
    expect(document.documentElement.dataset.tema).toBe('oscuro')
    expect(localStorage.getItem(LLAVE_TEMA)).toBe('oscuro')
    expect(screen.getByRole('button', { name: textos.es.ui.temaClaro })).toBeInTheDocument()
  })

  it('el botón de PDF abre la impresión del navegador', async () => {
    const imprimir = vi.spyOn(window, 'print').mockImplementation(() => undefined)
    render(<App idioma="pt" />)
    await userEvent.setup().click(screen.getByRole('button', { name: textos.pt.ui.descargarPdf }))
    expect(imprimir).toHaveBeenCalledOnce()
  })

  it.each(IDIOMAS)('en %s no tiene problemas de accesibilidad detectables', async (idioma) => {
    const { container } = render(<App idioma={idioma} />)
    // jsdom no calcula colores, así que el contraste se revisa a mano y no aquí.
    const resultado = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })
    expect(resultado.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([])
  })

  it.each(IDIOMAS)('el HTML generado en %s se hidrata sin diferencias', async (idioma) => {
    const contenedor = document.createElement('div')
    contenedor.innerHTML = renderToString(<App idioma={idioma} rutaBase="/cv/" />)
    document.body.append(contenedor)
    const errores: unknown[] = []
    await act(async () => {
      hydrateRoot(contenedor, <App idioma={idioma} rutaBase="/cv/" />, {
        onRecoverableError: (error) => errores.push(error),
      })
    })
    expect(errores).toEqual([])
    contenedor.remove()
  })
})
