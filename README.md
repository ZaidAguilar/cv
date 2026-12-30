# CV de Zaid Aguilar

Sitio estático con mi currículum en **español, inglés y portugués**, más una sección con mis proyectos personales. La idea es compartir un solo link cuando me piden el CV.

- Una URL por idioma: `/es/`, `/en/` y `/pt/`. La raíz manda al idioma del navegador.
- Botón para cambiar entre tema claro y oscuro (recuerda la elección).
- Opciones de **accesibilidad**: tamaño de texto y alto contraste (también respeta las preferencias del sistema).
- Botón **Descargar PDF**: abre la impresión del navegador con una hoja de estilo pensada para papel; ahí se elige "Guardar como PDF".

## Estado

- Repositorio **privado**. El sitio todavía **no está publicado**.
- Antes de publicar falta decidir qué datos de contacto mostrar y si debe aparecer en buscadores (ver [Publicar](#publicar)).

## Probar en tu compu (Windows)

Necesitas Node.js 22 o más nuevo (`winget install OpenJS.NodeJS.LTS`).

- Doble clic en `probar.bat`: abre http://localhost:5580/es/ con recarga en vivo mientras editas.
- `probar.bat final`: corre las pruebas, hace el build de producción y lo abre en http://localhost:5581/es/, tal como quedaría publicado.

Con la terminal:

```bash
npm ci
npm run dev          # http://localhost:5580/es/
npm run verificar    # lint, tipos, pruebas y build, igual que el CI
```

## Cambiar el contenido

Todo el texto vive en `src/contenido/`:

| Archivo | Qué tiene |
|---|---|
| `base.ts` | Lo que no se traduce: nombre, contacto, fechas, empresas, tecnologías y stack de cada proyecto |
| `es.ts`, `en.ts`, `pt.ts` | Los textos de cada idioma |
| `tipos.ts` | La forma de los datos. Si agregas un puesto o un proyecto, TypeScript marca error hasta que los tres idiomas lo tengan |

Los ajustes de publicación (URL pública y si se indexa en buscadores) están en `src/sitio.ts`. Los colores y medidas, en las variables al inicio de `src/estilos.css`.

## Tecnologías y prácticas

| Tema | Cómo se resolvió |
|---|---|
| Stack | React 19, TypeScript estricto, Vite 8 y Tailwind CSS 4 |
| Render | Cada idioma se genera como HTML estático en el build (`scripts/prerender.ts` con `react-dom/server`) y React solo hidrata los botones. Carga rápido y se lee sin JavaScript |
| i18n | Textos tipados por idioma, URL por idioma, `lang` en el documento, `hreflang` y elección automática según el navegador |
| Accesibilidad | WCAG 2.2 AA: tamaño de texto, alto contraste, teclado completo, foco visible, botones de 44 px y lectores de pantalla. Las pruebas revisan el contraste de cada color y corren axe-core en los tres idiomas. Detalle en [`docs/UX.md`](docs/UX.md) |
| Diseño | Aplica las Leyes de UX que tienen sentido en un CV; la tabla está en [`docs/UX.md`](docs/UX.md) |
| SEO | Título y descripción por idioma, canonical, Open Graph, JSON-LD de `Person`, `robots.txt` y `sitemap.xml` (este solo si se permite indexar) |
| Seguridad | Content Security Policy sin `unsafe-inline`: el build calcula el hash SHA-256 de cada script en línea. Sin dependencias en el navegador más allá de React |
| Tema | Claro y oscuro con variables CSS; un script mínimo en el `<head>` evita el parpadeo del tema equivocado |
| Impresión | Hoja `@media print` en blanco y negro, sin botones y sin cortar puestos entre páginas |
| Pruebas | Vitest y Testing Library: contenido completo en los tres idiomas, rutas, fechas, SEO, hidratación sin diferencias, accesibilidad y una revisión de que no se cuelen datos privados (teléfono, dirección, CURP, fecha de nacimiento) |
| Calidad | ESLint con reglas estrictas de typescript-eslint y de React Hooks |
| CI/CD | GitHub Actions: `ci` (lint, pruebas, build), `autoria` (commits a mi nombre) y `publicar` (GitHub Pages, apagado hasta decidirlo). Dependabot para dependencias |

## Publicar

Publicar deja el CV visible para cualquiera que tenga el link.

1. Decidir los datos de contacto en `src/contenido/base.ts` (hoy: correo, LinkedIn y GitHub; no se muestra teléfono ni dirección).
2. Decidir `indexable` en `src/sitio.ts`: `false` (solo quien tenga el link) o `true` (aparece en buscadores).
3. GitHub Pages en un repositorio privado requiere un plan de pago de GitHub. Con el plan gratuito hay que hacer el repositorio público.
4. En **Settings > Pages**, elegir **GitHub Actions** como fuente.
5. En **Settings > Secrets and variables > Actions > Variables**, crear `PUBLICAR_SITIO` con el valor `si`.
6. Correr el workflow `publicar` (o hacer cualquier cambio en `main`). El link queda en https://zaidaguilar.github.io/cv/
