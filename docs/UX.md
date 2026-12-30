# Leyes de UX y accesibilidad en el CV

Referencia: [Leyes de UX](https://lawsofux.com/es/). Esta tabla dice dónde se aplica cada ley que tiene sentido en una página de CV. Sirve también como lista para revisar las demás apps.

| Ley | Cómo se aplica aquí |
|---|---|
| Ley de Jakob | Estructura de CV conocida: nombre, puesto y contacto arriba, experiencia en orden, idiomas a la izquierda y acciones a la derecha en la barra |
| Efecto de posición en serie | Lo primero son las cuatro cifras clave; lo último es la llamada a contactar |
| Efecto Von Restorff | "Descargar PDF" es el único botón relleno de color; las cifras clave van grandes y en el color de acento |
| Regla del fin de pico | La página cierra con "¿Platicamos?" y botones de correo y LinkedIn |
| Ley de Miller y fragmentación | Cuatro cifras clave, no más; habilidades en grupos cortos de etiquetas en vez de listas largas |
| Ley de Hick y sobrecarga de opciones | La barra tiene pocas acciones; tamaño de texto y contraste viven dentro de un solo botón "Accesibilidad" |
| Ley de Fitts | Botones y enlaces de al menos 44 × 44 px, contacto como botones grandes |
| Ley de proximidad | Cada puesto agrupa rol, fecha, lugar, logros y tecnologías; más espacio entre secciones que dentro de ellas |
| Ley de región común | Los tres idiomas y los tamaños de texto comparten un marco; cada proyecto y cada cifra es una tarjeta |
| Ley de conectividad uniforme | Una línea vertical une los puestos de la experiencia |
| Ley de la semejanza | Todas las tecnologías se ven como la misma etiqueta, en experiencia, habilidades y proyectos |
| Ley de Prägnanz | Una jerarquía simple: nombre, puesto, enfoque, credencial, ubicación |
| Efecto de estética-usabilidad | Paleta corta, esquinas y espacios consistentes, variables de diseño en un solo lugar |
| Umbral de Doherty | El HTML de cada idioma llega ya generado; la página se lee antes de que cargue JavaScript y los botones responden al instante |
| Ley de Postel | El idioma del navegador se acepta en cualquier forma (es-MX, pt-BR, EN-gb) |
| Carga cognitiva y atención selectiva | Logros con cifras al frente, fechas alineadas a la derecha para escanear, el resto en gris |

## Accesibilidad (WCAG 2.2 AA)

| Criterio | Cómo se cumple |
|---|---|
| Contraste 1.4.3 y 1.4.11 | `src/contraste.test.ts` revisa texto (4.5:1) y bordes y foco (3:1) en claro, oscuro y alto contraste |
| Tamaño de texto 1.4.4 | Opción Normal, Grande y Muy grande; todo está en `rem`, así que también funciona el zoom del navegador |
| Alto contraste | Interruptor propio y detección de `prefers-contrast: more` |
| Movimiento | Sin animaciones si el sistema pide `prefers-reduced-motion` |
| Teclado 2.1.1 y 2.4.1 | Todo se usa con Tab, Enter y Espacio; el primer Tab lleva a "Saltar al contenido" |
| Foco visible 2.4.7 y 2.4.11 | Contorno de 3 px (4 px en alto contraste) que nunca queda tapado |
| Tamaño de objetivo 2.5.8 | Controles de 44 px o más |
| Lectores de pantalla | Encabezados en orden, regiones con nombre, `lang` por página y por enlace de idioma, `aria-pressed` y `role="switch"` en las opciones, íconos decorativos ocultos |
| Idioma 3.1.1 y 3.1.2 | Cada página declara su idioma y cada enlace de idioma el suyo |
| Revisión automática | axe-core corre en las pruebas en los tres idiomas |
