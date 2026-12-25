export type Language = "pt" | "en";

/** Os três andares do sistema. A mesma divisão aparece na abertura e nos projetos. */
export type Andares = { tela: string; api: string; banco: string };

export type Imagem = { src: string; largura: number; altura: number; alt: string };

export type Projeto = {
  slug: string;
  nome: string;
  resumo: string;
  andares: Andares;
  contexto: string;
  feitos: string[];
  desafio: { titulo: string; texto: string };
  tecnologias: string[];
  imagens: Imagem[];
  site?: string;
  codigo?: string;
  /** Aviso curto sobre acesso, imagens ou publicação. */
  nota?: string;
};

export const PERFIL = {
  nome: "Vinicius Serafim",
  email: "vinicius.mserafims@gmail.com",
  linkedin: "https://www.linkedin.com/in/vinicius-serafim25/",
  github: "https://github.com/ViniciusSerafim25",
  curriculo: "/curriculo-vinicius-serafim.pdf",
} as const;

const TELA_AGENDA = { largura: 1440, altura: 900 };

const pt = {
  nav: {
    projetos: "Projetos",
    trajetoria: "Trajetória",
    contato: "Contato",
    curriculo: "Currículo",
    pular: "Pular para o conteúdo",
    idioma: "Idioma",
  },
  abertura: {
    titulo: "Vinicius Serafim, desenvolvedor full stack",
    disponivel: "Aberto a novas oportunidades e projetos",
    ola: "Olá, eu sou",
    cargo: "Full Stack Developer",
    chamada: "Construindo aplicações web completas, APIs sólidas e interfaces modernas.",
    descricao:
      "Desenvolvedor Full Stack com experiência prática no ecossistema .NET (C#, ASP.NET Core, Dapper, SQL Server) e front-end moderno com React, Next.js, TypeScript e Tailwind CSS.",
    verProjetos: "Ver Projetos",
    falar: "Entrar em Contato",
    stack: "Stack principal",
    baixar: "Baixar currículo",
    convite: "Simulação de um agendamento: escolha um horário e siga o pedido. Depois, desligue o banco.",
  },
  sistema: {
    rotulo: "Simulação de um sistema de agendamento em três níveis: tela, API e banco de dados",
    tela: "Tela",
    api: "API",
    banco: "Banco",
    escolha: "Escolha um horário",
    enviando: "Enviando…",
    confirmado: (h: string) => `${h} confirmado. Peça o mesmo horário de novo.`,
    ocupado: (h: string) => `${h} já está reservado. O segundo pedido foi recusado.`,
    guardado: (h: string) => `O banco está fora do ar. O pedido das ${h} ficou na fila.`,
    entregue: (h: string) => `O banco voltou e ${h} foi confirmado.`,
    gravando: "Consultando o banco",
    passos: ["Dados validados", "Usuário identificado", "Resposta enviada"],
    tentativa: (n: number) => `Banco não responde: tentativa ${n} de 3`,
    reservado: "reservado",
    chave: "Banco de dados",
    ligado: "Ligado",
    desligado: "Desligado",
    aviso: "Banco fora do ar",
    religar: "Religar",
  },
  projetos: {
    titulo: "Projetos",
    abrir: "Ver detalhes",
    site: "Abrir o site",
    codigo: "Código no GitHub",
    voltar: "Todos os projetos",
    contexto: "O que é",
    feitos: "O que eu fiz",
    desafio: "A parte difícil",
    tecnologias: "Tecnologias",
    proximo: "Próximo projeto",
  },
  lista: [
    {
      slug: "agendaflow",
      nome: "AgendaFlow",
      resumo: "Agendamento online para barbearias, clínicas e salões. O cliente marca pela página da empresa, e o sistema impede dois agendamentos no mesmo horário.",
      andares: {
        tela: "Next.js e TypeScript: agenda por dia, semana e mês, e uma página pública por empresa",
        api: "ASP.NET Core em camadas, com login JWT e regras de horário",
        banco: "SQL Server com Entity Framework Core e dados separados por empresa",
      },
      contexto:
        "Sistema para empresas que atendem com hora marcada. Cada uma cuida de serviços, profissionais e clientes em um painel e tem uma página pública, em que o cliente agenda sem criar conta.",
      feitos: [
        "Agenda com bloqueios, horários livres e verificação de conflito.",
        "Página pública de agendamento, com link para o cliente acompanhar e cancelar.",
        "Convite de equipe, recuperação de senha e permissões para dono e recepção.",
        "Testes de integração com um SQL Server real em container.",
      ],
      desafio: {
        titulo: "Dois pedidos para o mesmo horário, ao mesmo tempo",
        texto:
          "Entre conferir se o horário está livre e gravar, outro pedido pode entrar. Por isso a transação trava a agenda do profissional: o segundo pedido espera, encontra o horário ocupado e é recusado. Um teste envia dez pedidos simultâneos e exige que só um seja aceito.",
      },
      tecnologias: ["C#", ".NET 10", "ASP.NET Core", "EF Core", "SQL Server", "Next.js", "TypeScript", "Tailwind CSS", "xUnit", "Playwright", "Docker", "GitHub Actions"],
      imagens: [
        { src: "/projetos/agendaflow-agenda.webp", ...TELA_AGENDA, alt: "Agenda da semana no AgendaFlow, com dados de exemplo" },
        { src: "/projetos/agendaflow-painel.webp", ...TELA_AGENDA, alt: "Painel inicial do AgendaFlow, com dados de exemplo" },
        { src: "/projetos/agendaflow-publica.webp", ...TELA_AGENDA, alt: "Página pública em que o cliente escolhe o serviço, com dados de exemplo" },
      ],
      codigo: "https://github.com/ViniciusSerafim25/AgendaFlow",
      nota: "Projeto de portfólio, sem versão no ar. Roda localmente com Docker Compose.",
    },
    {
      slug: "impacto",
      nome: "Impacto",
      resumo: "Plataforma de uma comunidade fechada, só para convidados, com chat em tempo real, calculadoras e planilha pessoal.",
      andares: {
        tela: "Next.js e Tailwind CSS: chat, calculadoras, planilha e painel do administrador",
        api: "ASP.NET Core, com SignalR para o chat em tempo real",
        banco: "PostgreSQL com Entity Framework Core",
      },
      contexto:
        "Reúne o chat dos membros, o material de estudo e as ferramentas para cada pessoa registrar e acompanhar os próprios resultados. A entrada é só por convite.",
      feitos: [
        "Chat com canais, mensagens privadas, menções, reações, imagens e busca.",
        "Calculadoras e planilha com resultado por dia, meta do mês, relatórios e importação de CSV.",
        "Painel com convites, permissões, registro de ações e histórico de acessos.",
        "Publicação em servidor Linux com Docker e backup diário.",
      ],
      desafio: {
        titulo: "Uma sessão por membro",
        texto:
          "Quando um membro entra em outro aparelho, a API invalida a sessão anterior. Um aviso pelo SignalR leva a tela que ficou aberta de volta ao login e explica o motivo, sem esperar um clique. Só administradores podem manter mais de uma sessão.",
      },
      tecnologias: ["C#", ".NET 10", "ASP.NET Core", "SignalR", "EF Core", "PostgreSQL", "Next.js", "TypeScript", "Tailwind CSS", "xUnit", "Docker", "Linux"],
      imagens: [{ src: "/projetos/impacto-acessos.webp", largura: 1440, altura: 900, alt: "Histórico de acessos no painel da Impacto, com dados de teste" }],
      nota: "Acesso só para convidados. A imagem usa dados de teste.",
    },
    {
      slug: "petshop",
      nome: "PetShop Manager",
      resumo: "Site e painel de gestão da AcquaPet, um petshop. O cliente pede o atendimento pelo site, e a equipe confirma o horário e avisa pelo WhatsApp.",
      andares: {
        tela: "Blazor e Tailwind CSS: site público, agenda e painel da equipe",
        api: "Regras de expediente, cancelamento, faltas e avisos em .NET, na mesma aplicação Blazor",
        banco: "PostgreSQL em produção e SQLite no desenvolvimento",
      },
      contexto:
        "O site apresenta a loja e recebe os pedidos de atendimento. O painel reúne solicitações, agenda, clientes, animais, serviços e financeiro.",
      feitos: [
        "Formulário que recusa feriados, dias fechados e pedidos perto do fim do expediente.",
        "Link próprio para o cliente acompanhar e cancelar o atendimento.",
        "Lista de avisos pendentes, com a mensagem do WhatsApp já escrita.",
        "Deploy automático com GitHub Actions a cada push na branch principal.",
      ],
      desafio: {
        titulo: "Avisar os clientes sem pagar pela API do WhatsApp",
        texto:
          "O envio automático exige a API paga do WhatsApp. Para evitar esse custo, o painel lista quem precisa de confirmação, lembrete ou aviso de cancelamento e abre a conversa com o texto pronto para a equipe enviar. Se o horário muda, a confirmação volta para a lista.",
      },
      tecnologias: ["C#", ".NET 11", "Blazor", "EF Core", "PostgreSQL", "SQLite", "Tailwind CSS", "xUnit", "Docker", "Caddy", "GitHub Actions"],
      imagens: [{ src: "/projetos/petshop-site.webp", ...TELA_AGENDA, alt: "Página inicial do site da AcquaPet" }],
      site: "https://petshopdel.com",
    },
    {
      slug: "detran-pe",
      nome: "DETRAN-PE",
      resumo: "Dois anos de estágio em desenvolvimento full stack, incluindo sistemas de agendamento e o portal de serviços ao cidadão.",
      andares: {
        tela: "React, Next.js e Razor Pages, com componentes no Storybook",
        api: "APIs REST em C# e ASP.NET Core, em arquitetura de camadas",
        banco: "SQL Server com Dapper e stored procedures",
      },
      contexto:
        "Estágio no Departamento Estadual de Trânsito de Pernambuco, em equipe com Scrumban. Nos sistemas de agendamento, trabalhei com disponibilidade, pontos de atendimento, serviços e requerimentos presenciais.",
      feitos: [
        "Telas do portal de serviços ao cidadão, junto com a equipe de UI/UX.",
        "APIs e regras de agendamento, e o sistema interno que gera vagas a partir de modelos.",
        "Relatórios e consultas operacionais com filtros no SQL Server.",
        "Componentes reutilizáveis com Storybook e pacotes internos com Verdaccio.",
        "Correção de erros e manutenção, inclusive em portais com Joomla, jQuery e Razor Pages.",
      ],
      desafio: {
        titulo: "Migrar funcionalidades de sistemas legados",
        texto:
          "Parte do trabalho foi analisar sistemas antigos e levar funcionalidades para tecnologias mais novas. Era preciso entender as regras que já existiam antes de reescrever, enquanto a manutenção dos sistemas continuava.",
      },
      tecnologias: ["C#", ".NET 8", "ASP.NET Core", "Dapper", "SQL Server", "React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Swagger", "Storybook", "Verdaccio", "Razor Pages", "Joomla", "jQuery"],
      imagens: [],
      nota: "Não mostro telas nem código porque são sistemas do órgão. Posso enviar uma declaração assinada pela chefia, com o período e as atividades.",
    },
  ] as Projeto[],
  sobre: {
    titulo: "Sobre",
    texto: [
      "Sou desenvolvedor Full Stack, com experiência prática no desenvolvimento e manutenção de sistemas web. Durante dois anos no DETRAN-\u2060PE, trabalhei com aplicações que envolvem interfaces, APIs e banco de dados, participando da evolução de sistemas utilizados no atendimento ao cidadão.",
      "Além da experiência profissional, desenvolvo projetos próprios e para clientes, acompanhando diferentes etapas do desenvolvimento, desde a implementação até a publicação e manutenção das aplicações.",
      "Gosto de construir soluções pensando não apenas nas funcionalidades, mas também na confiabilidade do sistema: integridade dos dados, controle de sessões, operações simultâneas e estratégias de backup. Afinal, um sistema precisa funcionar bem não só no cenário ideal, mas também no uso real.",
    ],
  },
  trajetoria: {
    titulo: "Trajetória",
    itens: [
      { quando: "11/2024 a 11/2026", onde: "DETRAN-PE", o: "Estagiário de desenvolvimento de software", texto: "Telas, APIs e banco de dados, incluindo sistemas de agendamento e o portal de serviços ao cidadão." },
      { quando: "2023 a 2026", onde: "Estácio", o: "Análise e Desenvolvimento de Sistemas", texto: "Curso concluído." },
    ],
    competencias: "Competências",
    grupos: [
      { nome: "Front-end", itens: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Blazor, Razor Pages, Storybook, micro frontends" },
      { nome: "Back-end", itens: "C#, .NET, ASP.NET Core, APIs REST, Swagger, SignalR, autenticação com JWT e cookies, Node.js" },
      { nome: "Banco de dados", itens: "SQL Server, PostgreSQL, Entity Framework Core, Dapper, stored procedures" },
      { nome: "Infra e testes", itens: "Docker, GitHub Actions, Linux, Caddy, Git, xUnit, Playwright" },
    ],
  },
  contato: {
    titulo: "Contato",
    texto: "Estou disponível para vagas de desenvolvedor full stack e projetos freelance.",
    copiar: "Copiar e-mail",
    copiado: "E-mail copiado",
    escrever: "Escrever e-mail",
  },
  naoAchou: "Página não encontrada.",
};

export type Conteudo = typeof pt;

const en: Conteudo = {
  nav: {
    projetos: "Projects",
    trajetoria: "Background",
    contato: "Contact",
    curriculo: "Résumé",
    pular: "Skip to content",
    idioma: "Language",
  },
  abertura: {
    titulo: "Vinicius Serafim, full stack developer",
    disponivel: "Open to new opportunities and projects",
    ola: "Hi, I'm",
    cargo: "Full Stack Developer",
    chamada: "Building end-to-end web applications, reliable APIs, and modern interfaces.",
    descricao:
      "Full Stack Developer with hands-on experience in the .NET ecosystem (C#, ASP.NET Core, Dapper, SQL Server) and modern front-end development using React, Next.js, TypeScript, and Tailwind CSS.",
    verProjetos: "View Projects",
    falar: "Get in Touch",
    stack: "Core stack",
    baixar: "Résumé (Portuguese)",
    convite: "Booking simulation: pick a time and follow the request. Then switch the database off.",
  },
  sistema: {
    rotulo: "Simulation of a booking system on three levels: screen, API and database",
    tela: "Screen",
    api: "API",
    banco: "Database",
    escolha: "Pick a time",
    enviando: "Sending…",
    confirmado: (h) => `${h} confirmed. Try the same time again.`,
    ocupado: (h) => `${h} is already booked. The second request was rejected.`,
    guardado: (h) => `The database is down. The ${h} request is in the queue.`,
    entregue: (h) => `The database is back and ${h} is confirmed.`,
    gravando: "Checking the database",
    passos: ["Data validated", "User identified", "Response sent"],
    tentativa: (n) => `Database not responding: attempt ${n} of 3`,
    reservado: "booked",
    chave: "Database",
    ligado: "On",
    desligado: "Off",
    aviso: "Database is down",
    religar: "Turn back on",
  },
  projetos: {
    titulo: "Projects",
    abrir: "See details",
    site: "Open the site",
    codigo: "Code on GitHub",
    voltar: "All projects",
    contexto: "What it is",
    feitos: "What I did",
    desafio: "The hard part",
    tecnologias: "Technologies",
    proximo: "Next project",
  },
  lista: [
    {
      ...pt.lista[0],
      resumo: "Online booking for barbershops, clinics and salons. Customers book on the business's page, and the system prevents two bookings for the same slot.",
      andares: {
        tela: "Next.js and TypeScript: day, week and month calendar, plus a public page for each business",
        api: "Layered ASP.NET Core with JWT sign-in and scheduling rules",
        banco: "SQL Server with Entity Framework Core and data separated by business",
      },
      contexto:
        "A system for businesses that work by appointment. Each one manages services, staff and customers in a dashboard and has a public page where customers book without creating an account.",
      feitos: [
        "Calendar with blocked times, open slots and conflict checks.",
        "Public booking page, with a link for customers to follow and cancel their appointment.",
        "Team invitations, password recovery, and owner and front desk permissions.",
        "Integration tests against a real SQL Server in a container.",
      ],
      desafio: {
        titulo: "Two requests for the same slot at the same time",
        texto:
          "Between checking that a slot is free and saving the booking, another request can get in. So the transaction locks the professional's calendar: the second request waits, finds the slot taken and is rejected. One test sends ten simultaneous requests and requires that only one is accepted.",
      },
      imagens: [
        { ...pt.lista[0].imagens[0], alt: "AgendaFlow week calendar, with sample data" },
        { ...pt.lista[0].imagens[1], alt: "AgendaFlow dashboard, with sample data" },
        { ...pt.lista[0].imagens[2], alt: "Public page where the customer picks a service, with sample data" },
      ],
      nota: "Portfolio project, not deployed. It runs locally with Docker Compose.",
    },
    {
      ...pt.lista[1],
      resumo: "Platform for a private, invite-only community, with real-time chat, calculators and a personal tracking sheet.",
      andares: {
        tela: "Next.js and Tailwind CSS: chat, calculators, tracking sheet and admin panel",
        api: "ASP.NET Core, with SignalR for real-time chat",
        banco: "PostgreSQL with Entity Framework Core",
      },
      contexto:
        "It brings together the members' chat, study material and tools for each person to record and track their own results. People can only join by invitation.",
      feitos: [
        "Chat with channels, private messages, mentions, reactions, images and search.",
        "Calculators and a tracking sheet with daily results, a monthly goal, reports and CSV import.",
        "Admin panel with invitations, permissions, an action log and sign-in history.",
        "Deployment to a Linux server with Docker and daily backups.",
      ],
      desafio: {
        titulo: "One session per member",
        texto:
          "When a member signs in on another device, the API invalidates the previous session. A SignalR message sends the screen that was left open back to the login page and explains why, without waiting for a click. Only administrators can keep more than one session.",
      },
      imagens: [{ ...pt.lista[1].imagens[0], alt: "Sign-in history in the Impacto admin panel, with test data" }],
      nota: "Invited members only. The image uses test data.",
    },
    {
      ...pt.lista[2],
      resumo: "Website and management dashboard for AcquaPet, a pet shop. Customers request an appointment on the site, and the staff confirms the time and notifies them on WhatsApp.",
      andares: {
        tela: "Blazor and Tailwind CSS: public site, calendar and staff dashboard",
        api: "Opening hours, cancellation, no-show and notice rules in .NET, in the same Blazor application",
        banco: "PostgreSQL in production and SQLite in development",
      },
      contexto:
        "The website presents the shop and takes appointment requests. The dashboard covers requests, calendar, customers, pets, services and finances.",
      feitos: [
        "Form that rejects holidays, closed days and requests close to closing time.",
        "Private link for customers to follow and cancel their appointment.",
        "List of pending notices, with the WhatsApp message already written.",
        "Automatic deployment with GitHub Actions on every push to the main branch.",
      ],
      desafio: {
        titulo: "Notifying customers without paying for the WhatsApp API",
        texto:
          "Automatic sending requires WhatsApp's paid API. To avoid that cost, the dashboard lists who needs a confirmation, reminder or cancellation notice and opens the chat with the text ready for the staff to send. If the time changes, the confirmation goes back on the list.",
      },
      imagens: [{ ...pt.lista[2].imagens[0], alt: "AcquaPet website home page" }],
    },
    {
      ...pt.lista[3],
      resumo: "Two-year full stack development internship, including booking systems and the citizen services portal.",
      andares: {
        tela: "React, Next.js and Razor Pages, with components in Storybook",
        api: "REST APIs in C# and ASP.NET Core, in a layered architecture",
        banco: "SQL Server with Dapper and stored procedures",
      },
      contexto:
        "Internship at the traffic department of the state of Pernambuco, Brazil, in a Scrumban team. On the booking systems, I worked with availability, service locations, services and in-person applications.",
      feitos: [
        "Screens for the citizen services portal, alongside the UI/UX team.",
        "Booking APIs and rules, and the internal system that generates slots from templates.",
        "Operational reports and filtered queries on SQL Server.",
        "Reusable components with Storybook and internal packages with Verdaccio.",
        "Bug fixes and maintenance, including portals built with Joomla, jQuery and Razor Pages.",
      ],
      desafio: {
        titulo: "Migrating features from legacy systems",
        texto:
          "Part of the work was analyzing older systems and moving features to newer technologies. I had to understand the existing rules before rewriting them, while maintenance of those systems went on.",
      },
      nota: "I don't show screens or code because the systems belong to the department. I can send a statement signed by my manager, with the period and activities.",
    },
  ],
  sobre: {
    titulo: "About",
    texto: [
      "I'm a Full Stack developer with hands-on experience building and maintaining web systems. For two years at DETRAN-\u2060PE, I worked on applications spanning interfaces, APIs and databases, helping to evolve systems used in citizen services.",
      "Beyond that professional experience, I build my own projects and projects for clients, following different stages of development, from implementation to deployment and maintenance.",
      "I like to build solutions with more than features in mind. I also think about reliability: data integrity, session control, concurrent operations and backup strategies. After all, a system has to work well in real use, not only in the ideal scenario.",
    ],
  },
  trajetoria: {
    titulo: "Background",
    itens: [
      { quando: "11/2024 to 11/2026", onde: "DETRAN-PE", o: "Software development intern", texto: "Interfaces, APIs and databases, including booking systems and the citizen services portal." },
      { quando: "2023 to 2026", onde: "Estácio", o: "Systems Analysis and Development", texto: "Degree completed." },
    ],
    competencias: "Skills",
    grupos: [
      { nome: "Front end", itens: pt.trajetoria.grupos[0].itens },
      { nome: "Back end", itens: "C#, .NET, ASP.NET Core, REST APIs, Swagger, SignalR, JWT and cookie authentication, Node.js" },
      { nome: "Databases", itens: pt.trajetoria.grupos[2].itens },
      { nome: "Infra and testing", itens: pt.trajetoria.grupos[3].itens },
    ],
  },
  contato: {
    titulo: "Contact",
    texto: "I'm available for full stack developer roles and freelance projects.",
    copiar: "Copy email",
    copiado: "Email copied",
    escrever: "Write an email",
  },
  naoAchou: "Page not found.",
};

export const conteudo: Record<Language, Conteudo> = { pt, en };
