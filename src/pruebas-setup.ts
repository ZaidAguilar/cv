import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  for (const atributo of ['data-tema', 'data-texto', 'data-contraste']) document.documentElement.removeAttribute(atributo)
  localStorage.clear()
})
