import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CDN = {
  andre: "https://d2xsxph8kpxj0f.cloudfront.net/97461026/AaivLspGV5kr4fDRQnNVta/andre_quem_6055c66d.png",
  aula1: "https://d2xsxph8kpxj0f.cloudfront.net/97461026/AaivLspGV5kr4fDRQnNVta/aula1_cd1e4024.png",
  aula2: "https://d2xsxph8kpxj0f.cloudfront.net/97461026/AaivLspGV5kr4fDRQnNVta/aula2_4a0db17b.png",
  aula3: "https://d2xsxph8kpxj0f.cloudfront.net/97461026/AaivLspGV5kr4fDRQnNVta/aula3_a0f286c4.png",
  aula4: "https://d2xsxph8kpxj0f.cloudfront.net/97461026/AaivLspGV5kr4fDRQnNVta/aula4_d81dc210.png",
  c01: "https://d2xsxph8kpxj0f.cloudfront.net/97461026/AaivLspGV5kr4fDRQnNVta/c01_856ddc33.png",
  c02: "https://d2xsxph8kpxj0f.cloudfront.net/97461026/AaivLspGV5kr4fDRQnNVta/c02_4b0fd63e.png",
  c03: "https://d2xsxph8kpxj0f.cloudfront.net/97461026/AaivLspGV5kr4fDRQnNVta/c03_b32820b4.png",
  c04: "https://d2xsxph8kpxj0f.cloudfront.net/97461026/AaivLspGV5kr4fDRQnNVta/c04_26fceae3.png",
  c05: "https://d2xsxph8kpxj0f.cloudfront.net/97461026/AaivLspGV5kr4fDRQnNVta/c05_7fec851c.png",
  c08: "https://d2xsxph8kpxj0f.cloudfront.net/97461026/AaivLspGV5kr4fDRQnNVta/c08_6be4fd9d.png",
};

function FloatingParticles() {
  useEffect(() => {
    const c = document.getElementById("fp-container");
    if (!c) return;
    const make = () => {
      const p = document.createElement("div");
      const x = Math.random() * 100;
      const d = 10 + Math.random() * 15;
      const s = 1 + Math.random() * 2;
      p.style.cssText = `position:absolute;left:${x}%;bottom:-10px;width:${s}px;height:${s}px;background:#C8922A;border-radius:50%;opacity:0;animation:particleFloat ${d}s linear infinite;animation-delay:${Math.random() * 3}s;pointer-events:none;`;
      c.appendChild(p);
      setTimeout(() => p.remove(), (d + 5) * 1000);
    };
    const iv = setInterval(make, 1500);
    for (let i = 0; i < 8; i++) setTimeout(make, i * 500);
    return () => clearInterval(iv);
  }, []);
  return <div id="fp-container" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999, overflow: "hidden" }} />;
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 10000,
      padding: scrolled ? "0.7rem 2rem" : "1.2rem 2rem",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      transition: "all 0.4s ease",
      background: scrolled ? "rgba(0,0,0,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(200,146,42,0.2)" : "1px solid transparent",
    }}>
      <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.3rem" }}>
        <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "1.5rem", color: "#fff" }}>MIND</span>
        <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "1.5rem", color: "#C8922A" }}>DESIGN</span>
      </a>
      <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
        <a href="#sobre" style={{ fontFamily: "'Barlow', sans-serif", color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, transition: "color 0.3s" }} onMouseEnter={e => (e.currentTarget.style.color = "#C8922A")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}>O Idealizador</a>
        <a href="#modulos" style={{ fontFamily: "'Barlow', sans-serif", color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, transition: "color 0.3s" }} onMouseEnter={e => (e.currentTarget.style.color = "#C8922A")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}>Módulos</a>
        <a href="#cta" style={{ background: "linear-gradient(135deg, #C8922A, #E8B84D)", color: "#000", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.7rem 1.8rem", borderRadius: "2px", textDecoration: "none", transition: "transform 0.2s, box-shadow 0.2s", boxShadow: "0 4px 15px rgba(200,146,42,0.3)" }} onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(200,146,42,0.5)"; }} onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 15px rgba(200,146,42,0.3)"; }}>GARANTIR VAGA</a>
      </div>
    </nav>
  );
}

function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(ref.current.querySelectorAll("[data-anim]"), { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "power3.out", delay: 0.5 });
  }, []);
  return (
    <section ref={ref} style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "8rem 2rem 5rem", background: "#000", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "700px", height: "700px", background: "radial-gradient(circle, rgba(200,146,42,0.06) 0%, transparent 70%)", animation: "floatGlow 6s ease-in-out infinite", pointerEvents: "none" }} />
      <p data-anim style={{ fontFamily: "'Barlow', sans-serif", letterSpacing: "0.3em", textTransform: "uppercase", fontSize: "0.75rem", color: "#C8922A", marginBottom: "2.5rem", fontWeight: 600 }}>MÉTODO DE REDESENHO DE PADRÕES</p>
      <h1 data-anim style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(5rem, 13vw, 11rem)", lineHeight: 0.85, margin: 0, color: "#fff" }}>MIND</h1>
      <h1 data-anim className="gold-shimmer" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(5rem, 13vw, 11rem)", lineHeight: 0.85, margin: 0 }}>DESIGN</h1>
      <div data-anim style={{ width: "80px", height: "3px", background: "#C8922A", margin: "2.5rem 0" }} />
      <p data-anim style={{ maxWidth: "600px", fontSize: "1.15rem", lineHeight: 1.75, color: "rgba(255,255,255,0.9)", fontFamily: "'Barlow', sans-serif" }}>
        O método que usa a <strong style={{ color: "#fff" }}>terapia cognitivo-comportamental</strong> para reprogramar os padrões que sabotam sua vida — com <strong style={{ color: "#C8922A" }}>precisão</strong>, <strong style={{ color: "#C8922A" }}>profundidade</strong> e <strong style={{ color: "#C8922A" }}>aplicação prática</strong>.
      </p>
      <a data-anim href="#cta" className="btn-gold" style={{ marginTop: "3rem" }}>QUERO PARTICIPAR</a>
      <div style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", opacity: 0.4 }}>
        <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>Descubra</span>
        <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, rgba(200,146,42,0.6), transparent)" }} />
      </div>
    </section>
  );
}

const STORIES = [
  {
    img: CDN.c01,
    tagline: "VOCÊ JÁ PASSOU POR ISSO?",
    headline: "Era domingo à noite.",
    subline: "O celular estava na mão. O nome dele apareceu. Você jurou que não ia responder.",
    emphasis: "Respondeu.",
    body: "Não é falta de vontade. É um padrão automático gravado no seu cérebro. Enquanto você não redesenhar esse circuito, ele vai continuar se repetindo.",
  },
  {
    img: CDN.c02,
    tagline: "ENTENDA O QUE ACONTECE",
    headline: "São 2h da manhã.",
    subline: "Você não consegue desligar o cérebro. Pensamentos em loop. Coração acelerado.",
    emphasis: "Sem motivo aparente.",
    body: "Seu sistema nervoso está preso num ciclo de hipervigilância. Isso tem nome, tem causa — e tem solução. Não é ansiedade genérica. É um esquema cognitivo ativado.",
  },
  {
    img: CDN.c03,
    tagline: "VOCÊ JÁ SE PERGUNTOU",
    headline: "Por que eu sempre me apaixono pela mesma pessoa?",
    subline: "O rosto muda. O padrão não.",
    emphasis: "Isso não é azar. É um esquema cognitivo.",
    body: "Você atrai e é atraído pelo mesmo perfil porque existe um mapa mental formado na infância que determina suas escolhas — sem que você perceba.",
  },
  {
    img: CDN.c04,
    tagline: "SEJA HONESTO CONTIGO",
    headline: "Você sabe que faz mal.",
    subline: "Mas não consegue sair.",
    emphasis: "Não é fraqueza. É neurobiologia.",
    body: "Seu cérebro foi sequestrado por um padrão de recompensa disfuncional. A boa notícia: padrões podem ser redesenhados. É exatamente isso que o MIND DESIGN ensina.",
  },
];

function StoryCard({ story, index }: { story: typeof STORIES[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(ref.current.querySelector(".story-art"), { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 75%" } });
    gsap.fromTo(ref.current.querySelectorAll(".story-text > *"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 65%" } });
  }, []);
  const isEven = index % 2 === 0;
  return (
    <div ref={ref} style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", minHeight: "100vh", background: "#000" }}>
      <div className="story-art" style={{ flex: "1 1 45%", minWidth: "320px", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", order: isEven ? 0 : 1 }}>
        <img src={story.img} alt="" style={{ width: "100%", maxWidth: "500px", height: "auto", borderRadius: "4px", boxShadow: "0 20px 80px rgba(200,146,42,0.12)", transition: "transform 0.5s ease" }} onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.03)")} onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")} />
      </div>
      <div className="story-text" style={{ flex: "1 1 45%", minWidth: "320px", display: "flex", flexDirection: "column", justifyContent: "center", padding: "4rem 3rem", order: isEven ? 1 : 0 }}>
        <p style={{ fontFamily: "'Barlow', sans-serif", letterSpacing: "0.25em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C8922A", marginBottom: "1.5rem", fontWeight: 600 }}>{story.tagline}</p>
        <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 3.2rem)", lineHeight: 1.05, color: "#fff", margin: "0 0 0.5rem" }}>{story.headline}</h2>
        <p style={{ fontSize: "1.2rem", lineHeight: 1.5, color: "rgba(255,255,255,0.85)", margin: "0 0 0.5rem", fontFamily: "'Barlow', sans-serif" }}>{story.subline}</p>
        <p style={{ fontSize: "1.4rem", fontWeight: 700, color: "#C8922A", margin: "0.5rem 0 1.5rem", fontFamily: "'Barlow Condensed', sans-serif" }}>{story.emphasis}</p>
        <div style={{ width: "40px", height: "2px", background: "#C8922A", marginBottom: "1.5rem" }} />
        <p style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "rgba(255,255,255,0.8)", maxWidth: "480px", fontFamily: "'Barlow', sans-serif" }}>{story.body}</p>
      </div>
    </div>
  );
}

function StorytellingSection() {
  return (
    <section style={{ background: "#000" }}>
      {STORIES.map((story, i) => <StoryCard key={i} story={story} index={i} />)}
    </section>
  );
}

function MethodSection() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(ref.current.querySelectorAll("[data-anim]"), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 70%" } });
  }, []);
  return (
    <section ref={ref} style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(200,146,42,0.03) 0%, transparent 50%), #000", padding: "10rem 2rem", textAlign: "center", position: "relative" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(200,146,42,0.04) 0%, transparent 70%)", animation: "floatGlow 6s ease-in-out infinite", pointerEvents: "none" }} />
      <p data-anim style={{ fontFamily: "'Barlow', sans-serif", letterSpacing: "0.3em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C8922A", marginBottom: "2rem", fontWeight: 600 }}>O MÉTODO</p>
      <h2 data-anim style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(3rem, 6vw, 5rem)", color: "#fff", lineHeight: 1.05, margin: "0 auto 0.5rem", maxWidth: "900px" }}>REDESENHAR PADRÕES</h2>
      <h2 data-anim className="gold-shimmer" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(3rem, 6vw, 5rem)", lineHeight: 1.05, margin: "0 auto 2rem", maxWidth: "900px" }}>É UMA CIÊNCIA.</h2>
      <div data-anim style={{ width: "60px", height: "2px", background: "#C8922A", margin: "2rem auto 3rem" }} />
      <p data-anim style={{ maxWidth: "650px", margin: "0 auto", fontSize: "1.15rem", lineHeight: 1.9, color: "rgba(255,255,255,0.9)", fontFamily: "'Barlow', sans-serif" }}>
        MIND DESIGN combina <strong style={{ color: "#C8922A" }}>neurociência aplicada</strong>, <strong style={{ color: "#C8922A" }}>terapia cognitivo-comportamental</strong> e <strong style={{ color: "#C8922A" }}>redesenho de esquemas</strong> para criar mudanças reais e duradouras. Não é autoajuda. Não é motivação. É ciência aplicada à sua vida.
      </p>
      <p data-anim style={{ marginTop: "3rem", color: "#C8922A", fontSize: "1.1rem", fontFamily: "'Barlow', sans-serif", fontStyle: "italic" }}>"Redesenhar padrões é a habilidade mais valiosa do século XXI."</p>
      <div data-anim style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "2rem", maxWidth: "800px", margin: "4rem auto 0" }}>
        {[{ num: "4", label: "Módulos" }, { num: "8", label: "Semanas" }, { num: "100%", label: "Online" }, { num: "15d", label: "Garantia" }].map((s, i) => (
          <div key={i} style={{ textAlign: "center", padding: "2rem 1rem", border: "1px solid rgba(200,146,42,0.15)", borderRadius: "4px", background: "rgba(200,146,42,0.03)", transition: "all 0.3s ease" }} onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(200,146,42,0.4)"; e.currentTarget.style.background = "rgba(200,146,42,0.06)"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(200,146,42,0.15)"; e.currentTarget.style.background = "rgba(200,146,42,0.03)"; }}>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "3rem", color: "#C8922A", display: "block", lineHeight: 1 }}>{s.num}</span>
            <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const MODULES = [
  { img: CDN.aula1, num: "01", title: "MAPEANDO O CAOS", subtitle: "Por Que Você Volta", desc: "Identifique os esquemas cognitivos que controlam suas reações automáticas. Entenda por que a força de vontade não funciona e mapeie seus gatilhos.", highlight: "Gatilhos mapeados. Padrões identificados." },
  { img: CDN.aula2, num: "02", title: "A ANATOMIA DO PADRÃO", subtitle: "A Origem do Vínculo", desc: "Entenda como os padrões se formam e se perpetuam. As três crenças centrais sobre amor. A linha do tempo afetiva. Neurociência sem jargão.", highlight: "A raiz revelada. O mapa desenhado." },
  { img: CDN.aula3, num: "03", title: "O REDESENHO", subtitle: "O Loop — A Análise Funcional", desc: "Reestruturação cognitiva aplicada ao seu padrão específico. Gatilhos externos, internos e do corpo. O ciclo completo desenhado no papel.", highlight: "O loop quebrado. A cognição reescrita." },
  { img: CDN.aula4, num: "04", title: "A NOVA ARQUITETURA", subtitle: "Quebrar o Padrão e Instalar um Novo", desc: "Consolide os novos padrões. Mudança que dura é estrutura, não força de vontade. Seu plano escrito, datado e assinado.", highlight: "Nova arquitetura instalada. Para sempre." },
];

function ModulesSection() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => setActive(p => (p + 1) % MODULES.length), 6000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const handleClick = useCallback((i: number) => {
    setActive(i);
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = setInterval(() => setActive(p => (p + 1) % MODULES.length), 6000); }
  }, []);

  useEffect(() => {
    if (!contentRef.current) return;
    gsap.fromTo(contentRef.current.children, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power2.out" });
  }, [active]);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(sectionRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8, scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } });
  }, []);

  const mod = MODULES[active];
  return (
    <section ref={sectionRef} id="modulos" style={{ background: "#000", padding: "8rem 2rem", position: "relative" }}>
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <p style={{ fontFamily: "'Barlow', sans-serif", letterSpacing: "0.3em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C8922A", marginBottom: "1.5rem", fontWeight: 600 }}>CONTEÚDO</p>
        <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(2.5rem, 5vw, 3.5rem)", color: "#fff", lineHeight: 1.05, margin: "0 0 0.3rem" }}>4 MÓDULOS.</h2>
        <h2 className="gold-shimmer" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(2.5rem, 5vw, 3.5rem)", lineHeight: 1.05 }}>UMA TRANSFORMAÇÃO.</h2>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginBottom: "3rem", flexWrap: "wrap" }}>
        {MODULES.map((m, i) => (
          <button key={i} onClick={() => handleClick(i)} style={{ background: active === i ? "linear-gradient(135deg, #C8922A, #E8B84D)" : "rgba(255,255,255,0.04)", color: active === i ? "#000" : "rgba(255,255,255,0.5)", border: active === i ? "1px solid #C8922A" : "1px solid rgba(255,255,255,0.08)", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "0.9rem", padding: "0.8rem 1.5rem", cursor: "pointer", borderRadius: "2px", transition: "all 0.3s ease", letterSpacing: "0.05em" }}>{m.num} — {m.title}</button>
        ))}
      </div>
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", gap: "3rem", alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 380px", maxWidth: "460px", borderRadius: "4px", overflow: "hidden", boxShadow: "0 20px 60px rgba(200,146,42,0.15), 0 0 0 1px rgba(200,146,42,0.1)", transition: "transform 0.5s ease" }} onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")} onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}>
          <img src={mod.img} alt={`Módulo ${mod.num}`} style={{ width: "100%", height: "auto", display: "block" }} />
        </div>
        <div ref={contentRef} style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", justifyContent: "center", padding: "1rem 0" }}>
          <p style={{ fontFamily: "'Barlow', sans-serif", letterSpacing: "0.25em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C8922A", marginBottom: "1rem", fontWeight: 600 }}>MÓDULO {mod.num}</p>
          <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#fff", margin: "0 0 0.5rem", lineHeight: 1.1 }}>{mod.title}</h3>
          <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 400, fontStyle: "italic", fontSize: "1.1rem", color: "#C8922A", margin: "0 0 1.5rem" }}>{mod.subtitle}</p>
          <div style={{ width: "40px", height: "2px", background: "#C8922A", marginBottom: "1.5rem" }} />
          <p style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "rgba(255,255,255,0.85)", fontFamily: "'Barlow', sans-serif", marginBottom: "2rem" }}>{mod.desc}</p>
          <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "1.3rem", color: "#C8922A", borderLeft: "3px solid #C8922A", paddingLeft: "1rem" }}>{mod.highlight}</p>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", marginTop: "3rem" }}>
        {MODULES.map((_, i) => <div key={i} onClick={() => handleClick(i)} style={{ width: active === i ? "30px" : "8px", height: "8px", borderRadius: "4px", background: active === i ? "#C8922A" : "rgba(255,255,255,0.15)", transition: "all 0.4s ease", cursor: "pointer" }} />)}
      </div>
    </section>
  );
}

function AndreSection() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(ref.current.querySelectorAll("[data-anim]"), { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 65%" } });
  }, []);
  return (
    <section ref={ref} id="sobre" style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", background: "#000", overflow: "hidden" }}>
      <div data-anim style={{ flex: "1 1 400px", minWidth: "300px", display: "flex", alignItems: "center", justifyContent: "center", padding: "3rem" }}>
        <img src={CDN.andre} alt="André Barbosa" style={{ width: "100%", maxWidth: "480px", height: "auto", borderRadius: "4px", boxShadow: "0 20px 60px rgba(200,146,42,0.1)", transition: "transform 0.5s ease" }} onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.03)")} onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")} />
      </div>
      <div style={{ flex: "1 1 400px", minWidth: "300px", display: "flex", flexDirection: "column", justifyContent: "center", padding: "4rem 3rem" }}>
        <p data-anim style={{ fontFamily: "'Barlow', sans-serif", letterSpacing: "0.3em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C8922A", marginBottom: "1.5rem", fontWeight: 600 }}>SOBRE MIM</p>
        <h2 data-anim style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(2.5rem, 5vw, 3.5rem)", color: "#fff", margin: "0 0 0.5rem", lineHeight: 1.1 }}>ANDRÉ BARBOSA</h2>
        <div data-anim style={{ width: "60px", height: "2px", background: "#C8922A", margin: "1.5rem 0" }} />
        <p data-anim style={{ fontSize: "1.15rem", lineHeight: 1.85, color: "rgba(255,255,255,0.9)", fontFamily: "'Barlow', sans-serif", marginBottom: "1.5rem" }}>Psicólogo especialista em terapia cognitivo-comportamental. Criou o MIND DESIGN após anos de prática clínica observando que os mesmos padrões se repetiam — e que existia um método científico para interrompê-los.</p>
        <p data-anim style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "rgba(255,255,255,0.75)", fontFamily: "'Barlow', sans-serif", marginBottom: "2rem" }}>Não é autoajuda. Não é motivação. É um protocolo clínico estruturado para quem quer entender e transformar os circuitos que governam suas escolhas.</p>
        <p data-anim style={{ fontStyle: "italic", color: "#C8922A", fontSize: "1.1rem", fontFamily: "'Barlow', sans-serif", borderLeft: "3px solid #C8922A", paddingLeft: "1rem" }}>"Redesenhar padrões é a habilidade mais valiosa do século XXI."</p>
      </div>
    </section>
  );
}

function ParaQuemEhSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const items = [
    { icon: CDN.c05, title: "Repete os mesmos ciclos dolorosos", text: "Apesar de saber que faz mal, você se encontra repetindo padrões que sabe que são destrutivos — em relacionamentos, carreira ou hábitos." },
    { icon: CDN.c08, title: "Sente que falta algo essencial", text: "Mesmo com conquistas externas, há um vazio constante ou sensação de que algo fundamental está faltando em sua vida interior." },
    { icon: CDN.c01, title: "Deseja compreensão profunda", text: "Você quer entender as raízes dos seus padrões, não apenas dicas rápidas ou motivação temporária." },
    { icon: CDN.c02, title: "Está pronto para mudança estruturada", text: "Você busca um método com protocolos claros, exercícios práticos e acompanhamento estruturado para mudanças reais." },
  ];
  return (
    <section ref={ref} style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(200,146,42,0.04) 0%, transparent 50%), #000", padding: "8rem 2rem", position: "relative" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <p style={{ fontFamily: "'Barlow', sans-serif", letterSpacing: "0.3em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C8922A", marginBottom: "1.5rem", fontWeight: 600 }}>PARA QUEM É</p>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(2.5rem, 5vw, 3.5rem)", color: "#fff", lineHeight: 1.1 }}>MIND DESIGN É PARA VOCÊ SE...</h2>
          <div style={{ width: "60px", height: "2px", background: "#C8922A", margin: "2rem auto 0" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2.5rem" }}>
          {items.map((item, i) => (
            <div key={i} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)", transition: `all 0.7s ease ${i * 0.12}s`, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(200,146,42,0.1)", borderRadius: "4px", overflow: "hidden", cursor: "default" }} onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(200,146,42,0.3)"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.4)"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(200,146,42,0.1)"; e.currentTarget.style.transform = visible ? "translateY(0)" : "translateY(40px)"; e.currentTarget.style.boxShadow = "none"; }}>
              <img src={item.icon} alt="" style={{ width: "100%", height: "auto", display: "block" }} />
              <div style={{ padding: "1.5rem" }}>
                <div style={{ width: "40px", height: "2px", background: "#C8922A", marginBottom: "1rem" }} />
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "1.2rem", color: "#fff", margin: "0 0 0.8rem", lineHeight: 1.3 }}>{item.title}</h3>
                <p style={{ fontSize: "0.95rem", lineHeight: 1.7, color: "rgba(255,255,255,0.75)", fontFamily: "'Barlow', sans-serif" }}>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  { q: "Qual é a duração total do curso?", a: "O curso é estruturado em 8 semanas com módulos semanais, exercícios práticos e sessões de integração. Você terá acesso vitalício ao conteúdo para revisitar sempre que necessário." },
  { q: "Preciso de conhecimento prévio em psicologia?", a: "Não. O método é acessível para todos, independentemente de formação prévia. Os conceitos são apresentados de forma clara e prática, com foco na aplicação direta na sua vida." },
  { q: "Há garantia de resultados?", a: "Sim. Oferecemos garantia incondicional de 15 dias: se você aplicar o método e não sentir nenhuma mudança em seus padrões, reembolsamos 100% do valor investido." },
  { q: "Como funciona o acesso?", a: "Após a confirmação do pagamento, você recebe acesso imediato à plataforma com todo o conteúdo disponível. É possível acessar de qualquer dispositivo com conexão à internet." },
  { q: "Posso parcelar o valor?", a: "Sim. Você pode parcelar em até 12x no cartão de crédito. Também aceitamos Pix com desconto especial." },
];

function FAQItem({ faq }: { faq: typeof FAQS[0] }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(200,146,42,0.1)", padding: "1.5rem 0" }}>
      <button onClick={() => setOpen(!open)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", background: "none", border: "none", cursor: "pointer", padding: 0, textAlign: "left" }}>
        <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "1.15rem", color: open ? "#C8922A" : "#fff", margin: 0, paddingRight: "2rem", lineHeight: 1.4, transition: "color 0.3s" }}>{faq.q}</h3>
        <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "1.5rem", color: "#C8922A", flexShrink: 0, transition: "transform 0.3s ease", transform: open ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
      </button>
      <div style={{ maxHeight: open ? "300px" : "0", overflow: "hidden", transition: "max-height 0.4s ease" }}>
        <p style={{ marginTop: "1rem", maxWidth: "700px", fontSize: "1rem", lineHeight: 1.7, color: "rgba(255,255,255,0.7)", fontFamily: "'Barlow', sans-serif" }}>{faq.a}</p>
      </div>
    </div>
  );
}

function FAQSection() {
  return (
    <section style={{ background: "#050505", padding: "8rem 2rem" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p style={{ fontFamily: "'Barlow', sans-serif", letterSpacing: "0.3em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C8922A", marginBottom: "1.5rem", fontWeight: 600 }}>PERGUNTAS FREQUENTES</p>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(2.5rem, 5vw, 3.5rem)", color: "#fff", lineHeight: 1.1 }}>TUDO O QUE VOCÊ PRECISA SABER</h2>
          <div style={{ width: "60px", height: "2px", background: "#C8922A", margin: "2rem auto 0" }} />
        </div>
        {FAQS.map((faq, i) => <FAQItem key={i} faq={faq} />)}
      </div>
    </section>
  );
}

function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(ref.current.querySelectorAll("[data-anim]"), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 75%" } });
  }, []);
  return (
    <section ref={ref} id="cta" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(200,146,42,0.08) 0%, transparent 60%), #000", padding: "10rem 2rem", textAlign: "center", position: "relative" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(200,146,42,0.05) 0%, transparent 70%)", animation: "floatGlow 6s ease-in-out infinite", pointerEvents: "none" }} />
      <div data-anim style={{ maxWidth: "700px", margin: "0 auto", position: "relative", zIndex: 2 }}>
        <p style={{ fontFamily: "'Barlow', sans-serif", letterSpacing: "0.3em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C8922A", marginBottom: "2rem", fontWeight: 600 }}>SUA JORNADA COMEÇA AGORA</p>
        <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(3rem, 6vw, 5rem)", color: "#fff", lineHeight: 1.05, marginBottom: "0.5rem" }}>INSCRIÇÕES ABERTAS</h2>
        <div style={{ width: "60px", height: "2px", background: "#C8922A", margin: "2rem auto" }} />
        <p style={{ fontSize: "1.15rem", lineHeight: 1.8, color: "rgba(255,255,255,0.9)", fontFamily: "'Barlow', sans-serif", marginBottom: "1rem" }}>
          Garantia incondicional de <strong style={{ color: "#C8922A" }}>15 dias</strong>. Acesso vitalício ao conteúdo. Parcelamento em até <strong style={{ color: "#C8922A" }}>12x no cartão</strong>.
        </p>
        <div data-anim style={{ display: "flex", justifyContent: "center", gap: "3rem", margin: "2rem 0 3rem", flexWrap: "wrap" }}>
          {[{ label: "8 SEMANAS", sub: "De transformação" }, { label: "4 MÓDULOS", sub: "Com exercícios práticos" }, { label: "ACESSO VITALÍCIO", sub: "Conteúdo para sempre" }].map((item, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "1.3rem", color: "#C8922A", display: "block" }}>{item.label}</span>
              <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{item.sub}</span>
            </div>
          ))}
        </div>
        <a href="#" className="btn-gold" style={{ fontSize: "1.1rem", padding: "1.4rem 4rem" }}>QUERO TRANSFORMAR MINHA VIDA</a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#000", padding: "3rem 2rem", borderTop: "1px solid rgba(200,146,42,0.1)" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "2rem" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", marginBottom: "0.5rem" }}>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "1.2rem", color: "#fff" }}>MIND</span>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "1.2rem", color: "#C8922A" }}>DESIGN</span>
          </div>
          <p style={{ fontFamily: "'Barlow', sans-serif", color: "rgba(255,255,255,0.4)", fontSize: "0.8rem" }}>© 2026 Mind Design. Todos os direitos reservados.</p>
        </div>
        <div style={{ display: "flex", gap: "2rem" }}>
          <a href="#" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: "0.85rem", fontFamily: "'Barlow', sans-serif" }}>Política de Privacidade</a>
          <a href="#" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: "0.85rem", fontFamily: "'Barlow', sans-serif" }}>Termos de Serviço</a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <FloatingParticles />
      <Navbar />
      <HeroSection />
      <StorytellingSection />
      <MethodSection />
      <ModulesSection />
      <AndreSection />
      <ParaQuemEhSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </>
  );
}