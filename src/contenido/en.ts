import type { Textos } from './tipos'

export const en: Textos = {
  meta: {
    titulo: 'Zaid Aguilar · Backend Engineer',
    descripcion:
      'Resume of Zaid Aguilar, Backend Engineer: APIs and microservices with Java, .NET and Python for banking, cybersecurity and biometrics.',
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
    niveles: { nativo: 'Native', B2: 'B2', B1: 'B1' },
    secciones: {
      perfil: 'Profile',
      experiencia: 'Experience',
      educacion: 'Education',
      habilidades: 'Skills',
      frameworks: 'Frameworks and tools',
      idiomas: 'Languages',
      proyectos: 'Personal projects',
    },
    notaProyectos: 'Products of my own, in development. The repositories are private; I can show a demo if you are interested.',
    pie: 'This page can also be printed or saved as a PDF.',
  },
  puesto: 'Backend Engineer | APIs & Microservices',
  ubicacion: 'Mexico City, Mexico',
  perfil:
    'Computer Science Engineer from the National Polytechnic Institute (IPN), focused on backend: APIs and microservices with Java, .NET and Python. I have worked in banking, cybersecurity and biometrics, designing and optimizing databases and leading a multidisciplinary team with Scrum. In my personal projects I build complete products with Java 21, Quarkus and React.',
  experiencia: {
    eviden: {
      rol: 'Support Developer L3',
      lugar: 'Querétaro',
      modalidad: 'Part-time',
      logros: [
        'Support and maintenance of Java, .NET and Python applications.',
        'Maintenance of systems and applications on Linux and macOS environments.',
        'Technical support for teams in India and the USA.',
      ],
    },
    'grupo-salinas': {
      rol: 'Senior Developer',
      lugar: 'Mexico City',
      modalidad: 'Full-time',
      logros: [
        'Development and maintenance of Java, .NET/.NET Core and Python applications.',
        'APIs and microservices architecture with Spring and Spring Boot for biometric data management.',
        'Experience with banking systems, cybersecurity and biometric data.',
        'Design and optimization of SQL Server, PostgreSQL and Oracle databases.',
        'Tech lead of a multidisciplinary development team using Scrum.',
      ],
    },
    neoris: {
      rol: 'Jr Developer',
      lugar: 'Mexico City',
      modalidad: 'Full-time',
      logros: [
        'Development of Java and .NET applications, APIs with Spring and microservices.',
        'Experience with banking systems and banking system migrations.',
        'Informix database management.',
      ],
    },
  },
  educacion: [{ titulo: 'Computer Science Engineering', lugar: 'Mexico City' }],
  habilidades: [
    'Java development',
    'Python development',
    'C# development (.NET Framework and .NET Core)',
    'C/C++ development',
    'Unix/Linux server management',
    'Linux OS',
    'AWS Toolkit',
  ],
  gruposFrameworks: ['Java', 'C#', 'Python', 'Frontend', 'Others'],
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
