import type { Textos } from './tipos'

export const es: Textos = {
  meta: {
    titulo: 'Zaid Aguilar · Backend Engineer',
    descripcion:
      'CV de Zaid Aguilar, Backend Engineer: APIs y microservicios con Java, .NET y Python para banca, ciberseguridad y biometría.',
  },
  ui: {
    saltarAlContenido: 'Saltar al contenido',
    navegacion: 'Opciones de la página',
    idioma: 'Idioma',
    nombresIdioma: { es: 'Español', en: 'English', pt: 'Português' },
    temaClaro: 'Cambiar a tema claro',
    temaOscuro: 'Cambiar a tema oscuro',
    descargarPdf: 'Descargar PDF',
    actual: 'Actual',
    tecnologias: 'Tecnologías',
    stack: 'Stack',
    contacto: 'Contacto',
    correo: 'Correo',
    estados: { beta: 'Lista para beta', mvp: 'MVP terminado', piloto: 'Piloto en preparación' },
    niveles: { nativo: 'Nativo', B2: 'B2', B1: 'B1' },
    secciones: {
      perfil: 'Perfil',
      experiencia: 'Experiencia',
      educacion: 'Educación',
      habilidades: 'Habilidades',
      frameworks: 'Frameworks y herramientas',
      idiomas: 'Idiomas',
      proyectos: 'Proyectos personales',
    },
    notaProyectos: 'Productos propios en desarrollo. Los repositorios son privados; puedo mostrar una demo si te interesa.',
    pie: 'Esta página también se puede imprimir o guardar como PDF.',
  },
  puesto: 'Backend Engineer | APIs y microservicios',
  ubicacion: 'Ciudad de México, México',
  perfil:
    'Ingeniero en Sistemas Computacionales por el IPN, enfocado en backend: APIs y microservicios con Java, .NET y Python. He trabajado en banca, ciberseguridad y biometría, diseñando y optimizando bases de datos y liderando un equipo multidisciplinario con Scrum. En mis proyectos personales construyo productos completos con Java 21, Quarkus y React.',
  experiencia: {
    eviden: {
      rol: 'Support Developer L3',
      lugar: 'Querétaro',
      modalidad: 'Medio tiempo',
      logros: [
        'Soporte y mantenimiento de aplicativos Java, .NET y Python.',
        'Mantenimiento de sistemas y aplicativos en entornos Linux y macOS.',
        'Soporte técnico a equipos de India y Estados Unidos.',
      ],
    },
    'grupo-salinas': {
      rol: 'Senior Developer',
      lugar: 'Ciudad de México',
      modalidad: 'Tiempo completo',
      logros: [
        'Desarrollo y mantenimiento de aplicativos Java, .NET/.NET Core y Python.',
        'APIs y arquitectura de microservicios con Spring y Spring Boot para la gestión de datos biométricos.',
        'Experiencia en entornos bancarios, ciberseguridad y biometría.',
        'Diseño y optimización de bases de datos SQL Server, PostgreSQL y Oracle.',
        'Líder técnico de un equipo de desarrollo multidisciplinario con metodología ágil Scrum.',
      ],
    },
    neoris: {
      rol: 'Jr Developer',
      lugar: 'Ciudad de México',
      modalidad: 'Tiempo completo',
      logros: [
        'Desarrollo de aplicativos Java y .NET, APIs con Spring y microservicios.',
        'Experiencia en entorno bancario y en la migración de sistemas bancarios.',
        'Gestión de bases de datos Informix.',
      ],
    },
  },
  educacion: [{ titulo: 'Ingeniería en Sistemas Computacionales', lugar: 'Ciudad de México' }],
  habilidades: [
    'Programación con Java',
    'Programación con Python',
    'Programación con C# (.NET Framework y .NET Core)',
    'Programación con C/C++',
    'Gestión de servidores Unix/Linux',
    'Manejo del sistema operativo Linux',
    'Manejo de herramientas de AWS',
  ],
  gruposFrameworks: ['Java', 'C#', 'Python', 'Frontend', 'Otros'],
  proyectos: {
    'ruta-cero': {
      resumen:
        'App para salir de deudas pensada para México: calcula intereses con IVA, pago mínimo y meses sin intereses, compara estrategias como avalancha y bola de nieve, y arma un plan con fechas. Tiene modo en pareja.',
      destacado: 'Los datos viven solo en el teléfono; el motor de cálculo es una API sin estado.',
    },
    avanza: {
      resumen:
        'Portal que traduce el avance de un equipo de software en GitHub (milestones, issues y pull requests) a lenguaje claro para el cliente, que aprueba o rechaza cada entregable.',
      destacado: 'Incluye un módulo de incidencias con SLA, guardias y métricas MTTA/MTTR.',
    },
    'super-ahorro': {
      resumen:
        'App móvil que reparte tu lista del súper entre las tiendas cercanas para que pagues menos, comparando el precio por unidad con datos públicos de Profeco.',
      destacado: 'Búsqueda tolerante a errores de dedo e importador probado con casi medio millón de registros.',
    },
    responde: {
      resumen:
        'Plataforma para que despachos y empresas atiendan a tiempo las solicitudes de derechos ARCO de la ley de protección de datos personales: portal para el titular, plazos en días hábiles y turnado interno.',
      destacado: 'Multiempresa con Row-Level Security, archivos cifrados y bitácora encadenada verificable.',
    },
    'servicios-piloto': {
      resumen:
        'Piloto de una plataforma de servicios profesionales bajo demanda (ingeniería eléctrica en CDMX): la operación corre en Google Workspace con Apps Script mientras se valida el modelo.',
      destacado: 'Ya tiene un MVP digital con backend en Quarkus y app en Flutter, en espera del piloto.',
    },
  },
}
