import type { Textos } from './tipos'

export const es: Textos = {
  meta: {
    titulo: 'Zaid Aguilar · Ingeniero Backend',
    descripcion:
      'CV de Zaid Aguilar, ingeniero backend con casi 5 años en microservicios y APIs Java (Quarkus, Spring Boot) para banca, biometría, gobierno, retail y logística. Certificado en Salesforce.',
  },
  ui: {
    saltarAlContenido: 'Saltar al contenido',
    navegacion: 'Opciones de la página',
    idioma: 'Idioma',
    nombresIdioma: { es: 'Español', en: 'English', pt: 'Português' },
    temaClaro: 'Cambiar a tema claro',
    temaOscuro: 'Cambiar a tema oscuro',
    descargarPdf: 'Descargar PDF',
    actual: 'actual',
    tecnologias: 'Tecnologías',
    stack: 'Stack',
    contacto: 'Contacto',
    correo: 'Correo',
    estados: { beta: 'Lista para beta', mvp: 'MVP terminado', piloto: 'Piloto en preparación' },
    niveles: { nativo: 'Nativo', B2: 'B2, uso profesional diario', B1: 'B1, soporte a clientes' },
    secciones: {
      perfil: 'Resumen',
      experiencia: 'Experiencia',
      educacion: 'Educación',
      habilidades: 'Habilidades técnicas',
      certificaciones: 'Certificaciones',
      idiomas: 'Idiomas',
      proyectos: 'Proyectos personales',
    },
    trailhead: 'Rango Trailhead: Legend',
    notaProyectos: 'Productos propios en desarrollo. Los repositorios son privados; puedo mostrar una demo si te interesa.',
    destacados: 'Lo más importante',
    accesibilidad: {
      boton: 'Accesibilidad',
      tamanoTexto: 'Tamaño del texto',
      tamanos: { normal: 'Normal', grande: 'Grande', 'muy-grande': 'Muy grande' },
      altoContraste: 'Alto contraste',
    },
    cierre: { titulo: '¿Platicamos?', texto: 'Estoy disponible para oportunidades de backend, también en remoto.' },
    pie: 'Esta página también se puede imprimir o guardar como PDF.',
  },
  puesto: 'Ingeniero Backend',
  enfoque: 'Java · Quarkus · Spring Boot',
  credencial: 'Certificado en Salesforce (Administrador, Agentforce Specialist)',
  destacados: [
    { valor: 'Casi 5 años', etiqueta: 'en microservicios y APIs Java' },
    { valor: '−50%', etiqueta: 'de latencia al migrar a AWS Lambda' },
    { valor: '8 personas', etiqueta: 'en el equipo Scrum que lideré' },
    { valor: '5 certificaciones', etiqueta: 'de Salesforce en 4 meses' },
  ],
  ubicacion: 'Ciudad de México (disponible para trabajo remoto)',
  perfil:
    'Ingeniero backend con casi 5 años construyendo y operando microservicios y APIs en Java para banca, biometría, gobierno, retail y logística. Reduje 50% la latencia de una API al migrar servicios a AWS Lambda, lideré un equipo Scrum de 8 personas y operé cargas productivas en Azure para usuarios de EE.UU. Cuento con 5 certificaciones de Salesforce y trabajo a diario en español, inglés y portugués.',
  experiencia: {
    ine: {
      rol: 'Desarrollador Full-Stack',
      lugar: 'Ciudad de México',
      detalle: 'Honorarios',
      logros: [
        'Desarrollo una plataforma de seguimiento de requerimientos que digitaliza un proceso jurídico manual usado a diario por más de 100 abogados del área jurídica del INE.',
        'Construí los microservicios de Requerimientos y Notificaciones (Java/Quarkus, arquitectura hexagonal, PostgreSQL) y sus pantallas en Angular, incluidos los flujos de revisión de oficios y solicitud de prórroga.',
        'Implementé pruebas unitarias e integración continua en Git; los servicios corren en Docker y se desplegarán en servidores JBoss.',
        'Trabajo en un equipo de desarrollo de 6 personas dentro de un programa de 50, con desarrollo asistido por IA.',
      ],
    },
    salesforce: {
      rol: 'Success Engineer',
      lugar: 'Ciudad de México',
      detalle: null,
      logros: [
        'Atiendo clientes de Sales Cloud en soporte break-fix, guía de implementación y onboarding, en español, inglés y portugués.',
        'CSAT de 4.8/5 y 148% de productividad (casos resueltos contra recibidos).',
        'Obtuve 5 certificaciones de Salesforce en mis primeros 4 meses.',
      ],
    },
    schneider: {
      rol: 'IT Support Developer II',
      lugar: 'Remoto (Green Bay, WI, EE.UU.)',
      detalle: null,
      logros: [
        'Di soporte a la operación productiva de la plataforma de rutas y órdenes en Azure para usuarios de negocio en EE.UU.',
        'Atendí una cola de más de 180 tickets diarios, contribuyendo a cerrar entre 80 y 100 al día, incluidos hotfixes en producción.',
        'Monitoreé, depuré, recreé y escalé pods de Kubernetes en Azure según la demanda del negocio.',
        'Mitigué la latencia recurrente en el procesamiento de rutas escalando pods, y encontré la causa raíz en mensajes con datos nulos, especificando tres validaciones para la corrección definitiva.',
        'Ejecuté depuraciones y respaldos de bases de datos y upgrades de MongoDB; validé servicios y analicé logs en ventanas de mantenimiento.',
      ],
    },
    eviden: {
      rol: 'Java Support Engineer (L3)',
      lugar: 'Querétaro',
      detalle: null,
      logros: [
        'Di soporte L3 a aplicativos internos de The Home Depot en Java, .NET y Python sobre Linux y macOS.',
        'Resolví tickets break-fix de usuarios internos en EE.UU. e India.',
      ],
    },
    'concepto-movil': {
      rol: 'Desarrollador Java',
      lugar: 'Ciudad de México',
      detalle: null,
      logros: [
        'Desarrollé en Java el envío de plantillas de la API de WhatsApp Business para una plataforma de mensajería que ofrece estos servicios a otras empresas.',
      ],
    },
    'grupo-salinas': {
      rol: 'Desarrollador Java Senior (Líder de equipo)',
      lugar: 'Ciudad de México',
      detalle: 'Área de biometría (Lebentech)',
      logros: [
        'Lideré un equipo de desarrollo de 8 personas con Scrum.',
        'Construí la API de biometría que cifra y envía datos biométricos a los motores biométricos, traduce sus respuestas para los demás sistemas y guarda la trazabilidad de cada transacción.',
        'Migré el servicio de cifrado y la API de biometría a AWS Lambda, reduciendo el tiempo de respuesta de 800 ms a 400 ms (50%).',
        'Desarrollé con Java/Spring Boot, .NET Core y Python; diseñé y optimicé bases de datos SQL Server, PostgreSQL y Oracle.',
      ],
    },
    neoris: {
      rol: 'Desarrollador Java (Junior → SD Analyst)',
      lugar: 'Ciudad de México',
      detalle: null,
      logros: [
        'Apoyé la migración de la infraestructura bancaria de Telcel de Banamex a BBVA, asegurando la operación de sus aplicativos Java.',
        'Desarrollé el módulo de restablecimiento de contraseña del aplicativo de Telcel.',
        'Desarrollé aplicativos Java (MVC) y .NET; administré bases de datos Informix y PostgreSQL en equipos Scrum.',
      ],
    },
  },
  educacion: [{ titulo: 'Ingeniería en Sistemas Computacionales', lugar: 'Ciudad de México' }],
  habilidades: [
    { grupo: 'Lenguajes', items: ['Java', 'Python', 'C#', 'SQL', 'TypeScript'] },
    {
      grupo: 'Backend',
      items: ['Quarkus', 'Spring Boot (Web, Data JPA, Security)', 'ASP.NET Core', 'FastAPI', 'APIs REST', 'Microservicios', 'Arquitectura hexagonal'],
    },
    {
      grupo: 'Datos y mensajería',
      items: ['PostgreSQL', 'SQL Server', 'Oracle', 'MongoDB', 'Informix', 'Snowflake', 'Kafka', 'RabbitMQ', 'Redis'],
    },
    { grupo: 'Nube y DevOps', items: ['AWS Lambda', 'Azure', 'Kubernetes', 'Docker', 'JBoss', 'CI en Git', 'Linux'] },
    { grupo: 'Frontend', items: ['Angular', 'React'] },
    { grupo: 'Calidad y seguridad', items: ['Pruebas unitarias', 'SonarQube', 'Checkmarx', 'Cifrado de datos'] },
    { grupo: 'Salesforce', items: ['Sales Cloud', 'Agentforce', 'Administración de plataforma', 'App Builder'] },
    { grupo: 'Forma de trabajo', items: ['Scrum', 'Desarrollo asistido por IA'] },
  ],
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
