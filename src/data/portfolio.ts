export type Language = "pt" | "en";

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  accent: "purple" | "blue" | "indigo" | "slate" | "learning";
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  confidentialityNote: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  featured?: boolean;
  isConfidential?: boolean;
  description: string;
  architectureHighlights: string[];
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  statusLabel: string;
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    skills: string;
    experience: string;
    projects: string;
    contact: string;
  };
  hero: {
    availability: string;
    greeting: string;
    name: string;
    role: string;
    headline: string;
    description: string;
    ctaProjects: string;
    ctaContact: string;
    stackLabel: string;
    scrollHint: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    cards: {
      title: string;
      description: string;
    }[];
  };
  skills: {
    eyebrow: string;
    title: string;
    description: string;
    groups: SkillGroup[];
  };
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    items: ExperienceItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    featuredBadge: string;
    githubLabel: string;
    demoLabel: string;
    confidentialLabel: string;
    items: ProjectItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    emailCardTitle: string;
    emailActionCopy: string;
    emailActionCopied: string;
    emailActionSend: string;
    linkedinTitle: string;
    linkedinSubtitle: string;
    githubTitle: string;
    githubSubtitle: string;
    directCta: string;
  };
  footer: {
    builtWith: string;
    rights: string;
    backToTop: string;
  };
}

/**
 * Edite aqui seus links pessoais e contatos antes de publicar na Vercel.
 */
export const PROFILE_LINKS = {
  name: "Vinicius Serafim",
  handle: "vinicius.dev",
  email: "vinicius.mserafims@gmail.com",
  linkedin: "https://www.linkedin.com/in/vinicius-serafim25/",
  github: "https://github.com/ViniciusSerafim25",
  location: "Pernambuco, Brasil",
} as const;

export const portfolioContent: Record<Language, PortfolioContent> = {
  pt: {
    meta: {
      title: "Vinicius Serafim | Full Stack Developer",
      description:
        "Portfólio profissional de Vinicius Serafim — Desenvolvedor Full Stack especializado em C#, .NET, ASP.NET Core, React, Next.js, TypeScript e SQL Server.",
    },
    nav: {
      about: "Sobre",
      skills: "Habilidades",
      experience: "Experiência",
      projects: "Projetos",
      contact: "Contato",
    },
    hero: {
      availability: "Aberto a novas oportunidades e projetos",
      greeting: "Olá, eu sou",
      name: "Vinicius Serafim",
      role: "Full Stack Developer",
      headline: "Construindo aplicações web completas, APIs sólidas e interfaces modernas.",
      description:
        "Desenvolvedor Full Stack com experiência prática no ecossistema .NET (C#, ASP.NET Core, Dapper, SQL Server) e front-end moderno com React, Next.js, TypeScript e Tailwind CSS.",
      ctaProjects: "Ver Projetos",
      ctaContact: "Entrar em Contato",
      stackLabel: "Stack principal",
      scrollHint: "Role para explorar",
    },
    about: {
      eyebrow: "Sobre mim",
      title: "Código limpo, arquitetura bem estruturada e foco em produto.",
      paragraphs: [
        "Sou desenvolvedor Full Stack com atuação na construção e evolução de sistemas web completos — desde a modelagem de banco de dados e APIs REST até interfaces responsivas e acessíveis para o usuário final.",
        "Na minha trajetória profissional no DETRAN-PE, participei do desenvolvimento e manutenção de soluções digitais reais, lidando com back-end em C# e .NET, bancos de dados SQL Server, padronização de componentes com Storybook e distribuição de pacotes internos via Verdaccio, além de portais com Razor Pages, Joomla e jQuery.",
        "Atualmente, sigo aprofundando minha base em arquitetura em camadas e expandindo meu repertório com Blazor, Docker e PostgreSQL para entregar sistemas cada vez mais escaláveis e fáceis de manter.",
      ],
      cards: [
        {
          title: "Back-end Sólido",
          description:
            "APIs REST com C#, .NET, ASP.NET Core e Dapper focadas em clareza, segurança e performance de consultas.",
        },
        {
          title: "Front-end Moderno",
          description:
            "Interfaces tipadas e responsivas com React, Next.js, TypeScript e Tailwind CSS com atenção à experiência do usuário.",
        },
        {
          title: "Visão Full Stack & Produto",
          description:
            "Experiência em ambientes corporativos e projetos completos em camadas, conectando regra de negócio, dados e UI.",
        },
      ],
    },
    skills: {
      eyebrow: "Habilidades",
      title: "Tecnologias e ferramentas do meu dia a dia",
      description:
        "Uma combinação equilibrada entre back-end corporativo no ecossistema .NET, front-end moderno em TypeScript e aprendizado contínuo.",
      groups: [
        {
          id: "backend",
          title: "Backend",
          subtitle: "APIs, regras de negócio e arquitetura em camadas",
          accent: "purple",
          items: ["C#", ".NET", "ASP.NET Core", "APIs REST", "Dapper"],
        },
        {
          id: "frontend",
          title: "Frontend",
          subtitle: "Interfaces reativas, tipadas e orientadas a design",
          accent: "blue",
          items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
        },
        {
          id: "database",
          title: "Banco de Dados",
          subtitle: "Modelagem relacional, consultas e otimização",
          accent: "indigo",
          items: ["SQL Server"],
        },
        {
          id: "other",
          title: "Outras Experiências",
          subtitle: "Ferramentas de UI, pacotes internos e portais web",
          accent: "slate",
          items: ["Razor Pages", "Storybook", "Verdaccio", "Joomla", "jQuery"],
        },
        {
          id: "learning",
          title: "Em Aprendizado",
          subtitle: "Tecnologias que estou explorando atualmente",
          badge: "Em evolução",
          accent: "learning",
          items: ["Blazor", "Docker", "PostgreSQL"],
        },
      ],
    },
    experience: {
      eyebrow: "Experiência Profissional",
      title: "Atuação prática em sistemas de impacto público",
      description:
        "Experiência aplicando boas práticas de desenvolvimento Full Stack em ambiente institucional real.",
      items: [
        {
          company: "DETRAN-PE",
          role: "Desenvolvedor Full Stack",
          period: "Experiência Profissional",
          location: "Pernambuco, Brasil",
          summary:
            "Atuação no desenvolvimento, manutenção e evolução de aplicações web e portais institucionais, unindo soluções modernas em .NET e React com a sustentação de sistemas existentes.",
          highlights: [
            "Desenvolvimento e manutenção de funcionalidades back-end com C#, .NET, ASP.NET Core, APIs REST, Dapper e SQL Server.",
            "Criação e evolução de interfaces web responsivas utilizando React, TypeScript, Razor Pages e jQuery.",
            "Documentação e padronização de componentes de interface com Storybook e publicação de pacotes internos com Verdaccio.",
            "Apoio à sustentação e atualização de páginas e portais institucionais baseados em Joomla.",
          ],
          technologies: [
            "C#",
            ".NET",
            "ASP.NET Core",
            "Dapper",
            "SQL Server",
            "React",
            "TypeScript",
            "Razor Pages",
            "Storybook",
            "Verdaccio",
            "Joomla",
            "jQuery",
          ],
          confidentialityNote:
            "Detalhes internos, arquiteturas sensíveis e repositórios privados são preservados em conformidade com as políticas de confidencialidade institucional.",
        },
      ],
    },
    projects: {
      eyebrow: "Projetos",
      title: "Aplicações completas e soluções desenvolvidas",
      description:
        "Seleção de projetos pessoais e entregas profissionais que demonstram minha capacidade de ir do banco de dados à interface.",
      featuredBadge: "Projeto em Destaque",
      githubLabel: "Código no GitHub",
      demoLabel: "Ver Demo",
      confidentialLabel: "Projeto Institucional / Código Privado",
      items: [
        {
          id: "agendaflow",
          title: "AgendaFlow",
          category: "Full Stack • Projeto Pessoal",
          featured: true,
          statusLabel: "Full Stack App",
          description:
            "Aplicação Full Stack para gestão de agendamentos e fluxos operacionais, estruturada para ser escalável, organizada e fácil de evoluir.",
          architectureHighlights: [
            "API REST construída com .NET e ASP.NET Core seguindo arquitetura em camadas (separação clara entre domínio, aplicação, infraestrutura e apresentação).",
            "Persistência em banco de dados relacional com Dapper e SQL Server, priorizando controle das queries e desempenho.",
            "Front-end moderno integrado à API com foco em usabilidade, clareza visual e tipagem ponta a ponta.",
          ],
          technologies: [
            "C#",
            ".NET",
            "ASP.NET Core",
            "Arquitetura em Camadas",
            "Dapper",
            "SQL Server",
            "TypeScript",
            "React",
          ],
          githubUrl: "https://github.com/ViniciusSerafim25",
          demoUrl: "",
        },
        {
          id: "detran-pe-solutions",
          title: "Soluções Web & Design System — DETRAN-PE",
          category: "Profissional • Setor Público",
          isConfidential: true,
          statusLabel: "Ambiente Corporativo",
          description:
            "Conjunto de entregas em sistemas internos e portais de atendimento, cobrindo desde APIs e regras de negócio em .NET até bibliotecas de componentes reutilizáveis.",
          architectureHighlights: [
            "Padronização de componentes visuais com Storybook e versionamento em registro privado com Verdaccio.",
            "Integração de serviços web em ASP.NET Core / Razor Pages com banco de dados SQL Server.",
            "Manutenção evolutiva de portais e fluxos existentes garantindo estabilidade e compatibilidade.",
          ],
          technologies: [
            "C#",
            ".NET",
            "Razor Pages",
            "Storybook",
            "Verdaccio",
            "SQL Server",
            "Joomla",
            "jQuery",
          ],
        },
        {
          id: "portfolio-v1",
          title: "Portfólio Profissional Bilíngue",
          category: "Frontend • Next.js & Framer Motion",
          statusLabel: "Open Source",
          description:
            "Este próprio portfólio web, projetado com estética dark minimalista, animações fluidas e suporte completo a Português e Inglês com deploy otimizado para Vercel.",
          architectureHighlights: [
            "Arquitetura modular em Next.js App Router, React e TypeScript com dicionário i18n centralizado.",
            "Estilização moderna com Tailwind CSS e microinterações acessíveis com Framer Motion.",
          ],
          technologies: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
          ],
          githubUrl: "https://github.com/ViniciusSerafim25",
          demoUrl: "",
        },
      ],
    },
    contact: {
      eyebrow: "Contato",
      title: "Vamos conversar sobre seu próximo projeto ou oportunidade?",
      description:
        "Estou disponível para vagas como Desenvolvedor Full Stack, projetos freelance e conexões com recrutadores e times de tecnologia.",
      emailCardTitle: "E-mail Profissional",
      emailActionCopy: "Copiar e-mail",
      emailActionCopied: "E-mail copiado!",
      emailActionSend: "Enviar e-mail",
      linkedinTitle: "LinkedIn",
      linkedinSubtitle: "Conecte-se comigo e veja minha trajetória",
      githubTitle: "GitHub",
      githubSubtitle: "Explore meus repositórios e códigos públicos",
      directCta: "Enviar mensagem por e-mail",
    },
    footer: {
      builtWith: "Desenvolvido com Next.js, TypeScript, Tailwind CSS e Framer Motion.",
      rights: "Todos os direitos reservados.",
      backToTop: "Voltar ao topo",
    },
  },
  en: {
    meta: {
      title: "Vinicius Serafim | Full Stack Developer",
      description:
        "Vinicius Serafim's professional portfolio — Full Stack Developer skilled in C#, .NET, ASP.NET Core, React, Next.js, TypeScript, and SQL Server.",
    },
    nav: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      availability: "Open to new opportunities and projects",
      greeting: "Hi, I'm",
      name: "Vinicius Serafim",
      role: "Full Stack Developer",
      headline: "Building end-to-end web applications, reliable APIs, and modern interfaces.",
      description:
        "Full Stack Developer with hands-on experience in the .NET ecosystem (C#, ASP.NET Core, Dapper, SQL Server) and modern front-end development using React, Next.js, TypeScript, and Tailwind CSS.",
      ctaProjects: "View Projects",
      ctaContact: "Get in Touch",
      stackLabel: "Core stack",
      scrollHint: "Scroll to explore",
    },
    about: {
      eyebrow: "About Me",
      title: "Clean code, layered architecture, and product-minded engineering.",
      paragraphs: [
        "I am a Full Stack Developer focused on building and evolving complete web applications — from relational database modeling and REST APIs to responsive, accessible user interfaces.",
        "During my professional experience at DETRAN-PE, I contributed to the development and maintenance of real-world digital systems, working with C# and .NET on the back end, SQL Server databases, UI component standardization with Storybook, internal package distribution via Verdaccio, as well as web portals built with Razor Pages, Joomla, and jQuery.",
        "I continue strengthening my foundation in layered software architecture while expanding my toolkit with Blazor, Docker, and PostgreSQL to build scalable and maintainable applications.",
      ],
      cards: [
        {
          title: "Reliable Back-end",
          description:
            "REST APIs built with C#, .NET, ASP.NET Core, and Dapper focused on clarity, security, and query performance.",
        },
        {
          title: "Modern Front-end",
          description:
            "Type-safe, responsive interfaces crafted with React, Next.js, TypeScript, and Tailwind CSS.",
        },
        {
          title: "Full Stack Mindset",
          description:
            "Experience across corporate systems and layered personal applications, bridging business rules, data, and UI.",
        },
      ],
    },
    skills: {
      eyebrow: "Skills",
      title: "Technologies and tools I work with",
      description:
        "A balanced stack combining enterprise .NET back-end development, modern TypeScript front-end engineering, and continuous learning.",
      groups: [
        {
          id: "backend",
          title: "Backend",
          subtitle: "REST APIs, business logic, and layered architecture",
          accent: "purple",
          items: ["C#", ".NET", "ASP.NET Core", "REST APIs", "Dapper"],
        },
        {
          id: "frontend",
          title: "Frontend",
          subtitle: "Reactive, type-safe, and design-driven interfaces",
          accent: "blue",
          items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
        },
        {
          id: "database",
          title: "Database",
          subtitle: "Relational modeling, queries, and optimization",
          accent: "indigo",
          items: ["SQL Server"],
        },
        {
          id: "other",
          title: "Other Experience",
          subtitle: "UI tooling, private registries, and web portals",
          accent: "slate",
          items: ["Razor Pages", "Storybook", "Verdaccio", "Joomla", "jQuery"],
        },
        {
          id: "learning",
          title: "Currently Learning",
          subtitle: "Technologies I am actively exploring",
          badge: "In progress",
          accent: "learning",
          items: ["Blazor", "Docker", "PostgreSQL"],
        },
      ],
    },
    experience: {
      eyebrow: "Professional Experience",
      title: "Hands-on delivery in public-sector systems",
      description:
        "Applying Full Stack engineering practices in a real institutional environment.",
      items: [
        {
          company: "DETRAN-PE",
          role: "Full Stack Developer",
          period: "Professional Experience",
          location: "Pernambuco, Brazil",
          summary:
            "Contributed to the development, maintenance, and evolution of institutional web applications and portals, combining modern .NET and React solutions with the upkeep of existing platforms.",
          highlights: [
            "Built and maintained back-end features using C#, .NET, ASP.NET Core, REST APIs, Dapper, and SQL Server.",
            "Developed and improved responsive web interfaces using React, TypeScript, Razor Pages, and jQuery.",
            "Standardized and documented reusable UI components with Storybook and distributed internal packages via Verdaccio.",
            "Supported ongoing updates and maintenance for institutional web portals powered by Joomla.",
          ],
          technologies: [
            "C#",
            ".NET",
            "ASP.NET Core",
            "Dapper",
            "SQL Server",
            "React",
            "TypeScript",
            "Razor Pages",
            "Storybook",
            "Verdaccio",
            "Joomla",
            "jQuery",
          ],
          confidentialityNote:
            "Internal architectures, sensitive data, and private source code are omitted in respect of institutional confidentiality.",
        },
      ],
    },
    projects: {
      eyebrow: "Projects",
      title: "End-to-end applications and engineering work",
      description:
        "Selected personal and professional initiatives showcasing full-cycle development from database to user interface.",
      featuredBadge: "Featured Project",
      githubLabel: "GitHub Code",
      demoLabel: "Live Demo",
      confidentialLabel: "Institutional Project / Private Code",
      items: [
        {
          id: "agendaflow",
          title: "AgendaFlow",
          category: "Full Stack • Personal Project",
          featured: true,
          statusLabel: "Full Stack App",
          description:
            "Full Stack scheduling and workflow management application designed with clean separation of concerns, maintainability, and scalability in mind.",
          architectureHighlights: [
            "REST API built with .NET and ASP.NET Core following a layered architecture (clear separation across domain, application, infrastructure, and API layers).",
            "Relational data persistence powered by Dapper and SQL Server, prioritizing explicit SQL control and performance.",
            "Modern front-end integrated with the API for an intuitive, type-safe user experience.",
          ],
          technologies: [
            "C#",
            ".NET",
            "ASP.NET Core",
            "Layered Architecture",
            "Dapper",
            "SQL Server",
            "TypeScript",
            "React",
          ],
          githubUrl: "https://github.com/ViniciusSerafim25",
          demoUrl: "",
        },
        {
          id: "detran-pe-solutions",
          title: "Web Solutions & Design System — DETRAN-PE",
          category: "Professional • Public Sector",
          isConfidential: true,
          statusLabel: "Enterprise Environment",
          description:
            "Engineering contributions across internal applications and public-facing portals, spanning .NET back-end services and reusable UI component libraries.",
          architectureHighlights: [
            "UI component standardization with Storybook and private package versioning via Verdaccio.",
            "Integration of ASP.NET Core and Razor Pages web services with SQL Server databases.",
            "Iterative maintenance and enhancement of legacy portals ensuring reliability and compatibility.",
          ],
          technologies: [
            "C#",
            ".NET",
            "Razor Pages",
            "Storybook",
            "Verdaccio",
            "SQL Server",
            "Joomla",
            "jQuery",
          ],
        },
        {
          id: "portfolio-v1",
          title: "Bilingual Developer Portfolio",
          category: "Frontend • Next.js & Framer Motion",
          statusLabel: "Open Source",
          description:
            "This portfolio website, crafted with a dark minimalist aesthetic, smooth animations, and instant Portuguese/English switching ready for Vercel deployment.",
          architectureHighlights: [
            "Modular Next.js App Router architecture with TypeScript and a centralized PT/EN content dictionary.",
            "Styled with Tailwind CSS and enhanced with accessible Framer Motion micro-interactions.",
          ],
          technologies: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
          ],
          githubUrl: "https://github.com/ViniciusSerafim25",
          demoUrl: "",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's talk about your next project or opportunity",
      description:
        "I am open to Full Stack Developer roles, freelance collaborations, and connecting with recruiters and engineering teams.",
      emailCardTitle: "Professional Email",
      emailActionCopy: "Copy email",
      emailActionCopied: "Email copied!",
      emailActionSend: "Send email",
      linkedinTitle: "LinkedIn",
      linkedinSubtitle: "Connect with me and view my career journey",
      githubTitle: "GitHub",
      githubSubtitle: "Browse my repositories and public code",
      directCta: "Send an email",
    },
    footer: {
      builtWith: "Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
      rights: "All rights reserved.",
      backToTop: "Back to top",
    },
  },
};
