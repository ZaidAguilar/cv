import { formatearMes, formatearPeriodo } from './fechas'

describe('fechas', () => {
  it('escribe el mes en cada idioma', () => {
    expect(formatearMes('2024-10', 'es')).toBe('oct 2024')
    expect(formatearMes('2024-10', 'en')).toBe('Oct 2024')
    expect(formatearMes('2024-10', 'pt')).toBe('out 2024')
  })

  it('un periodo abierto termina en "actual"', () => {
    expect(formatearPeriodo('2024-10', null, 'es', 'Actual')).toBe('oct 2024 – Actual')
    expect(formatearPeriodo('2022-01', '2023-09', 'en', 'Present')).toBe('Jan 2022 – Sep 2023')
  })

  it('rechaza un mes que no existe', () => {
    expect(() => formatearMes('2024-13', 'es')).toThrow()
  })
})
