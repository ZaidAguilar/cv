import type { Textos } from './tipos'

export const pt: Textos = {
  meta: {
    titulo: 'Zaid Aguilar · Backend Engineer',
    descripcion:
      'Currículo de Zaid Aguilar, Backend Engineer: APIs e microsserviços com Java, .NET e Python para bancos, cibersegurança e biometria.',
  },
  ui: {
    saltarAlContenido: 'Pular para o conteúdo',
    navegacion: 'Opções da página',
    idioma: 'Idioma',
    nombresIdioma: { es: 'Español', en: 'English', pt: 'Português' },
    temaClaro: 'Mudar para o tema claro',
    temaOscuro: 'Mudar para o tema escuro',
    descargarPdf: 'Baixar PDF',
    actual: 'Atual',
    tecnologias: 'Tecnologias',
    stack: 'Stack',
    contacto: 'Contato',
    correo: 'E-mail',
    estados: { beta: 'Pronto para beta', mvp: 'MVP concluído', piloto: 'Piloto em preparação' },
    niveles: { nativo: 'Nativo', B2: 'B2', B1: 'B1' },
    secciones: {
      perfil: 'Perfil',
      experiencia: 'Experiência',
      educacion: 'Formação',
      habilidades: 'Habilidades',
      frameworks: 'Frameworks e ferramentas',
      idiomas: 'Idiomas',
      proyectos: 'Projetos pessoais',
    },
    notaProyectos: 'Produtos próprios em desenvolvimento. Os repositórios são privados; posso mostrar uma demonstração se houver interesse.',
    pie: 'Esta página também pode ser impressa ou salva como PDF.',
  },
  puesto: 'Backend Engineer | APIs e microsserviços',
  ubicacion: 'Cidade do México, México',
  perfil:
    'Engenheiro de Sistemas Computacionais pelo Instituto Politécnico Nacional (IPN), com foco em backend: APIs e microsserviços com Java, .NET e Python. Trabalhei com bancos, cibersegurança e biometria, projetando e otimizando bancos de dados e liderando uma equipe multidisciplinar com Scrum. Nos meus projetos pessoais, construo produtos completos com Java 21, Quarkus e React.',
  experiencia: {
    eviden: {
      rol: 'Support Developer L3',
      lugar: 'Querétaro',
      modalidad: 'Meio período',
      logros: [
        'Suporte e manutenção de aplicações Java, .NET e Python.',
        'Manutenção de sistemas e aplicações em ambientes Linux e macOS.',
        'Suporte técnico a equipes da Índia e dos Estados Unidos.',
      ],
    },
    'grupo-salinas': {
      rol: 'Senior Developer',
      lugar: 'Cidade do México',
      modalidad: 'Tempo integral',
      logros: [
        'Desenvolvimento e manutenção de aplicações Java, .NET/.NET Core e Python.',
        'APIs e arquitetura de microsserviços com Spring e Spring Boot para a gestão de dados biométricos.',
        'Experiência em ambientes bancários, cibersegurança e biometria.',
        'Modelagem e otimização de bancos de dados SQL Server, PostgreSQL e Oracle.',
        'Líder técnico de uma equipe de desenvolvimento multidisciplinar com Scrum.',
      ],
    },
    neoris: {
      rol: 'Jr Developer',
      lugar: 'Cidade do México',
      modalidad: 'Tempo integral',
      logros: [
        'Desenvolvimento de aplicações Java e .NET, APIs com Spring e microsserviços.',
        'Experiência em ambiente bancário e na migração de sistemas bancários.',
        'Gestão de bancos de dados Informix.',
      ],
    },
  },
  educacion: [{ titulo: 'Engenharia de Sistemas Computacionais', lugar: 'Cidade do México' }],
  habilidades: [
    'Programação em Java',
    'Programação em Python',
    'Programação em C# (.NET Framework e .NET Core)',
    'Programação em C/C++',
    'Administração de servidores Unix/Linux',
    'Uso do sistema operacional Linux',
    'Uso de ferramentas da AWS',
  ],
  gruposFrameworks: ['Java', 'C#', 'Python', 'Frontend', 'Outros'],
  proyectos: {
    'ruta-cero': {
      resumen:
        'App para sair das dívidas pensado para o México: calcula juros com IVA, pagamento mínimo e parcelas sem juros, compara estratégias como avalanche e bola de neve e monta um plano com datas. Tem modo para casais.',
      destacado: 'Os dados ficam só no celular; o motor de cálculo é uma API sem estado.',
    },
    avanza: {
      resumen:
        'Portal que traduz o andamento de uma equipe de software no GitHub (milestones, issues e pull requests) em linguagem simples para o cliente, que aprova ou rejeita cada entrega.',
      destacado: 'Inclui um módulo de incidentes com SLA, plantões e métricas MTTA/MTTR.',
    },
    'super-ahorro': {
      resumen:
        'App de celular que divide sua lista de compras entre os mercados próximos para você pagar menos, comparando o preço por unidade com dados públicos da Profeco (órgão de defesa do consumidor do México).',
      destacado: 'Busca tolerante a erros de digitação e importador testado com quase meio milhão de registros.',
    },
    responde: {
      resumen:
        'Plataforma para que escritórios e empresas respondam no prazo às solicitações de direitos ARCO da lei mexicana de proteção de dados pessoais: portal para o titular, prazos em dias úteis e encaminhamento interno.',
      destacado: 'Multiempresa com Row-Level Security, arquivos criptografados e trilha de auditoria encadeada e verificável.',
    },
    'servicios-piloto': {
      resumen:
        'Piloto de uma plataforma de serviços profissionais sob demanda (engenharia elétrica na Cidade do México): a operação roda no Google Workspace com Apps Script enquanto o modelo é validado.',
      destacado: 'Já tem um MVP digital com backend em Quarkus e app em Flutter, aguardando o piloto.',
    },
  },
}
