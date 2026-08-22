"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const projects = [
  {
    id: "epic",
    index: "01",
    title: "Epic Imp",
    url: "https://www.epicimp.com/",
    tone: "epic",
    stack: ["React", "Responsive UI", "i18n", "Web"],
    content: {
      pt: {
        category: "Site institucional",
        status: "Projeto publicado",
        short: "Serviços profissionais apresentados com clareza e impacto.",
        description:
          "Site institucional criado para apresentar os serviços da Epic Imp e transformar o interesse dos visitantes em pedidos de orçamento.",
        challenge:
          "Organizar a variedade de serviços em uma experiência direta, responsiva e fácil de navegar.",
        solution:
          "Interface moderna em React, com conteúdo em português e inglês, hierarquia visual objetiva e caminhos claros para contato.",
        visualKicker: "Soluções profissionais",
        visualMessage: "Sua ideia ganha forma.",
      },
      en: {
        category: "Business website",
        status: "Live project",
        short: "Professional services presented with clarity and impact.",
        description:
          "A business website built to showcase Epic Imp's services and turn visitor interest into quote requests.",
        challenge:
          "Organize a broad range of services into a direct, responsive experience that is easy to navigate.",
        solution:
          "A modern React interface with Portuguese and English content, clear visual hierarchy, and direct contact paths.",
        visualKicker: "Professional solutions",
        visualMessage: "Your idea takes shape.",
      },
    },
  },
  {
    id: "daniela",
    index: "02",
    title: "Daniela Leal Psicóloga",
    url: "https://daniela-leal-psicologa.vercel.app/",
    tone: "daniela",
    stack: ["React", "Tailwind CSS", "Responsive UI", "UX"],
    content: {
      pt: {
        category: "Landing page",
        status: "Projeto publicado",
        short: "Uma presença digital acolhedora para cuidados em saúde mental.",
        description:
          "Landing page profissional para apresentar a atuação de Daniela Leal em Terapia Cognitivo-Comportamental e seus atendimentos presenciais e online.",
        challenge:
          "Equilibrar acolhimento, confiança e objetividade em uma jornada sensível para quem busca atendimento psicológico.",
        solution:
          "Experiência responsiva em React, com leitura confortável, seções bem definidas e uma chamada para agendamento fácil de encontrar.",
        visualKicker: "Escuta · Cuidado · Presença",
        visualMessage: "Um espaço para você.",
      },
      en: {
        category: "Landing page",
        status: "Live project",
        short: "A welcoming digital presence for mental health care.",
        description:
          "A professional landing page presenting Daniela Leal's work in Cognitive Behavioral Therapy and her in-person and online sessions.",
        challenge:
          "Balance warmth, trust, and clarity throughout a sensitive journey for people seeking psychological support.",
        solution:
          "A responsive React experience with comfortable reading, well-defined sections, and an easy-to-find booking call to action.",
        visualKicker: "Listening · Care · Presence",
        visualMessage: "A space for you.",
      },
    },
  },
];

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
    detail: "+55 81 99591-1954",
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
      profile: "Perfil",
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
    },
    profile: {
      number: "02 / PERFIL",
      title: "Aprender, construir e melhorar — nessa ordem, sempre em movimento.",
      firstParagraph:
        "Graduado em Ciência da Computação e atualmente cursando pós-graduação em DevOps na CESAR School. Minha trajetória passa por desenvolvimento web, análise de dados e estudos de infraestrutura, sempre com atenção a soluções compreensíveis e bem organizadas.",
      secondParagraph:
        "Busco oportunidades para aplicar essa base em equipe, aprofundar competências e contribuir com produtos que resolvam problemas reais.",
      skillsLabel: "Competências",
      nextStep: "PRÓXIMO PASSO",
      invitation: "Vamos construir algo que faça sentido.",
      availability:
        "Disponível para oportunidades em desenvolvimento de software, DevOps, dados e suporte técnico.",
      revisit: "Revisitar projetos",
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
      profile: "Profile",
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
    },
    profile: {
      number: "02 / PROFILE",
      title: "Learn, build, and improve — in that order, always moving forward.",
      firstParagraph:
        "I hold a degree in Computer Science and am currently pursuing a postgraduate degree in DevOps at CESAR School. My path spans web development, data analysis, and infrastructure studies, always focused on clear and well-organized solutions.",
      secondParagraph:
        "I'm looking for opportunities to apply this foundation within a team, deepen my skills, and contribute to products that solve real problems.",
      skillsLabel: "Skills",
      nextStep: "NEXT STEP",
      invitation: "Let's build something meaningful.",
      availability:
        "Available for opportunities in software development, DevOps, data, and technical support.",
      revisit: "Revisit projects",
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

function ProjectVisual({ project, large = false }) {
  return (
    <div className={`project-visual ${project.tone} ${large ? "large" : ""}`}>
      <div className="visual-grid" />
      {project.id === "epic" && (
        <div className="epic-widget">
          <span>{project.visualKicker}</span>
          <strong>EPIC</strong>
          <div className="print-strip" aria-hidden="true"><i /><i /><i /><i /></div>
          <small>{project.visualMessage}</small>
        </div>
      )}
      {project.id === "daniela" && (
        <div className="calm-widget">
          <span>{project.visualKicker}</span>
          <div className="calm-orbit"><i /></div>
          <strong>{project.visualMessage}</strong>
        </div>
      )}
      <span className="visual-index">{project.index}</span>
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
          <a className="nav-link language-transition-region" href="#perfil">{t.nav.profile}</a>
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
          <div className="hero-monogram">G</div>
          <div className="hero-stats">
            <div><strong>02</strong><span>{t.hero.projectsStat}</span></div>
            <div><strong>02</strong><span>{t.hero.liveStat}</span></div>
          </div>
          <div className="status-pill"><i /> {t.hero.status}</div>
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

        <div className="projects-grid">
          {localizedProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <ProjectVisual project={project} />
              <div className="project-info">
                <div className="project-meta"><span>{project.category}</span><small>{project.status}</small></div>
                <h3>{project.title}</h3>
                <p>{project.short}</p>
                <div className="project-actions">
                  <button
                    type="button"
                    onClick={() => setSelectedId(project.id)}
                    aria-label={`${t.projects.detailsLabel} ${project.title}`}
                  >
                    {t.projects.details} <ArrowIcon />
                  </button>
                  <a href={project.url} target="_blank" rel="noreferrer">
                    {t.projects.visit} <ArrowIcon />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-section" id="perfil">
        <div className="shell profile-grid">
          <div>
            <span className="section-number">{t.profile.number}</span>
            <h2>{t.profile.title}</h2>
          </div>
          <div className="profile-copy">
            <p>{t.profile.firstParagraph}</p>
            <p>{t.profile.secondParagraph}</p>
            <div className="skill-cloud" aria-label={t.profile.skillsLabel}>
              {[
                "HTML",
                "CSS",
                "JavaScript",
                "TypeScript",
                "Python",
                "SQL",
                "Git & GitHub",
                "Docker",
                "AWS",
                "Angular",
              ].map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </div>
          <div className="availability-card">
            <span>{t.profile.nextStep}</span>
            <strong>{t.profile.invitation}</strong>
            <p>{t.profile.availability}</p>
            <a href="#projetos">{t.profile.revisit} <ArrowIcon /></a>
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
            <ProjectVisual project={selected} large />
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
