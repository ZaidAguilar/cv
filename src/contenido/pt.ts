import type { Textos } from './tipos'

export const pt: Textos = {
  meta: {
    titulo: 'Zaid Aguilar · Engenheiro Backend',
    descripcion:
      'Currículo de Zaid Aguilar, engenheiro backend com quase 5 anos em microsserviços e APIs Java (Quarkus, Spring Boot) para bancos, biometria, governo, varejo e logística. Certificado em Salesforce.',
  },
  ui: {
    saltarAlContenido: 'Pular para o conteúdo',
    navegacion: 'Opções da página',
    idioma: 'Idioma',
    nombresIdioma: { es: 'Español', en: 'English', pt: 'Português' },
    temaClaro: 'Mudar para o tema claro',
    temaOscuro: 'Mudar para o tema escuro',
    descargarPdf: 'Baixar PDF',
    actual: 'atual',
    tecnologias: 'Tecnologias',
    stack: 'Stack',
    contacto: 'Contato',
    correo: 'E-mail',
    estados: { beta: 'Pronto para beta', mvp: 'MVP concluído', piloto: 'Piloto em preparação' },
    niveles: { nativo: 'Nativo', B2: 'B2, uso profissional diário', B1: 'B1, suporte profissional a clientes' },
    secciones: {
      perfil: 'Resumo',
      experiencia: 'Experiência',
      educacion: 'Formação',
      habilidades: 'Habilidades técnicas',
      certificaciones: 'Certificações',
      idiomas: 'Idiomas',
      proyectos: 'Projetos pessoais',
    },
    trailhead: 'Ranking no Trailhead: Legend',
    notaProyectos: 'Produtos próprios em desenvolvimento. Os repositórios são privados; posso mostrar uma demonstração se houver interesse.',
    destacados: 'Destaques',
    accesibilidad: {
      boton: 'Acessibilidade',
      tamanoTexto: 'Tamanho do texto',
      tamanos: { normal: 'Normal', grande: 'Grande', 'muy-grande': 'Muito grande' },
      altoContraste: 'Alto contraste',
    },
    cierre: { titulo: 'Vamos conversar?', texto: 'Disponível para oportunidades em backend, inclusive remotas.' },
    pie: 'Esta página também pode ser impressa ou salva como PDF.',
  },
  puesto: 'Engenheiro Backend',
  enfoque: 'Java · Quarkus · Spring Boot',
  credencial: 'Certificado em Salesforce (Administrador, Agentforce Specialist)',
  destacados: [
    { valor: 'Quase 5 anos', etiqueta: 'em microsserviços e APIs Java' },
    { valor: '−50%', etiqueta: 'de latência ao migrar para AWS Lambda' },
    { valor: '8 pessoas', etiqueta: 'na equipe Scrum que liderei' },
    { valor: '5 certificações', etiqueta: 'Salesforce em 4 meses' },
  ],
  ubicacion: 'Cidade do México (disponível para trabalho remoto)',
  perfil:
    'Engenheiro backend com quase 5 anos construindo e operando microsserviços e APIs em Java para bancos, biometria, governo, varejo e logística. Reduzi em 50% a latência de uma API ao migrar serviços para AWS Lambda, liderei uma equipe Scrum de 8 pessoas e operei cargas de produção no Azure para usuários dos EUA. Tenho 5 certificações Salesforce e trabalho diariamente em espanhol, inglês e português.',
  experiencia: {
    ine: {
      rol: 'Desenvolvedor Full-Stack',
      lugar: 'Cidade do México',
      detalle: 'Prestação de serviços',
      logros: [
        'Desenvolvo uma plataforma de acompanhamento de requerimentos que digitaliza um processo jurídico manual usado diariamente por mais de 100 advogados da área jurídica do INE.',
        'Construí os microsserviços de Requerimentos e Notificações (Java/Quarkus, arquitetura hexagonal, PostgreSQL) e suas telas em Angular, incluindo os fluxos de revisão de ofícios e de pedido de prorrogação.',
        'Implementei testes unitários e integração contínua no Git; os serviços rodam em Docker e serão implantados em servidores JBoss.',
        'Trabalho em uma equipe de desenvolvimento de 6 pessoas dentro de um programa de 50, com desenvolvimento assistido por IA.',
      ],
    },
    salesforce: {
      rol: 'Success Engineer',
      lugar: 'Cidade do México',
      detalle: null,
      logros: [
        'Atendo clientes do Sales Cloud em suporte break-fix, orientação de implementação e onboarding, em espanhol, inglês e português.',
        'CSAT de 4,8/5 e 148% de produtividade (casos resolvidos frente aos recebidos).',
        'Conquistei 5 certificações Salesforce nos meus primeiros 4 meses.',
      ],
    },
    schneider: {
      rol: 'IT Support Developer II',
      lugar: 'Remoto (Green Bay, WI, EUA)',
      detalle: null,
      logros: [
        'Dei suporte à operação em produção da plataforma de rotas e pedidos no Azure para usuários de negócio nos EUA.',
        'Atendi uma fila de mais de 180 chamados por dia, ajudando a fechar de 80 a 100 diariamente, incluindo hotfixes em produção.',
        'Monitorei, depurei, recriei e escalei pods do Kubernetes no Azure conforme a demanda do negócio.',
        'Mitiguei a latência recorrente no processamento de rotas escalando pods e encontrei a causa raiz em mensagens com dados nulos, especificando três validações para a correção definitiva.',
        'Executei limpezas e backups de bancos de dados e upgrades do MongoDB; validei serviços e analisei logs em janelas de manutenção.',
      ],
    },
    eviden: {
      rol: 'Java Support Engineer (L3)',
      lugar: 'Querétaro, México',
      detalle: null,
      logros: [
        'Dei suporte L3 a aplicações internas da The Home Depot em Java, .NET e Python sobre Linux e macOS.',
        'Resolvi chamados break-fix de usuários internos nos EUA e na Índia.',
      ],
    },
    'concepto-movil': {
      rol: 'Desenvolvedor Java',
      lugar: 'Cidade do México',
      detalle: null,
      logros: [
        'Desenvolvi em Java o envio de templates da API do WhatsApp Business para uma plataforma de mensagens que oferece esses serviços a outras empresas.',
      ],
    },
    'grupo-salinas': {
      rol: 'Desenvolvedor Java Sênior (Líder de equipe)',
      lugar: 'Cidade do México',
      detalle: 'Área de biometria (Lebentech)',
      logros: [
        'Liderei uma equipe de desenvolvimento de 8 pessoas com Scrum.',
        'Construí a API de biometria que criptografa e envia dados biométricos aos motores biométricos, traduz suas respostas para os demais sistemas e guarda a rastreabilidade de cada transação.',
        'Migrei o serviço de criptografia e a API de biometria para AWS Lambda, reduzindo o tempo de resposta de 800 ms para 400 ms (50%).',
        'Desenvolvi com Java/Spring Boot, .NET Core e Python; projetei e otimizei bancos de dados SQL Server, PostgreSQL e Oracle.',
      ],
    },
    neoris: {
      rol: 'Desenvolvedor Java (Júnior → SD Analyst)',
      lugar: 'Cidade do México',
      detalle: null,
      logros: [
        'Apoiei a migração da infraestrutura bancária da Telcel do Banamex para o BBVA, garantindo o funcionamento das suas aplicações Java.',
        'Desenvolvi o módulo de redefinição de senha da aplicação da Telcel.',
        'Desenvolvi aplicações Java (MVC) e .NET; administrei bancos de dados Informix e PostgreSQL em equipes Scrum.',
      ],
    },
  },
  educacion: [{ titulo: 'Engenharia de Sistemas Computacionais', lugar: 'Cidade do México' }],
  habilidades: [
    { grupo: 'Linguagens', items: ['Java', 'Python', 'C#', 'SQL', 'TypeScript'] },
    {
      grupo: 'Backend',
      items: ['Quarkus', 'Spring Boot (Web, Data JPA, Security)', 'ASP.NET Core', 'FastAPI', 'APIs REST', 'Microsserviços', 'Arquitetura hexagonal'],
    },
    {
      grupo: 'Dados e mensageria',
      items: ['PostgreSQL', 'SQL Server', 'Oracle', 'MongoDB', 'Informix', 'Snowflake', 'Kafka', 'RabbitMQ', 'Redis'],
    },
    { grupo: 'Nuvem e DevOps', items: ['AWS Lambda', 'Azure', 'Kubernetes', 'Docker', 'JBoss', 'CI no Git', 'Linux'] },
    { grupo: 'Frontend', items: ['Angular', 'React'] },
    { grupo: 'Qualidade e segurança', items: ['Testes unitários', 'SonarQube', 'Checkmarx', 'Criptografia de dados'] },
    { grupo: 'Salesforce', items: ['Sales Cloud', 'Agentforce', 'Administração da plataforma', 'App Builder'] },
    { grupo: 'Forma de trabalho', items: ['Scrum', 'Desenvolvimento assistido por IA'] },
  ],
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
