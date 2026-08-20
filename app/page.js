"use client";

import { useEffect, useMemo, useState } from "react";

const projects = [
  {
    id: "weatherapp",
    index: "01",
    title: "WeatherApp",
    category: "Full stack",
    short: "Clima em tempo real, sem distrações.",
    description:
      "Aplicação web responsiva que consulta dados meteorológicos em tempo real e organiza a experiência em uma interface simples, rápida e acessível.",
    challenge:
      "Unir autenticação, persistência e uma API externa sem tornar o fluxo confuso para o usuário.",
    solution:
      "Interface em HTML, CSS e JavaScript com Bootstrap, autenticação e dados no Firebase e integração com API de clima. O projeto também evoluiu em sprints com testes, documentação de endpoints e restrição de acesso.",
    stack: ["JavaScript", "Firebase", "Weather API", "Bootstrap"],
    tone: "sky",
    status: "Projeto acadêmico",
  },
  {
    id: "reservas",
    index: "02",
    title: "Sistema de Reservas",
    category: "Aplicação web",
    short: "Organização de mesas com uma jornada direta.",
    description:
      "Sistema voltado à reserva de mesas em restaurante, pensado para transformar disponibilidade e escolha de horários em um fluxo claro.",
    challenge:
      "Representar as regras de disponibilidade e reserva com uma experiência fácil de entender.",
    solution:
      "Estrutura desenvolvida com Python e TypeScript, separando a lógica do sistema da camada de interação.",
    stack: ["Python", "TypeScript", "Web"],
    tone: "amber",
    status: "Projeto de estudo",
  },
  {
    id: "psicologa",
    index: "03",
    title: "Landing Page Profissional",
    category: "Front-end",
    short: "Presença digital acolhedora e objetiva.",
    description:
      "Landing page para uma profissional de psicologia, criada para apresentar serviços com clareza, confiança e boa leitura em diferentes telas.",
    challenge:
      "Equilibrar uma identidade acolhedora com uma estrutura profissional e uma chamada para ação evidente.",
    solution:
      "Página responsiva em TypeScript, com hierarquia visual, seções enxutas e foco na jornada de quem busca atendimento.",
    stack: ["TypeScript", "Responsive UI", "UX"],
    tone: "rose",
    status: "Projeto web",
  },
  {
    id: "blogpro",
    index: "04",
    title: "BlogPro em Containers",
    category: "DevOps",
    short: "Aplicação em camadas, pronta para rodar em conjunto.",
    description:
      "Aplicação de blog com serviços de front-end, back-end e banco organizados em um ambiente reproduzível.",
    challenge:
      "Fazer diferentes partes da aplicação subirem e se comunicarem de forma consistente.",
    solution:
      "Orquestração local com Docker Compose e PostgreSQL, aproximando o projeto de uma rotina real de entrega e infraestrutura.",
    stack: ["Docker Compose", "PostgreSQL", "Front-end", "Back-end"],
    tone: "violet",
    status: "Laboratório DevOps",
  },
  {
    id: "imoveis",
    index: "05",
    title: "Portal de Apartamentos",
    category: "Front-end",
    short: "Vitrine digital para descoberta de imóveis.",
    description:
      "Site de apresentação de apartamentos, estruturado para facilitar a exploração de opções e destacar informações relevantes.",
    challenge:
      "Exibir diferentes imóveis sem perder legibilidade, ritmo visual e facilidade de navegação.",
    solution:
      "Experiência web responsiva baseada em cards, hierarquia de conteúdo e navegação direta.",
    stack: ["HTML", "CSS", "JavaScript", "Responsive UI"],
    tone: "mint",
    status: "Projeto web",
  },
  {
    id: "qaoa",
    index: "06",
    title: "QAOA para Max-Cut",
    category: "Pesquisa aplicada",
    short: "Computação quântica aplicada à otimização.",
    description:
      "Exploração prática do algoritmo QAOA para o problema Max-Cut, conectando fundamentos de otimização a circuitos quânticos.",
    challenge:
      "Traduzir um problema combinatório em uma formulação adequada para experimentação com computação quântica.",
    solution:
      "Implementação e testes em Python com Qiskit, usando o projeto como espaço de aprendizado técnico e análise de resultados.",
    stack: ["Python", "Qiskit", "QAOA", "Otimização"],
    tone: "indigo",
    status: "Estudo técnico",
  },
];

const filters = ["Todos", "Full stack", "Front-end", "DevOps", "Pesquisa aplicada"];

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

function ProjectVisual({ project, large = false }) {
  return (
    <div className={`project-visual ${project.tone} ${large ? "large" : ""}`}>
      <div className="visual-grid" />
      {project.id === "weatherapp" && (
        <div className="weather-widget">
          <span>Recife</span>
          <strong>28°</strong>
          <small>Parcialmente nublado</small>
          <div className="weather-line"><i /><i /><i /><i /><i /></div>
        </div>
      )}
      {project.id === "reservas" && (
        <div className="booking-widget">
          <span>Disponibilidade</span>
          <div className="seats"><i /><i /><i className="on" /><i /><i className="on" /><i /></div>
          <strong>19:30</strong>
        </div>
      )}
      {project.id === "psicologa" && (
        <div className="calm-widget">
          <span>Escuta. Cuidado. Presença.</span>
          <div className="calm-orbit"><i /></div>
          <strong>Um espaço para você.</strong>
        </div>
      )}
      {project.id === "blogpro" && (
        <div className="docker-widget">
          <span>compose up</span>
          <div><i>WEB</i><b>→</b><i>API</i><b>→</b><i>DB</i></div>
          <small>3 serviços conectados</small>
        </div>
      )}
      {project.id === "imoveis" && (
        <div className="building-widget">
          <i /><i /><i /><i /><i /><i /><i /><i /><i />
          <strong>Encontre seu próximo espaço.</strong>
        </div>
      )}
      {project.id === "qaoa" && (
        <div className="quantum-widget">
          <div className="nodes"><i /><i /><i /><i /><i /></div>
          <span>Max-Cut</span>
          <strong>QAOA</strong>
        </div>
      )}
      <span className="visual-index">{project.index}</span>
    </div>
  );
}

export default function Home() {
  const [filter, setFilter] = useState("Todos");
  const [selected, setSelected] = useState(null);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = selected ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  const visibleProjects = useMemo(() => {
    if (filter === "Todos") return projects;
    if (filter === "Full stack") return projects.filter((p) => p.category === "Full stack" || p.category === "Aplicação web");
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <main>
      <header className="nav shell">
        <a className="brand" href="#inicio" aria-label="Início">
          GG<span>.</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#projetos">Projetos</a>
          <a href="#perfil">Perfil</a>
          <button className="theme-button" onClick={() => setDark((value) => !value)} aria-label="Alternar tema">
            <ThemeIcon dark={dark} />
          </button>
        </nav>
      </header>

      <section className="hero shell" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><i /> Ciência da Computação · DevOps em formação</div>
          <h1>Software útil começa com <em>clareza.</em></h1>
          <p>
            Sou Guilherme Gordilho, desenvolvedor e pós-graduando em DevOps. Transformo ideias em interfaces responsivas, integrações e projetos que unem experiência do usuário e base técnica.
          </p>
          <a className="primary-button" href="#projetos">
            Explorar projetos <ArrowIcon />
          </a>
        </div>
        <div className="hero-side" aria-label="Resumo profissional">
          <div className="hero-monogram">G</div>
          <div className="hero-stats">
            <div><strong>06</strong><span>projetos em destaque</span></div>
            <div><strong>04</strong><span>frentes técnicas</span></div>
          </div>
          <div className="status-pill"><i /> Aberto a oportunidades</div>
        </div>
        <div className="scroll-note"><span>Role para explorar</span><i /></div>
      </section>

      <section className="projects-section shell" id="projetos">
        <div className="section-heading">
          <div>
            <span className="section-number">01 / PROJETOS</span>
            <h2>Trabalhos selecionados</h2>
          </div>
          <p>Projetos acadêmicos e práticos que mostram como penso, construo e aprendo.</p>
        </div>

        <div className="filters" role="group" aria-label="Filtrar projetos">
          {filters.map((item) => (
            <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>
              {item}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <ProjectVisual project={project} />
              <div className="project-info">
                <div className="project-meta"><span>{project.category}</span><small>{project.status}</small></div>
                <h3>{project.title}</h3>
                <p>{project.short}</p>
                <button onClick={() => setSelected(project)} aria-label={`Ver detalhes de ${project.title}`}>
                  Ver detalhes <ArrowIcon />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-section" id="perfil">
        <div className="shell profile-grid">
          <div>
            <span className="section-number">02 / PERFIL</span>
            <h2>Aprender, construir e melhorar — nessa ordem, sempre em movimento.</h2>
          </div>
          <div className="profile-copy">
            <p>
              Graduado em Ciência da Computação e atualmente cursando pós-graduação em DevOps na CESAR School. Minha trajetória passa por desenvolvimento web, análise de dados e estudos de infraestrutura, sempre com atenção a soluções compreensíveis e bem organizadas.
            </p>
            <p>
              Busco oportunidades para aplicar essa base em equipe, aprofundar competências e contribuir com produtos que resolvam problemas reais.
            </p>
            <div className="skill-cloud" aria-label="Competências">
              {["JavaScript", "TypeScript", "Python", "SQL", "Git & GitHub", "Docker", "AWS", "Firebase", "Java", "Angular"].map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </div>
          <div className="availability-card">
            <span>PRÓXIMO PASSO</span>
            <strong>Vamos construir algo que faça sentido.</strong>
            <p>Disponível para oportunidades em desenvolvimento de software, DevOps, dados e suporte técnico.</p>
            <a href="#projetos">Revisitar projetos <ArrowIcon /></a>
          </div>
        </div>
        <footer className="shell">
          <span>© {new Date().getFullYear()} Guilherme Gordilho</span>
          <span>Recife, PE · Brasil</span>
          <a href="#inicio">Voltar ao topo ↑</a>
        </footer>
      </section>

      {selected && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSelected(null)}>
          <article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Fechar detalhes">
              <CloseIcon />
            </button>
            <ProjectVisual project={selected} large />
            <div className="modal-content">
              <span className="section-number">{selected.index} / {selected.category.toUpperCase()}</span>
              <h2 id="modal-title">{selected.title}</h2>
              <p className="modal-lead">{selected.description}</p>
              <div className="modal-details">
                <div><span>DESAFIO</span><p>{selected.challenge}</p></div>
                <div><span>SOLUÇÃO</span><p>{selected.solution}</p></div>
              </div>
              <div className="modal-stack">{selected.stack.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          </article>
        </div>
      )}
    </main>
  );
}
