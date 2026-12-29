"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

const projects = [
  {
    id: "brownie",
    index: "01",
    title: "Brownieria Gabi Leal",
    url: "https://brownieriagabileal.shop/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    content: {
      pt: {
        category: "Cardápio digital",
        status: "Projeto publicado",
        short: "Brownies artesanais com pedidos pelo WhatsApp.",
        description:
          "Cardápio da Brownieria Gabi Leal com fotos dos doces, opções de sabores e tamanhos e uma seleção especial para datas comemorativas.",
        challenge:
          "Deixar claro quanto custa cada combinação e reunir os detalhes da encomenda em um único pedido.",
        solution:
          "O cliente escolhe as opções de cada doce, confere as quantidades e o total no carrinho e envia o pedido pelo WhatsApp.",
      },
      en: {
        category: "Digital menu",
        status: "Live project",
        short: "A handmade brownie menu with ordering via WhatsApp.",
        description:
          "A digital menu for Brownieria Gabi Leal featuring product photos, flavor and size options, and seasonal collections.",
        challenge:
          "Make pricing clear for each combination and bring the details of each order together.",
        solution:
          "Customers customize each item, review quantities and the total in their cart, then send their order via WhatsApp.",
      },
    },
  },
  {
    id: "daniela",
    index: "02",
    title: "Daniela Leal Psicóloga",
    url: "https://daniela-leal-psicologa.vercel.app/",
    stack: ["React", "Tailwind CSS", "Responsive UI", "UX"],
    content: {
      pt: {
        category: "Landing page",
        status: "Projeto publicado",
        short: "Psicoterapia online para adultos com transtornos do humor.",
        description:
          "Landing page profissional para apresentar a atuação de Daniela Leal em Terapia Cognitivo-Comportamental e seus atendimentos online.",
        challenge:
          "Equilibrar acolhimento, confiança e objetividade em uma jornada sensível para quem busca atendimento psicológico.",
        solution:
          "Experiência responsiva em React, com leitura confortável, seções bem definidas e uma chamada para agendamento fácil de encontrar.",
        caption: "Psicóloga clínica",
      },
      en: {
        category: "Landing page",
        status: "Live project",
        short: "Online therapy for adults with mood disorders.",
        description:
          "A professional landing page presenting Daniela Leal's work in Cognitive Behavioral Therapy and her online sessions.",
        challenge:
          "Balance warmth, trust, and clarity throughout a sensitive journey for people seeking psychological support.",
        solution:
          "A responsive React experience with comfortable reading, well-defined sections, and an easy-to-find booking call to action.",
        caption: "Clinical psychologist",
      },
    },
  },
  {
    id: "ac",
    index: "03",
    title: "AC Leal",
    url: "https://ac-leal-catalogo.pages.dev/",
    stack: ["HTML", "CSS", "JavaScript", "Cloudflare Pages"],
    content: {
      pt: {
        category: "Catálogo digital",
        status: "Projeto publicado",
        short: "Rótulos e embalagens com filtros por linha de produto.",
        description:
          "Catálogo da AC Leal Representação Comercial para empresas que buscam rótulos, caixas, frascos e potes PET.",
        challenge:
          "Facilitar a escolha entre diferentes tipos de embalagem, mesmo para quem ainda não conhece as opções disponíveis.",
        solution:
          "Agrupei os produtos por linha, com fotos dos conjuntos, filtros por categoria e um caminho direto para solicitar um orçamento.",
        caption: "Representação comercial",
      },
      en: {
        category: "Digital catalog",
        status: "Live project",
        short: "Labels and packaging with filters by product line.",
        description:
          "AC Leal's product catalog for businesses looking for labels, boxes, PET bottles and jars.",
        challenge:
          "Help buyers compare packaging types, even if they are unfamiliar with the available options.",
        solution:
          "I grouped products into collections with photos, category filters and a direct way to request a quote.",
        caption: "Sales representation",
      },
    },
  },
  {
    id: "epic",
    index: "04",
    title: "Epic Imp",
    url: "https://www.epicimp.com/",
    stack: ["React", "Responsive UI", "i18n", "Web"],
    content: {
      pt: {
        category: "Site institucional",
        status: "Projeto publicado",
        short: "Importação e exportação para a indústria brasileira.",
        description:
          "Site institucional criado para apresentar os serviços da Epic Imp e transformar o interesse dos visitantes em pedidos de orçamento.",
        challenge:
          "Organizar a variedade de serviços em uma experiência direta, responsiva e fácil de navegar.",
        solution:
          "Interface moderna em React, com conteúdo em português e inglês, hierarquia visual objetiva e caminhos claros para contato.",
        caption: "Importação & Exportação",
      },
      en: {
        category: "Business website",
        status: "Live project",
        short: "Import and export services for Brazilian industry.",
        description:
          "A business website built to showcase Epic Imp's services and turn visitor interest into quote requests.",
        challenge:
          "Organize a broad range of services into a direct, responsive experience that is easy to navigate.",
        solution:
          "A modern React interface with Portuguese and English content, clear visual hierarchy, and direct contact paths.",
        caption: "Import & Export",
      },
    },
  },
];

const otherProjects = [
  {
    id: "simulator",
    status: "privateSystem",
    published: true,
    stack: ["JavaScript", "HTML", "CSS", "localStorage"],
    toolsLabel: "buildAndTests",
    tools: ["Python", "Node.js", "Playwright"],
    pt: {
      title: "EPIC Simulador",
      description:
        "Criei um simulador para comparar propostas de até três fornecedores e estimar o custo de importação. A equipe pode ajustar o câmbio, o frete e os tributos, salvar cenários e gerar propostas em PDF.",
    },
    en: {
      title: "EPIC Simulador",
      description:
        "I built a simulator to compare quotes from up to three suppliers and estimate import costs. The team can adjust exchange rates, freight and taxes, save scenarios and generate PDF proposals.",
    },
  },
  {
    id: "imports",
    status: "privateSystem",
    published: true,
    stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "TypeScript", "React", "Vite", "Tailwind CSS", "openpyxl", "ReportLab", "pytest"],
    toolsLabel: "infrastructure",
    tools: ["AWS Lightsail", "Amazon S3", "CloudFormation", "Docker", "Docker Compose", "Nginx", "Cloudflare", "Bash"],
    pt: {
      title: "EPIC Import Control",
      description:
        "Substituí as planilhas de importação por um sistema que reúne pedidos, embarques e estoque. A equipe acompanha prazos, recebe alertas de atraso e simula o custo de cada operação.",
    },
    en: {
      title: "EPIC Import Control",
      description:
        "I moved import tracking from spreadsheets into a system that brings together orders, shipments and inventory. The team can track deadlines, get delay alerts and estimate costs for each operation.",
    },
  },
  {
    id: "fitness",
    status: "inDevelopment",
    published: false,
    stack: ["TypeScript", "React Native", "Expo", "Expo Router", "SQL", "ESLint"],
    toolsLabel: "data",
    tools: ["SQLite", "Supabase Auth", "PostgreSQL", "Supabase Storage", "Expo SecureStore"],
    pt: {
      title: "App de academia",
      description:
        "Estou criando um app para montar treinos, registrar cargas e repetições por série e consultar o histórico. Dá para treinar sem internet, retomar uma sessão e sincronizar os dados quando a conexão voltar.",
    },
    en: {
      title: "Workout app",
      description:
        "I’m building an app for planning workouts, logging weights and reps for each set, and reviewing past sessions. Users can train offline, resume a workout and sync their data when they reconnect.",
    },
  },
];

const publishedSites =
  projects.filter((project) => project.url).length +
  otherProjects.filter((project) => project.published).length;

const contactLinks = [
  {
    id: "github",
    href: "https://github.com/GuilhermeLeal",
    detail: "github.com/GuilhermeLeal",
    external: true,
  },
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/guilherme-gordilho/",
    detail: "linkedin.com/in/guilherme-gordilho",
    external: true,
  },
  {
    id: "whatsapp",
    href: "https://wa.me/5581995911954",
    detail: "guilhermelealg",
    external: true,
  },
  {
    id: "email",
    href: "mailto:guilhermegordilho@gmail.com",
    detail: "guilhermegordilho@gmail.com",
    external: false,
  },
];

const translations = {
  pt: {
    documentTitle: "Guilherme Gordilho — Portfólio",
    nav: {
      homeLabel: "Início",
      projects: "Projetos",
      journey: "Trajetória",
      skills: "Competências",
      contact: "Contato",
      navigationLabel: "Navegação principal",
      languageLabel: "Selecionar idioma",
      themeLabel: "Alternar tema",
    },
    hero: {
      eyebrow: "Ciência da Computação · DevOps em formação",
      greeting: "Olá, sou Guilherme.",
      developer: "Desenvolvedor",
      roles: ["Full Stack", "de Software", "Front-end"],
      accessibleTitle: "Olá, sou Guilherme. Desenvolvedor Full Stack, de Software e Front-end.",
      description:
        "Formado em Ciência da Computação e pós-graduando em DevOps, desenvolvo interfaces responsivas, integrações e projetos que unem experiência do usuário e uma base técnica bem estruturada.",
      cta: "Explorar projetos",
      summaryLabel: "Resumo profissional",
      projectsStat: "projetos em destaque",
      liveStat: "sites publicados",
      status: "Aberto a oportunidades",
      scroll: "Role para explorar",
    },
    projects: {
      number: "01 / PROJETOS",
      title: "Trabalhos selecionados",
      intro: "Projetos reais que mostram como penso, construo e transformo necessidades em experiências digitais.",
      details: "Ver detalhes",
      visit: "Visitar site",
      visitFull: "Abrir projeto",
      detailsLabel: "Ver detalhes de",
      challenge: "DESAFIO",
      solution: "SOLUÇÃO",
      close: "Fechar detalhes",
      carousel: "Carrossel",
      previous: "Projeto anterior",
      next: "Próximo projeto",
      pause: "Pausar rotação",
      play: "Retomar rotação",
    },
    otherProjects: {
      title: "Outros Projetos",
      privateSystem: "Sistema privado",
      inDevelopment: "(em desenvolvimento)",
      development: "Desenvolvimento",
      infrastructure: "Infraestrutura",
      buildAndTests: "Build e testes",
      data: "Dados e sincronização",
    },
    journey: {
      number: "02 / TRAJETÓRIA",
      title: "Construindo minha trajetória em desenvolvimento de software.",
      introduction: [
        "Sou formado em Ciência da Computação e atualmente curso uma pós-graduação em DevOps na CESAR School. Ao longo da minha formação e das minhas experiências, tive contato com desenvolvimento web, análise de dados, infraestrutura e suporte técnico, fortalecendo habilidades como lógica de programação, organização e resolução de problemas.",
        "Atualmente, direciono minha carreira para o Desenvolvimento Full Stack e o Desenvolvimento de Software. Busco uma oportunidade para aplicar meus conhecimentos, colaborar com uma equipe e continuar evoluindo por meio de novos desafios, cursos e projetos.",
      ],
      educationTitle: "Formação",
      education: [
        "Ciência da Computação — graduação concluída",
        "DevOps — pós-graduação em andamento na CESAR School",
      ],
      experienceTitle: "Experiências",
      experiences: [
        {
          role: "Estagiário em Análise de Dados",
          company: "Compass UOL",
          period: "nov. de 2023 – mar. de 2024",
          description:
            "Participação em um programa intensivo de formação prática, com desenvolvimento de projetos e atividades voltadas à análise de dados e ao uso de tecnologias em ambiente colaborativo.",
          activities: [
            "Desenvolvimento de projetos envolvendo manipulação e análise de dados com Python e SQL.",
            "Utilização de AWS, Git e Linux em atividades de aprendizado e desenvolvimento.",
            "Aplicação de boas práticas de versionamento e organização de código.",
            "Evolução em lógica de programação e estruturação de soluções técnicas.",
            "Colaboração com colegas, compartilhando conhecimentos e auxiliando na resolução de dúvidas relacionadas a Python, SQL, Git e Linux.",
          ],
        },
        {
          role: "Suporte Técnico — Freelancer / Autônomo",
          period: "2022 – atual",
          activities: [
            "Instalação, configuração e manutenção de sistemas Windows e Linux.",
            "Suporte técnico remoto e presencial para usuários e pequenos negócios.",
            "Diagnóstico e resolução de problemas relacionados a hardware, software e conectividade.",
          ],
        },
      ],
    },
    skills: {
      title: "EXPLORE MINHAS COMPETÊNCIAS",
      hardTitle: "Hard Skills",
      softTitle: "Soft Skills",
      openHard: "Abrir Hard Skills",
      openSoft: "Abrir Soft Skills",
      closeHard: "Fechar Hard Skills",
      closeSoft: "Fechar Soft Skills",
      hardGroups: [
        {
          title: "Desenvolvimento",
          items: ["HTML", "CSS", "JavaScript", "TypeScript", "Python", "Angular", "Spring Boot", "APIs REST"],
        },
        { title: "Dados e serviços", items: ["SQL", "AWS"] },
        { title: "Ferramentas e DevOps", items: ["Git", "GitHub", "Docker"] },
        { title: "Idiomas", items: ["Inglês — intermediário/avançado"] },
      ],
      softItems: [
        "Aprendizado contínuo",
        "Trabalho em equipe",
        "Comunicação",
        "Organização",
        "Adaptabilidade",
        "Resolução de problemas",
        "Responsabilidade",
        "Proatividade",
      ],
    },
    contact: {
      number: "03 / CONTATO",
      title: "Vamos conversar?",
      description:
        "Estou aberto a oportunidades em Desenvolvimento Full Stack e Desenvolvimento de Software, além de novos projetos e colaborações. Entre em contato por um dos canais abaixo.",
      channels: {
        github: "GitHub",
        linkedin: "LinkedIn",
        whatsapp: "WhatsApp",
        email: "E-mail",
      },
      labels: {
        github: "Abrir o perfil de Guilherme no GitHub em uma nova aba",
        linkedin: "Abrir o perfil de Guilherme no LinkedIn em uma nova aba",
        whatsapp: "Iniciar uma conversa com Guilherme no WhatsApp em uma nova aba",
        email: "Enviar um e-mail para Guilherme",
      },
    },
    footer: {
      location: "Recife, PE · Brasil",
      backToTop: "Voltar ao topo ↑",
    },
  },
  en: {
    documentTitle: "Guilherme Gordilho — Portfolio",
    nav: {
      homeLabel: "Home",
      projects: "Projects",
      journey: "Journey",
      skills: "Skills",
      contact: "Contact",
      navigationLabel: "Main navigation",
      languageLabel: "Select language",
      themeLabel: "Toggle theme",
    },
    hero: {
      eyebrow: "Computer Science · DevOps postgraduate student",
      greeting: "Hello, I'm Guilherme.",
      developer: "Developer",
      roles: ["Full Stack", "Software", "Front-end"],
      accessibleTitle: "Hello, I'm Guilherme. Full Stack, software, and front-end developer.",
      description:
        "I hold a degree in Computer Science and am pursuing a postgraduate degree in DevOps. I build responsive interfaces, integrations, and projects that combine user experience with a well-structured technical foundation.",
      cta: "Explore projects",
      summaryLabel: "Professional summary",
      projectsStat: "featured projects",
      liveStat: "live websites",
      status: "Open to opportunities",
      scroll: "Scroll to explore",
    },
    projects: {
      number: "01 / PROJECTS",
      title: "Selected work",
      intro: "Real projects that show how I think, build, and turn needs into digital experiences.",
      details: "View details",
      visit: "Visit website",
      visitFull: "Open project",
      detailsLabel: "View details for",
      challenge: "CHALLENGE",
      solution: "SOLUTION",
      close: "Close details",
      carousel: "Carousel",
      previous: "Previous project",
      next: "Next project",
      pause: "Pause rotation",
      play: "Resume rotation",
    },
    otherProjects: {
      title: "Other Projects",
      privateSystem: "Private system",
      inDevelopment: "(in development)",
      development: "Development",
      infrastructure: "Infrastructure",
      buildAndTests: "Build and tests",
      data: "Data and sync",
    },
    journey: {
      number: "02 / JOURNEY",
      title: "Building my career in software development.",
      introduction: [
        "I hold a degree in Computer Science and I am currently pursuing a postgraduate degree in DevOps at CESAR School. Throughout my education and previous experiences, I have worked with web development, data analysis, infrastructure, and technical support, strengthening skills such as programming logic, organization, and problem-solving.",
        "I am currently focusing my career on Full Stack and Software Development. I am seeking an opportunity to apply my knowledge, collaborate with a team, and continue growing through new challenges, courses, and projects.",
      ],
      educationTitle: "Education",
      education: [
        "Computer Science — degree completed",
        "DevOps — postgraduate degree in progress at CESAR School",
      ],
      experienceTitle: "Experience",
      experiences: [
        {
          role: "Data Analysis Intern",
          company: "Compass UOL",
          period: "Nov 2023 – Mar 2024",
          description:
            "Participated in an intensive hands-on training program involving projects and activities focused on data analysis and the use of technologies in a collaborative environment.",
          activities: [
            "Developed projects involving data manipulation and analysis using Python and SQL.",
            "Used AWS, Git, and Linux in learning and development activities.",
            "Applied good practices for version control and code organization.",
            "Improved programming logic and the structuring of technical solutions.",
            "Collaborated with colleagues by sharing knowledge and helping resolve questions involving Python, SQL, Git, and Linux.",
          ],
        },
        {
          role: "Freelance Technical Support",
          period: "2022 – Present",
          activities: [
            "Installed, configured, and maintained Windows and Linux systems.",
            "Provided remote and on-site technical support to users and small businesses.",
            "Diagnosed and resolved hardware, software, and connectivity issues.",
          ],
        },
      ],
    },
    skills: {
      title: "EXPLORE MY SKILLS",
      hardTitle: "Hard Skills",
      softTitle: "Soft Skills",
      openHard: "Open Hard Skills",
      openSoft: "Open Soft Skills",
      closeHard: "Close Hard Skills",
      closeSoft: "Close Soft Skills",
      hardGroups: [
        {
          title: "Development",
          items: ["HTML", "CSS", "JavaScript", "TypeScript", "Python", "Angular", "Spring Boot", "REST APIs"],
        },
        { title: "Data and services", items: ["SQL", "AWS"] },
        { title: "Tools and DevOps", items: ["Git", "GitHub", "Docker"] },
        { title: "Languages", items: ["English — intermediate/advanced"] },
      ],
      softItems: [
        "Continuous learning",
        "Teamwork",
        "Communication",
        "Organization",
        "Adaptability",
        "Problem solving",
        "Responsibility",
        "Proactivity",
      ],
    },
    contact: {
      number: "03 / CONTACT",
      title: "Let's talk?",
      description:
        "I'm open to opportunities in Full Stack and Software Development, as well as new projects and collaborations. Reach out through one of the channels below.",
      channels: {
        github: "GitHub",
        linkedin: "LinkedIn",
        whatsapp: "WhatsApp",
        email: "Email",
      },
      labels: {
        github: "Open Guilherme's GitHub profile in a new tab",
        linkedin: "Open Guilherme's LinkedIn profile in a new tab",
        whatsapp: "Start a WhatsApp conversation with Guilherme in a new tab",
        email: "Send Guilherme an email",
      },
    },
    footer: {
      location: "Recife, PE · Brazil",
      backToTop: "Back to top ↑",
    },
  },
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function ContactIcon({ type }) {
  if (type === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.28-.36 6.72-1.61 6.72-7.25A5.65 5.65 0 0 0 19.22 3.3 5.2 5.2 0 0 0 19.13.1S17.95-.26 15 1.58a13.38 13.38 0 0 0-6 0C6.05-.26 4.87.1 4.87.1a5.2 5.2 0 0 0-.09 3.2 5.65 5.65 0 0 0-1.5 3.95c0 5.63 3.44 6.88 6.72 7.25A4.8 4.8 0 0 0 9 18v4" />
        <path d="M9 18c-4.5 2-5-2-7-2" />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7.5 10v7M7.5 7.2v.1M11 17v-7m0 3a3.5 3.5 0 0 1 7 0v4" />
      </svg>
    );
  }

  if (type === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.42-4.75A8.5 8.5 0 1 1 20.5 11.6Z" />
        <path d="M8.3 7.9c.25-.52.5-.53.75-.53h.63c.2 0 .43.07.56.4l.77 1.87c.1.25.05.45-.08.66l-.57.75c-.16.2-.13.4 0 .6.72 1.12 1.7 2 2.86 2.62.25.14.45.12.62-.08l.9-1.05c.2-.23.42-.27.68-.16l1.83.86c.28.13.47.2.54.32.07.13.07.74-.17 1.43-.24.68-1.4 1.3-1.93 1.38-.5.08-1.14.12-1.84-.1-.43-.13-.98-.32-1.68-.62a10.2 10.2 0 0 1-4.22-3.74c-.13-.2-1.03-1.38-1.03-2.63 0-1.25.65-1.87.88-2.13Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function ThemeIcon({ dark }) {
  return dark ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.7 15.1A9 9 0 0 1 8.9 3.3 9 9 0 1 0 20.7 15.1Z" />
    </svg>
  );
}

function FlagIcon({ country }) {
  if (country === "br") {
    return (
      <svg className="flag-icon" viewBox="0 0 24 16" aria-hidden="true">
        <rect width="24" height="16" rx="2" fill="#229E45" stroke="none" />
        <path d="M12 2.2 21 8l-9 5.8L3 8 12 2.2Z" fill="#F8E23B" stroke="none" />
        <circle cx="12" cy="8" r="3.25" fill="#234A91" stroke="none" />
        <path d="M9.25 7.4c1.9-.55 3.8-.2 5.55.65" stroke="#fff" strokeWidth=".65" />
      </svg>
    );
  }

  return (
    <svg className="flag-icon" viewBox="0 0 24 16" aria-hidden="true">
      <rect width="24" height="16" rx="2" fill="#fff" stroke="none" />
      <path d="M0 0h24v2H0zm0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0z" fill="#D64343" stroke="none" />
      <path d="M0 0h10.5v8.7H0Z" fill="#294A8A" stroke="none" />
      <path d="m2 2 .3.65.7.08-.5.5.13.7L2 3.6l-.63.33.13-.7-.5-.5.7-.08L2 2Zm3.25 0 .3.65.7.08-.5.5.13.7-.63-.33-.63.33.13-.7-.5-.5.7-.08.3-.65ZM8.5 2l.3.65.7.08-.5.5.13.7-.63-.33-.63.33.13-.7-.5-.5.7-.08L8.5 2ZM3.6 5.4l.3.65.7.08-.5.5.13.7L3.6 7l-.63.33.13-.7-.5-.5.7-.08.3-.65Zm3.25 0 .3.65.7.08-.5.5.13.7L6.85 7l-.63.33.13-.7-.5-.5.7-.08.3-.65Z" fill="#fff" stroke="none" />
    </svg>
  );
}

function TypewriterTitle({ greeting, developer, roles, accessibleTitle }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [visibleCharacters, setVisibleCharacters] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);

    updatePreference();
    if (mediaQuery.addEventListener) mediaQuery.addEventListener("change", updatePreference);
    else mediaQuery.addListener(updatePreference);

    return () => {
      if (mediaQuery.removeEventListener) mediaQuery.removeEventListener("change", updatePreference);
      else mediaQuery.removeListener(updatePreference);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setRoleIndex(0);
      setVisibleCharacters(roles[0].length);
      setDeleting(false);
      return undefined;
    }

    const currentRole = roles[roleIndex];
    let delay = deleting ? 45 : 85;

    if (!deleting && visibleCharacters === currentRole.length) delay = 1500;
    if (deleting && visibleCharacters === 0) delay = 220;

    const timer = window.setTimeout(() => {
      if (!deleting && visibleCharacters < currentRole.length) {
        setVisibleCharacters((value) => value + 1);
        return;
      }

      if (!deleting) {
        setDeleting(true);
        return;
      }

      if (visibleCharacters > 0) {
        setVisibleCharacters((value) => value - 1);
        return;
      }

      setDeleting(false);
      setRoleIndex((value) => (value + 1) % roles.length);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, reducedMotion, roleIndex, roles, visibleCharacters]);

  const currentRole = reducedMotion ? roles[0] : roles[roleIndex];
  const visibleRole = currentRole.slice(0, visibleCharacters);

  return (
    <h1 className="hero-title">
      <span className="sr-only">{accessibleTitle}</span>
      <span className="hero-title-visual" aria-hidden="true">
        <span className="hero-title-greeting">{greeting}</span>
        <span className="hero-title-role">
          <span>{developer}</span>{" "}
          <span className="typing-slot">
            <span className="typing-text">{visibleRole}</span>
            <span className="typing-cursor" />
          </span>
        </span>
      </span>
    </h1>
  );
}

function LanguageSwitcher({ language, visualLanguage, label, isChanging, onChange }) {
  const accessibility = language === "pt"
    ? {
        pt: language === "pt" ? "Português selecionado" : "Alterar idioma para português",
        en: language === "en" ? "Inglês selecionado" : "Alterar idioma para inglês",
        status: language === "pt" ? "Português selecionado" : "Inglês selecionado",
      }
    : {
        pt: language === "pt" ? "Portuguese selected" : "Change language to Portuguese",
        en: language === "en" ? "English selected" : "Change language to English",
        status: language === "pt" ? "Portuguese selected" : "English selected",
      };

  return (
    <div
      className={`language-switcher ${isChanging ? "is-changing" : ""}`}
      data-language={visualLanguage}
      role="group"
      aria-label={label}
      aria-busy={isChanging}
    >
      <span className="language-lever" aria-hidden="true" />
      <button
        type="button"
        className={visualLanguage === "pt" ? "is-visual-active" : ""}
        onClick={() => onChange("pt")}
        aria-label={accessibility.pt}
        aria-pressed={language === "pt"}
        aria-disabled={isChanging || language === "pt"}
        title={accessibility.pt}
      >
        <FlagIcon country="br" />
        <span>PT</span>
      </button>
      <button
        type="button"
        className={visualLanguage === "en" ? "is-visual-active" : ""}
        onClick={() => onChange("en")}
        aria-label={accessibility.en}
        aria-pressed={language === "en"}
        aria-disabled={isChanging || language === "en"}
        title={accessibility.en}
      >
        <FlagIcon country="us" />
        <span>EN</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {accessibility.status}
      </span>
    </div>
  );
}

function ProjectVisual({ project }) {
  return (
    <div className={`project-visual ${project.id}`} aria-hidden="true">
      {project.id === "epic" && (
        <div className="cover-brand">
          <Image src="/images/projects/epic-logo.png" width={398} height={67} alt="" />
          <span>{project.caption}</span>
        </div>
      )}
      {project.id === "daniela" && (
        <>
          <div className="cover-brand">
            <strong>Daniela Leal</strong>
            <span>{project.caption}</span>
          </div>
          <Image className="cover-portrait" src="/images/projects/daniela.webp" width={540} height={810} alt="" />
        </>
      )}
      {project.id === "ac" && (
        <div className="cover-brand">
          <Image src="/images/projects/ac-logo.webp" width={530} height={265} alt="" />
          <strong>AC LEAL</strong>
          <span>{project.caption}</span>
        </div>
      )}
      {project.id === "brownie" && (
        <Image className="cover-seal" src="/images/projects/brownie-logo.webp" width={580} height={580} alt="" />
      )}
    </div>
  );
}

function ProjectCard({ project, labels, onSelect }) {
  return (
    <article className="project-card">
      <ProjectVisual project={project} />
      <div className="project-info">
        <div className="project-meta"><span>{project.category}</span><small>{project.status}</small></div>
        <h3>{project.title}</h3>
        <p>{project.short}</p>
        <div className="project-actions">
          <button
            type="button"
            onClick={() => onSelect(project.id)}
            aria-label={`${labels.detailsLabel} ${project.title}`}
          >
            {labels.details} <ArrowIcon />
          </button>
          <a href={project.url} target="_blank" rel="noreferrer" aria-label={`${labels.visit} — ${project.title}`}>
            {labels.visit} <ArrowIcon />
          </a>
        </div>
      </div>
    </article>
  );
}

function TechnologyList({ items }) {
  return (
    <dd>
      {items.map((item, index) => (
        <span key={item}>{item}{index < items.length - 1 && " ·"}</span>
      ))}
    </dd>
  );
}

function OtherProjects({ language, labels }) {
  return (
    <section className="other-projects" aria-labelledby="other-projects-title">
      <h2 id="other-projects-title">{labels.title}</h2>
      <div className="other-projects-grid">
        {otherProjects.map((project) => {
          const { title, description } = project[language];
          return (
            <article className="other-project" key={project.id}>
              <header>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {project.id === "imports" && (
                    <path d="m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v4" />
                  )}
                  {project.id === "simulator" && (
                    <>
                      <rect x="4" y="2" width="16" height="20" rx="2" />
                      <path d="M8 6h8M8 11h.2m3.8 0h.2m3.8 0h.2M8 15h.2m3.8 0h.2M16 15v3.5M8 18.5h.2m3.8 0h.2" />
                    </>
                  )}
                  {project.id === "fitness" && (
                    <path d="M6.5 6.5h-3v11h3zM20.5 6.5h-3v11h3zM6.5 12h11M1.5 9v6M22.5 9v6" />
                  )}
                </svg>
                <span>{labels[project.status]}</span>
              </header>
              <h3>{title}</h3>
              <p>{description}</p>
              <dl>
                <dt>{labels.development}</dt>
                <TechnologyList items={project.stack} />
                <dt>{labels[project.toolsLabel]}</dt>
                <TechnologyList items={project.tools} />
              </dl>
            </article>
          );
        })}
      </div>
    </section>
  );
}

const CARD_TRAVEL_MS = 24000;

function ProjectCarousel({ items, labels, onSelect, modalOpen }) {
  const viewport = useRef(null);
  const track = useRef(null);
  const touch = useRef(null);
  const position = useRef(0);
  const [first, setFirst] = useState(0);
  const [target, setTarget] = useState(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [touching, setTouching] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const count = items.length;
  const active = ((first % count) + count) % count;
  const playing = !paused && !reduced;
  const autoplay = playing && visible && !touching && !hovered && !focused && !modalOpen;
  const moving = autoplay || target !== null;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(motion.matches);
    sync();
    motion.addEventListener("change", sync);

    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(viewport.current);
    // Partially visible cards must still respond when the visitor pauses the track.
    const slides = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.inert = entry.intersectionRatio < 0.001;
    }, { root: viewport.current, threshold: 0.001 });
    for (const slide of track.current.children) slides.observe(slide);
    return () => {
      observer.disconnect();
      slides.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!moving && !reduced) return;
    let frame;
    let previous = performance.now();
    const start = previous;
    const from = position.current;

    function render(value) {
      // Position is measured in cards. Only reorder the DOM at the midpoint,
      // when both the departing and the recycled slot are outside the window.
      const nearest = Math.round(value);
      if (nearest !== Math.round(position.current)) setFirst(nearest);
      position.current = value;
      track.current.style.setProperty("--position", value);
    }

    if (reduced) {
      render(target ?? Math.round(from));
      if (target !== null) setTarget(null);
      return;
    }

    function tick(now) {
      if (target !== null) {
        const t = Math.min(1, Math.max(0, (now - start) / 650));
        render(from + (target - from) * t * t * (3 - 2 * t));
        if (t === 1) {
          setTarget(null);
          return;
        }
      } else {
        const elapsed = Math.max(0, Math.min(now - previous, 100));
        render(position.current + elapsed / CARD_TRAVEL_MS);
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [moving, target, reduced]);

  function move(step) {
    if (target !== null) return;
    setTarget(Math.round(position.current) + step);
  }

  function swipe(event) {
    setTouching(false);
    if (!touch.current) return;
    const dx = event.changedTouches[0].clientX - touch.current.clientX;
    const dy = event.changedTouches[0].clientY - touch.current.clientY;
    touch.current = null;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
  }

  return (
    <div
      className="project-carousel"
      role="region"
      aria-label={labels.title}
      aria-roledescription={labels.carousel}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <div
        className="carousel-window"
        ref={viewport}
        onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
        onTouchStart={(event) => { setTouching(true); touch.current = event.touches[0]; }}
        onTouchEnd={swipe}
        onTouchCancel={() => { setTouching(false); touch.current = null; }}
      >
        <div className="carousel-track" ref={track} style={{ "--first": first }}>
          {/* Keep a card on each side so either direction wraps without a jump. */}
          {items.map((_, slot) => {
            const project = items[(active + slot - 1 + count) % count];
            return (
              <div className="carousel-slide" key={project.id}>
                <ProjectCard project={project} labels={labels} onSelect={onSelect} />
              </div>
            );
          })}
        </div>
      </div>
      <div className="carousel-controls">
        <div className="carousel-position" aria-live={playing ? "off" : "polite"} aria-atomic="true">
          <span className="sr-only">{items[active].title}</span>
          {items.map((item, index) => <i key={item.id} className={index === active ? "current" : ""} />)}
        </div>
        <button type="button" onClick={() => move(-1)} aria-label={labels.previous}><ArrowIcon /></button>
        {!reduced && (
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? labels.play : labels.pause}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {paused ? <path d="M7 4l12 8-12 8Z" /> : <path d="M8 5v14M16 5v14" />}
            </svg>
          </button>
        )}
        <button type="button" onClick={() => move(1)} aria-label={labels.next}><ArrowIcon /></button>
      </div>
    </div>
  );
}

export default function Home() {
  const [language, setLanguage] = useState("pt");
  const [pendingLanguage, setPendingLanguage] = useState(null);
  const [languagePhase, setLanguagePhase] = useState("idle");
  const [selectedId, setSelectedId] = useState(null);
  const [activeSkillsDrawer, setActiveSkillsDrawer] = useState(null);
  const [dark, setDark] = useState(true);
  const drawerSwitchTimer = useRef(null);
  const languageSwapTimer = useRef(null);
  const languageFinishTimer = useRef(null);
  const languageTransitioning = useRef(false);
  const skillsTabRefs = useRef({});
  const t = translations[language];

  const localizedProjects = useMemo(
    () => projects.map((project) => ({ ...project, ...project.content[language] })),
    [language],
  );
  const selected = localizedProjects.find((project) => project.id === selectedId) ?? null;

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("portfolio-language");
    if (savedLanguage === "pt" || savedLanguage === "en") setLanguage(savedLanguage);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    document.title = t.documentTitle;
    window.localStorage.setItem("portfolio-language", language);
  }, [language, t.documentTitle]);

  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && setSelectedId(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = selected ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  useEffect(() => () => window.clearTimeout(drawerSwitchTimer.current), []);

  useEffect(() => () => {
    window.clearTimeout(languageSwapTimer.current);
    window.clearTimeout(languageFinishTimer.current);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== "Escape" || !activeSkillsDrawer) return;

      const drawerToFocus = activeSkillsDrawer;
      window.clearTimeout(drawerSwitchTimer.current);
      setActiveSkillsDrawer(null);
      window.requestAnimationFrame(() => skillsTabRefs.current[drawerToFocus]?.focus());
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeSkillsDrawer]);

  const toggleSkillsDrawer = (drawer) => {
    window.clearTimeout(drawerSwitchTimer.current);

    if (activeSkillsDrawer === drawer) {
      setActiveSkillsDrawer(null);
      return;
    }

    if (activeSkillsDrawer) {
      setActiveSkillsDrawer(null);
      drawerSwitchTimer.current = window.setTimeout(() => {
        setActiveSkillsDrawer(drawer);
        drawerSwitchTimer.current = null;
      }, 380);
      return;
    }

    setActiveSkillsDrawer(drawer);
  };

  const closeSkillsDrawer = (restoreFocus = false) => {
    const drawerToFocus = activeSkillsDrawer;
    window.clearTimeout(drawerSwitchTimer.current);
    setActiveSkillsDrawer(null);

    if (restoreFocus && drawerToFocus) {
      window.requestAnimationFrame(() => skillsTabRefs.current[drawerToFocus]?.focus());
    }
  };

  const changeLanguage = (nextLanguage) => {
    if (nextLanguage === language || languageTransitioning.current) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLanguage(nextLanguage);
      return;
    }

    languageTransitioning.current = true;
    setPendingLanguage(nextLanguage);
    setLanguagePhase("exiting");

    languageSwapTimer.current = window.setTimeout(() => {
      setLanguage(nextLanguage);
      setLanguagePhase("entering");

      languageFinishTimer.current = window.setTimeout(() => {
        setLanguagePhase("idle");
        setPendingLanguage(null);
        languageTransitioning.current = false;
      }, 220);
    }, 140);
  };

  return (
    <main data-language-phase={languagePhase}>
      <header className="nav shell">
        <a className="brand" href="#inicio" aria-label={t.nav.homeLabel}>
          GG<span>.</span>
        </a>
        <nav aria-label={t.nav.navigationLabel}>
          <a className="nav-link language-transition-region" href="#projetos">{t.nav.projects}</a>
          <a className="nav-link language-transition-region" href="#trajetoria">{t.nav.journey}</a>
          <a className="nav-link language-transition-region" href="#competencias">{t.nav.skills}</a>
          <a className="nav-link language-transition-region" href="#contato">{t.nav.contact}</a>
          <LanguageSwitcher
            language={language}
            visualLanguage={pendingLanguage ?? language}
            label={t.nav.languageLabel}
            isChanging={languagePhase !== "idle"}
            onChange={changeLanguage}
          />
          <button
            className="theme-button"
            type="button"
            onClick={() => setDark((value) => !value)}
            aria-label={t.nav.themeLabel}
            title={t.nav.themeLabel}
          >
            <ThemeIcon dark={dark} />
          </button>
        </nav>
      </header>

      <div className="language-content">
      <section className="hero shell" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><i /> {t.hero.eyebrow}</div>
          <TypewriterTitle key={language} {...t.hero} />
          <p>{t.hero.description}</p>
          <a className="primary-button" href="#projetos">
            {t.hero.cta} <ArrowIcon />
          </a>
        </div>
        <div className="hero-side" aria-label={t.hero.summaryLabel}>
          <div className="hero-portrait">
            <Image
              src="/images/guilherme-gordilho.webp"
              alt="Foto de Guilherme Gordilho"
              fill
              priority
              sizes="(max-width: 620px) calc(100vw - 28px), (max-width: 900px) min(440px, calc(100vw - 48px)), 360px"
            />
          </div>
          <div className="status-pill"><i /> {t.hero.status}</div>
          <div className="hero-stats">
            <div><strong>{String(projects.length).padStart(2, "0")}</strong><span>{t.hero.projectsStat}</span></div>
            <div><strong>{String(publishedSites).padStart(2, "0")}</strong><span>{t.hero.liveStat}</span></div>
          </div>
        </div>
        <div className="scroll-note"><span>{t.hero.scroll}</span><i /></div>
      </section>

      <section className="projects-section shell" id="projetos">
        <div className="section-heading">
          <div>
            <span className="section-number">{t.projects.number}</span>
            <h2>{t.projects.title}</h2>
          </div>
          <p>{t.projects.intro}</p>
        </div>

        <ProjectCarousel
          items={localizedProjects}
          labels={t.projects}
          onSelect={setSelectedId}
          modalOpen={Boolean(selected)}
        />
        <OtherProjects language={language} labels={t.otherProjects} />
      </section>

      <section className="journey-section" id="trajetoria" aria-labelledby="journey-title">
        <div className="shell journey-grid">
          <div className="journey-introduction">
            <span className="section-number">{t.journey.number}</span>
            <h2 id="journey-title">{t.journey.title}</h2>

            <div className="journey-copy">
              {t.journey.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>

            <div className="education-block">
              <h3>{t.journey.educationTitle}</h3>
              <ul>
                {t.journey.education.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>

          <div className="journey-experience">
            <h3>{t.journey.experienceTitle}</h3>
            <div className="experience-timeline">
              {t.journey.experiences.map((experience) => (
                <article className="experience-card" key={`${experience.role}-${experience.period}`}>
                  <div className="experience-heading">
                    <div>
                      <h4>{experience.role}</h4>
                      {experience.company && <strong>{experience.company}</strong>}
                    </div>
                    <time>{experience.period}</time>
                  </div>
                  {experience.description && <p>{experience.description}</p>}
                  <ul>
                    {experience.activities.map((activity) => <li key={activity}>{activity}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className={`skills-section ${activeSkillsDrawer ? "has-open-drawer" : ""}`}
        id="competencias"
        aria-labelledby="skills-title"
        onMouseDown={(event) => {
          if (activeSkillsDrawer && !event.target.closest(".skills-drawer")) closeSkillsDrawer();
        }}
      >
        <div className="skills-scrim" aria-hidden="true" />
        <div className="skills-center shell">
          <h2 id="skills-title">{t.skills.title}</h2>
          <p className="skills-direction" aria-label={`${t.skills.hardTitle}, ${t.skills.softTitle}`}>
            <span aria-hidden="true">←</span>
            <span>{t.skills.hardTitle.toUpperCase()}</span>
            <span>{t.skills.softTitle.toUpperCase()}</span>
            <span aria-hidden="true">→</span>
          </p>
        </div>

        <div className={`skills-drawer skills-drawer-left ${activeSkillsDrawer === "hard" ? "is-open" : ""}`}>
          <div
            className="skills-panel"
            id="hard-skills-panel"
            role="region"
            aria-labelledby="hard-skills-tab"
            aria-hidden={activeSkillsDrawer !== "hard"}
          >
            <div className="skills-panel-inner">
              <div className="skills-panel-heading">
                <div>
                  <span>01</span>
                  <h3>{t.skills.hardTitle}</h3>
                </div>
                <button
                  type="button"
                  className="skills-close"
                  onClick={() => closeSkillsDrawer(true)}
                  aria-label={t.skills.closeHard}
                  tabIndex={activeSkillsDrawer === "hard" ? 0 : -1}
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="hard-skills-groups">
                {t.skills.hardGroups.map((group) => (
                  <div className="skill-group" key={group.title}>
                    <h4>{group.title}</h4>
                    <div className="skill-tags">
                      {group.items.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="skills-tab"
            id="hard-skills-tab"
            ref={(node) => { skillsTabRefs.current.hard = node; }}
            onClick={() => toggleSkillsDrawer("hard")}
            aria-expanded={activeSkillsDrawer === "hard"}
            aria-controls="hard-skills-panel"
            aria-label={activeSkillsDrawer === "hard" ? t.skills.closeHard : t.skills.openHard}
          >
            <span>{t.skills.hardTitle}</span>
            <ArrowIcon />
          </button>
        </div>

        <div className={`skills-drawer skills-drawer-right ${activeSkillsDrawer === "soft" ? "is-open" : ""}`}>
          <button
            type="button"
            className="skills-tab"
            id="soft-skills-tab"
            ref={(node) => { skillsTabRefs.current.soft = node; }}
            onClick={() => toggleSkillsDrawer("soft")}
            aria-expanded={activeSkillsDrawer === "soft"}
            aria-controls="soft-skills-panel"
            aria-label={activeSkillsDrawer === "soft" ? t.skills.closeSoft : t.skills.openSoft}
          >
            <span>{t.skills.softTitle}</span>
            <ArrowIcon />
          </button>
          <div
            className="skills-panel"
            id="soft-skills-panel"
            role="region"
            aria-labelledby="soft-skills-tab"
            aria-hidden={activeSkillsDrawer !== "soft"}
          >
            <div className="skills-panel-inner">
              <div className="skills-panel-heading">
                <div>
                  <span>02</span>
                  <h3>{t.skills.softTitle}</h3>
                </div>
                <button
                  type="button"
                  className="skills-close"
                  onClick={() => closeSkillsDrawer(true)}
                  aria-label={t.skills.closeSoft}
                  tabIndex={activeSkillsDrawer === "soft" ? 0 : -1}
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="soft-skills-grid">
                {t.skills.softItems.map((item, index) => (
                  <div className="soft-skill-card" key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{item}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contato" aria-labelledby="contact-title">
        <div className="contact-inner shell">
          <div className="contact-heading">
            <div>
              <span className="section-number">{t.contact.number}</span>
              <h2 id="contact-title">{t.contact.title}</h2>
            </div>
            <p>{t.contact.description}</p>
          </div>
          <div className="contact-grid">
            {contactLinks.map((contact) => (
              <a
                className="contact-link"
                href={contact.href}
                key={contact.id}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noopener noreferrer" : undefined}
                aria-label={t.contact.labels[contact.id]}
              >
                <span className="contact-icon"><ContactIcon type={contact.id} /></span>
                <span className="contact-link-copy">
                  <strong>{t.contact.channels[contact.id]}</strong>
                  <small>{contact.detail}</small>
                </span>
                <span className="contact-arrow" aria-hidden="true"><ArrowIcon /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell">
          <span>© {new Date().getFullYear()} Guilherme Gordilho</span>
          <span>{t.footer.location}</span>
          <a href="#inicio">{t.footer.backToTop}</a>
        </div>
      </footer>
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => event.target === event.currentTarget && setSelectedId(null)}
        >
          <article className="project-modal language-transition-region" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button
              className="modal-close"
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label={t.projects.close}
            >
              <CloseIcon />
            </button>
            <ProjectVisual project={selected} />
            <div className="modal-content">
              <span className="section-number">{selected.index} / {selected.category.toUpperCase()}</span>
              <h2 id="modal-title">{selected.title}</h2>
              <p className="modal-lead">{selected.description}</p>
              <div className="modal-details">
                <div><span>{t.projects.challenge}</span><p>{selected.challenge}</p></div>
                <div><span>{t.projects.solution}</span><p>{selected.solution}</p></div>
              </div>
              <div className="modal-footer">
                <div className="modal-stack">{selected.stack.map((item) => <span key={item}>{item}</span>)}</div>
                <a className="modal-project-link" href={selected.url} target="_blank" rel="noreferrer">
                  {t.projects.visitFull} <ArrowIcon />
                </a>
              </div>
            </div>
          </article>
        </div>
      )}
    </main>
  );
}
