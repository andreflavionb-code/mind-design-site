import { useEffect, useRef } from "react";
import {
  ArrowRight,
  Award,
  BrainCircuit,
  BookOpen,
  Check,
  CircuitBoard,
  Clock3,
  LockKeyhole,
  ShieldCheck,
  Target,
} from "lucide-react";

const crop = (name: string) => `/assets/crops/${name}`;

const storyChapters = [
  {
    number: "01",
    image: crop("scene-c02.png"),
    title: "Era domingo à noite.",
    lead: "O nome apareceu na tela. Você já sabia onde aquilo terminava.",
    accent: "Mesmo assim, respondeu.",
    text: "O MIND DESIGN começa exatamente nesse ponto: onde o impulso parece escolha, mas na verdade é um padrão automatizado buscando alívio.",
  },
  {
    number: "02",
    image: crop("scene-c03.png"),
    title: "A mente acende quando deveria descansar.",
    lead: "Pensamentos em loop. Corpo em alerta. Uma conversa interna que não desliga.",
    accent: "Não é drama. É circuito.",
    text: "Você aprende a ler o ciclo inteiro: gatilho, pensamento, emoção, ação e consequência. Sem culpa. Com precisão.",
  },
  {
    number: "03",
    image: crop("scene-c04.png"),
    title: "O rosto muda. O padrão continua.",
    lead: "A história parece nova, mas a sensação é familiar demais.",
    accent: "Isso tem arquitetura.",
    text: "O método mostra como crenças centrais conduzem escolhas afetivas e como redesenhar a resposta antes da repetição assumir o comando.",
  },
  {
    number: "04",
    image: crop("scene-c05.png"),
    title: "Você sabe que faz mal.",
    lead: "Mas saber não basta quando o corpo aprendeu a buscar o mesmo lugar.",
    accent: "Mudança real precisa de treino.",
    text: "A proposta não é inspirar por alguns dias. É construir uma nova rota cognitiva, praticável, escrita e sustentada.",
  },
];

const modules = [
  {
    number: "01",
    image: crop("v4_aula1.png"),
    title: "Por Que Você Volta",
    subtitle: "O piloto automático emocional",
    text: "Você identifica o que acontece antes da recaída: o gatilho, a promessa de alívio e o ponto exato em que a consciência perde espaço. Inclui ebook e caderno de atividades do módulo 1.",
    bullets: ["força de vontade e esgotamento", "gatilhos internos e externos", "mapa do impulso", "primeira interrupção do ciclo", "ebook e caderno de atividades"],
  },
  {
    number: "02",
    image: crop("v4_aula2.png"),
    title: "A Origem do Vínculo",
    subtitle: "O mapa afetivo que escolhe por você",
    text: "Você entende como experiências, crenças e carências constroem familiaridade com relações que drenam sua clareza. Inclui ebook e caderno de atividades do módulo 2.",
    bullets: ["crenças centrais", "linha do tempo afetiva", "intensidade versus segurança", "padrões aprendidos sem culpa", "ebook e caderno de atividades"],
  },
  {
    number: "03",
    image: crop("v4_aula3.png"),
    title: "A Análise Funcional",
    subtitle: "O loop desenhado com precisão",
    text: "Você transforma confusão em diagrama: pensamento, emoção, comportamento e consequência deixam de ser ruído e viram mapa. Inclui ebook e caderno de atividades do módulo 3.",
    bullets: ["pensamentos automáticos", "emoção e ação", "reforço do ciclo", "intervenções práticas", "ebook e caderno de atividades"],
  },
  {
    number: "04",
    image: crop("v4_aula4.png"),
    title: "A Nova Arquitetura",
    subtitle: "Instalar uma resposta diferente",
    text: "Você estrutura um plano de resposta para sustentar mudança quando o antigo padrão tentar voltar com força. Inclui ebook e caderno de atividades do módulo 4.",
    bullets: ["reestruturação cognitiva", "novo protocolo de decisão", "rituais de manutenção", "plano escrito e datado", "ebook e caderno de atividades"],
  },
];

const audience = [
  "repete escolhas afetivas mesmo reconhecendo o prejuízo",
  "quer profundidade sem linguagem rasa",
  "precisa transformar consciência em ação concreta",
  "busca método, estrutura e acompanhamento prático",
];

const offerItems = [
  "4 módulos ao vivo",
  "4 ebooks e cadernos de atividades",
  "6 meses de acesso às gravações",
  "plano prático de redesenho de padrões",
  "garantia incondicional de 7 dias",
];

function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const revealVisibleElements = () => {
      elements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
          element.classList.add("is-visible");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -10% 0px" },
    );

    elements.forEach((element) => {
      if (!element.classList.contains("is-visible")) {
        observer.observe(element);
      }
    });
    window.setTimeout(revealVisibleElements, 80);
    window.addEventListener("hashchange", revealVisibleElements);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", revealVisibleElements);
    };
  }, []);
}

function NeuralCanvas({ tone = "gold" }: { tone?: "gold" | "blue" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const color = tone === "blue" ? "80, 176, 255" : "200, 146, 42";
    let animation = 0;
    let frame = 0;

    const points = Array.from({ length: 58 }, (_, index) => ({
      x: (index * 173) % 1200,
      y: (index * 97) % 760,
      vx: ((index % 6) - 2.5) * 0.12,
      vy: ((index % 7) - 3) * 0.09,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(rect.width * ratio));
      canvas.height = Math.max(1, Math.floor(rect.height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      context.clearRect(0, 0, rect.width, rect.height);

      if (!reducedMotion) {
        points.forEach((point) => {
          point.x += point.vx;
          point.y += point.vy;

          if (point.x < -20) point.x = rect.width + 20;
          if (point.x > rect.width + 20) point.x = -20;
          if (point.y < -20) point.y = rect.height + 20;
          if (point.y > rect.height + 20) point.y = -20;
        });
      }

      for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
          const a = points[i];
          const b = points[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);

          if (distance < 136) {
            const alpha = Math.max(0, 0.18 - distance / 980);
            context.strokeStyle = `rgba(${color}, ${alpha})`;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        }
      }

      points.forEach((point, index) => {
        const pulse = reducedMotion ? 0.45 : 0.34 + Math.sin(frame / 28 + index) * 0.15;
        context.fillStyle = `rgba(${color}, ${pulse})`;
        context.beginPath();
        context.arc(point.x, point.y, 1.5, 0, Math.PI * 2);
        context.fill();
      });

      frame += 1;
      animation = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(animation);
      window.removeEventListener("resize", resize);
    };
  }, [tone]);

  return <canvas className="neural-canvas" ref={canvasRef} aria-hidden="true" />;
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="MIND DESIGN">
        <span className="brand-symbol">MD</span>
        <span className="brand-name">
          MIND <strong>DESIGN</strong>
        </span>
      </a>
      <nav className="desktop-nav" aria-label="Navegação principal">
        <a href="#autoridade">Criador do método</a>
        <a href="#metodo">Método</a>
        <a href="#modulos">Módulos</a>
        <a href="#para-quem">Para quem é</a>
      </nav>
      <a className="nav-action" href="#checkout">
        Entrar
        <ArrowRight size={16} />
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-section">
      <NeuralCanvas tone="blue" />
      <div className="circuit-field" aria-hidden="true" />
      <div className="hero-shell">
        <div className="hero-copy">
          <h1 data-reveal>
            <span>MIND</span>
            <strong>DESIGN</strong>
          </h1>
          <p className="hero-line" data-reveal>
            Redesenhe os padrões cognitivos e emocionais que decidem por você antes da sua
            consciência entrar em cena.
          </p>
          <div className="hero-actions" data-reveal>
            <a className="primary-button" href="#checkout">
              Quero participar
              <ArrowRight size={18} />
            </a>
            <a className="quiet-link" href="#story">
              Entender o método
            </a>
          </div>
          <div className="hero-proof" data-reveal>
            <span>
              <BrainCircuit size={20} />
              TCC aplicada
            </span>
            <span>
              <CircuitBoard size={20} />
              Neurociência prática
            </span>
            <span>
              <Target size={20} />
              Protocolo estruturado
            </span>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true" data-reveal>
          <img src={crop("module-01.png")} alt="" />
          <div className="scan-line" />
        </div>
      </div>
    </section>
  );
}

function StoryChapter({ chapter, index }: { chapter: (typeof storyChapters)[number]; index: number }) {
  return (
    <article className={`story-chapter ${index % 2 === 1 ? "is-reverse" : ""}`} data-reveal>
      <div className="story-media">
        <img src={chapter.image} alt="" loading="lazy" />
      </div>
      <div className="story-copy">
        <span className="section-number">{chapter.number}</span>
        <h2>{chapter.title}</h2>
        <p className="story-lead">{chapter.lead}</p>
        <p className="story-accent">{chapter.accent}</p>
        <p className="story-text">{chapter.text}</p>
      </div>
    </article>
  );
}

function Story() {
  return (
    <section id="story" className="story-section">
      <div className="section-intro" data-reveal>
        <p>História</p>
        <h2>O padrão não começa quando você age. Ele começa antes.</h2>
      </div>
      {storyChapters.map((chapter, index) => (
        <StoryChapter key={chapter.number} chapter={chapter} index={index} />
      ))}
    </section>
  );
}

function Method() {
  const steps = [
    ["01", "Ver", "identificar o circuito real por trás da repetição"],
    ["02", "Interromper", "criar espaço entre gatilho, emoção e resposta"],
    ["03", "Redesenhar", "instalar uma nova rota de decisão e manutenção"],
  ];

  return (
    <section id="metodo" className="method-section">
      <NeuralCanvas />
      <div className="method-copy" data-reveal>
        <p>Método</p>
        <h2>Não é uma promessa emocional. É um protocolo de mudança.</h2>
        <p>
          O MIND DESIGN combina terapia cognitivo-comportamental, neurociência aplicada e análise
          funcional para transformar padrão invisível em ação treinável.
        </p>
      </div>
      <div className="method-steps" data-reveal>
        {steps.map(([number, title, text]) => (
          <article key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ModuleFrame({ module, index }: { module: (typeof modules)[number]; index: number }) {
  return (
    <article className={`module-frame ${index % 2 === 1 ? "is-reverse" : ""}`} data-reveal>
      <div className="module-visual" aria-hidden="true">
        <img src={module.image} alt="" loading="lazy" />
      </div>
      <div className="module-copy">
        <p>Módulo {module.number}</p>
        <h3>{module.title}</h3>
        <strong>{module.subtitle}</strong>
        <span className="module-rule" />
        <p>{module.text}</p>
        <ul>
          {module.bullets.map((bullet) => (
            <li key={bullet}>
              <Check size={18} />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
      <span className="module-watermark">{module.number}</span>
    </article>
  );
}

function Modules() {
  return (
    <section id="modulos" className="modules-section">
      <div className="section-intro" data-reveal>
        <p>Conteúdo</p>
        <h2>Um módulo por quadro. Clareza, ritmo e profundidade.</h2>
      </div>
      {modules.map((module, index) => (
        <ModuleFrame key={module.number} module={module} index={index} />
      ))}
    </section>
  );
}

function Audience() {
  return (
    <section id="para-quem" className="audience-section">
      <div className="audience-media" aria-hidden="true">
        <img src={crop("scene-c01.png")} alt="" loading="lazy" />
      </div>
      <div className="audience-copy" data-reveal>
        <p>Para quem é</p>
        <h2>Para quem está pronto para parar de negociar com o mesmo ciclo.</h2>
        <div className="narrative-list">
          {audience.map((item, index) => (
            <span key={item} style={{ transitionDelay: `${index * 120}ms` }}>
              <Check size={18} />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Authority() {
  const credentials = [
    ["+20.000 horas", "de consultório e prática clínica"],
    ["14 certificações internacionais", "incluindo Beck Institute, EUA"],
    ["10 livros publicados", "com 3 bestsellers"],
    ["Especialização internacional", "em Terapia Cognitivo-Comportamental"],
  ];

  return (
    <section id="autoridade" className="authority-section">
      <div className="authority-portrait" data-reveal>
        <img src={crop("andre-portrait.png")} alt="André Barbosa, psicólogo clínico" loading="lazy" />
      </div>
      <div className="authority-copy" data-reveal>
        <p>Quem conduz</p>
        <h2>André Barbosa</h2>
        <strong>Psicólogo clínico, autor e criador do MIND DESIGN</strong>
        <p>
          O MIND DESIGN nasce de uma trajetória clínica extensa, construída em consultório,
          formação internacional e produção intelectual. O que levou décadas para estruturar,
          você acessa em quatro encontros com método, direção e aplicação prática.
        </p>
        <div className="credential-rail">
          {credentials.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className="authority-callout">
          O que levou décadas para construir, <span>você acessa em 4 módulos.</span>
        </p>
        <div className="authority-strip" aria-label="Diferenciais do método">
          <span>
            <Clock3 size={22} />
            +20.000h de consultório
          </span>
          <span>
            <Award size={22} />
            14 certificações internacionais
          </span>
          <span>
            <BookOpen size={22} />
            10 livros publicados
          </span>
        </div>
      </div>
    </section>
  );
}

function Checkout() {
  return (
    <section id="checkout" className="checkout-section">
      <div className="checkout-copy" data-reveal>
        <p>Inscrição</p>
        <h2>Entre no MIND DESIGN e comece a redesenhar sua resposta ao padrão.</h2>
        <ul>
          {offerItems.map((item) => (
            <li key={item}>
              <Check size={18} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="investment" data-reveal>
        <span>Investimento</span>
        <div className="price">
          <small>R$</small>
          <strong>799</strong>
          <small>,00</small>
        </div>
        <p>à vista ou parcelado no cartão</p>
        <a className="primary-button" href="#" aria-label="Garantir acesso ao MIND DESIGN">
          Garantir meu acesso
          <ArrowRight size={18} />
        </a>
        <div className="checkout-trust">
          <span>
            <LockKeyhole size={17} />
            pagamento seguro
          </span>
          <span>
            <ShieldCheck size={17} />
            garantia incondicional
          </span>
        </div>
      </div>
    </section>
  );
}

function App() {
  useReveal();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Story />
        <Method />
        <Modules />
        <Audience />
        <Authority />
        <Checkout />
      </main>
    </>
  );
}

export default App;