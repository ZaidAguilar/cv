import type { Textos } from './tipos'

export const en: Textos = {
  meta: {
    titulo: 'Zaid Aguilar · Backend Engineer',
    descripcion:
      'Resume of Zaid Aguilar, backend engineer with nearly 5 years building Java microservices and APIs (Quarkus, Spring Boot) for banking, biometrics, government, retail and logistics. Salesforce certified.',
  },
  ui: {
    saltarAlContenido: 'Skip to content',
    navegacion: 'Page options',
    idioma: 'Language',
    nombresIdioma: { es: 'Español', en: 'English', pt: 'Português' },
    temaClaro: 'Switch to light theme',
    temaOscuro: 'Switch to dark theme',
    descargarPdf: 'Download PDF',
    actual: 'Present',
    tecnologias: 'Technologies',
    stack: 'Stack',
    contacto: 'Contact',
    correo: 'Email',
    estados: { beta: 'Ready for beta', mvp: 'MVP complete', piloto: 'Pilot in preparation' },
    niveles: { nativo: 'Native', B2: 'B2, daily professional use', B1: 'B1, professional customer support' },
    secciones: {
      perfil: 'Summary',
      experiencia: 'Experience',
      educacion: 'Education',
      habilidades: 'Technical skills',
      certificaciones: 'Certifications',
      idiomas: 'Languages',
      proyectos: 'Personal projects',
    },
    trailhead: 'Trailhead rank: Legend',
    notaProyectos: 'Products of my own, in development. The repositories are private; I can show a demo if you are interested.',
    destacados: 'Highlights',
    accesibilidad: {
      boton: 'Accessibility',
      tamanoTexto: 'Text size',
      tamanos: { normal: 'Normal', grande: 'Large', 'muy-grande': 'Extra large' },
      altoContraste: 'High contrast',
    },
    cierre: { titulo: "Let's talk", texto: 'Open to backend roles, including remote.' },
    pie: 'This page can also be printed or saved as a PDF.',
  },
  puesto: 'Backend Engineer',
  enfoque: 'Java · Quarkus · Spring Boot',
  credencial: 'Salesforce Certified (Administrator, Agentforce Specialist)',
  destacados: [
    { valor: 'Nearly 5 years', etiqueta: 'building Java microservices and APIs' },
    { valor: '−50%', etiqueta: 'API latency after moving to AWS Lambda' },
    { valor: '8 people', etiqueta: 'on the Scrum team I led' },
    { valor: '5 certifications', etiqueta: 'from Salesforce in 4 months' },
  ],
  ubicacion: 'Mexico City, Mexico (open to remote)',
  perfil:
    'Backend engineer with nearly 5 years building and running Java microservices and APIs for banking, biometrics, government, retail and logistics. Cut API latency 50% by migrating services to AWS Lambda, led an 8-person Scrum team, and operated production workloads on Azure for US business users. Holds 5 Salesforce certifications and works daily in English, Spanish and Portuguese.',
  experiencia: {
    ine: {
      rol: 'Full-Stack Developer',
      lugar: 'Mexico City',
      detalle: 'Contract',
      logros: [
        "Build a requirements-tracking platform that digitizes a manual legal workflow used daily by 100+ attorneys in INE's legal department.",
        'Developed the Requirements and Notifications microservices (Java/Quarkus, hexagonal architecture, PostgreSQL) and their Angular screens, including the document-review and deadline-extension request flows.',
        'Implemented unit tests and Git-based CI; services run in Docker and target JBoss servers.',
        'Work in a 6-person development team within a 50-person program, using AI-assisted development.',
      ],
    },
    salesforce: {
      rol: 'Success Engineer',
      lugar: 'Mexico City',
      detalle: null,
      logros: [
        'Support Sales Cloud customers across break-fix troubleshooting, implementation guidance and onboarding, in English, Spanish and Portuguese.',
        'CSAT 4.8/5 and 148% productivity (cases resolved vs. received).',
        'Earned 5 Salesforce certifications in my first 4 months.',
      ],
    },
    schneider: {
      rol: 'IT Support Developer II',
      lugar: 'Remote (Green Bay, WI, US)',
      detalle: null,
      logros: [
        'Supported production operations of the route and order-processing platform on Azure for US business users.',
        'Worked a queue of 180+ incoming tickets per day, helping close 80–100 daily, including production hotfixes.',
        'Monitored, debugged, recreated and scaled Kubernetes pods on Azure to match business demand.',
        'Mitigated recurring route-processing latency by scaling processing pods, and traced the root cause to null message payloads, specifying three input validations for the permanent fix.',
        'Ran database cleanups, backups and MongoDB upgrades; validated services and analyzed logs during maintenance windows.',
      ],
    },
    eviden: {
      rol: 'Java Support Engineer (L3)',
      lugar: 'Querétaro, Mexico',
      detalle: null,
      logros: [
        "Provided L3 support for The Home Depot's internal Java, .NET and Python applications on Linux and macOS.",
        'Resolved break-fix tickets for internal users in the US and India.',
      ],
    },
    'concepto-movil': {
      rol: 'Java Developer',
      lugar: 'Mexico City',
      detalle: null,
      logros: [
        'Built WhatsApp Business API template-messaging features in Java for a messaging platform that resells these services to other companies.',
      ],
    },
    'grupo-salinas': {
      rol: 'Senior Java Developer (Team Lead)',
      lugar: 'Mexico City',
      detalle: 'Biometrics division (Lebentech)',
      logros: [
        'Led an 8-person development team using Scrum.',
        'Built the biometrics API that encrypts and sends biometric data to biometric engines, maps their responses for downstream systems, and keeps a full audit trail of every biometric transaction.',
        'Migrated the encryption service and the biometrics API to AWS Lambda, cutting response time from 800 ms to 400 ms (50%).',
        'Developed with Java/Spring Boot, .NET Core and Python; designed and optimized SQL Server, PostgreSQL and Oracle databases.',
      ],
    },
    neoris: {
      rol: 'Java Developer (Junior → SD Analyst)',
      lugar: 'Mexico City',
      detalle: null,
      logros: [
        "Supported Telcel's move of its banking infrastructure from Banamex to BBVA, keeping its Java applications working end to end.",
        "Built the password-reset module for Telcel's application.",
        'Developed Java (MVC) and .NET applications; managed Informix and PostgreSQL databases in Scrum teams.',
      ],
    },
  },
  educacion: [{ titulo: 'B.S. in Computer Systems Engineering (Ingeniería en Sistemas Computacionales)', lugar: 'Mexico City' }],
  habilidades: [
    { grupo: 'Languages', items: ['Java', 'Python', 'C#', 'SQL', 'TypeScript'] },
    {
      grupo: 'Backend',
      items: ['Quarkus', 'Spring Boot (Web, Data JPA, Security)', 'ASP.NET Core', 'FastAPI', 'REST APIs', 'Microservices', 'Hexagonal architecture'],
    },
    {
      grupo: 'Data & messaging',
      items: ['PostgreSQL', 'SQL Server', 'Oracle', 'MongoDB', 'Informix', 'Snowflake', 'Kafka', 'RabbitMQ', 'Redis'],
    },
    { grupo: 'Cloud & DevOps', items: ['AWS Lambda', 'Azure', 'Kubernetes', 'Docker', 'JBoss', 'Git CI', 'Linux'] },
    { grupo: 'Frontend', items: ['Angular', 'React'] },
    { grupo: 'Quality & security', items: ['Unit testing', 'SonarQube', 'Checkmarx', 'Data encryption'] },
    { grupo: 'Salesforce', items: ['Sales Cloud', 'Agentforce', 'Platform administration', 'App Builder'] },
    { grupo: 'Ways of working', items: ['Scrum', 'AI-assisted development'] },
  ],
  proyectos: {
    'ruta-cero': {
      resumen:
        'Debt payoff app built for Mexico: it computes interest with VAT, minimum payments and interest-free installments, compares strategies such as avalanche and snowball, and builds a dated plan. It has a couples mode.',
      destacado: 'Data lives only on the phone; the calculation engine is a stateless API.',
    },
    avanza: {
      resumen:
        "Portal that turns a software team's progress on GitHub (milestones, issues and pull requests) into plain language for the client, who approves or rejects each deliverable.",
      destacado: 'Includes an incident module with SLAs, on-call rotations and MTTA/MTTR metrics.',
    },
    'super-ahorro': {
      resumen:
        'Mobile app that splits your grocery list across nearby stores so you pay less, comparing unit prices with public data from Profeco (the Mexican consumer agency).',
      destacado: 'Typo-tolerant search and an importer tested with almost half a million records.',
    },
    responde: {
      resumen:
        'Platform that helps law firms and companies answer data subject access requests (ARCO rights under Mexican data protection law) on time: a public portal, business-day deadlines and internal routing.',
      destacado: 'Multi-tenant with Row-Level Security, encrypted files and a verifiable chained audit log.',
    },
    'servicios-piloto': {
      resumen:
        'Pilot of an on-demand professional services platform (electrical engineering in Mexico City): operations run on Google Workspace with Apps Script while the model is validated.',
      destacado: 'A digital MVP with a Quarkus backend and a Flutter app is ready, waiting on the pilot.',
    },
  },
}
