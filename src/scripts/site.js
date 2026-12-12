/* ============================================================
   Motor das páginas internas: Lenis + GSAP + partículas
   letra da seção montada em partículas (e desfeita ao ler)
   título em cascata · rótulos decodificando · reveals
   capas que se abrem · cards com inclinação 3D e spotlight
   ============================================================ */
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { initFx, scrambleOnView } from "./fx.js";
import { depoisDoPrimeiroDesenho } from "./adiar.js";

gsap.registerPlugin(ScrollTrigger, SplitText);
window.__cinematicReady = true;

const root = document.documentElement;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const smoothstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

initFx();

// spotlight âmbar que segue o cursor dentro dos cards (barato, sem rAF)
document.querySelectorAll(".cartao").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

// campo de partículas: forma a letra da seção e se dispersa conforme a leitura
let engine = null;
const intro = { u: 0 };
let scrollPart = 0;
const pushU = () => engine && engine.setU(Math.min(intro.u, 1) + scrollPart * intro.u);
const canvas = document.getElementById("gl");
if (canvas) {
  // three.js e o motor de partículas só depois do primeiro desenho (import dinâmico)
  depoisDoPrimeiroDesenho(() => import("./particles.js")
    .then(({ initParticles }) => initParticles(canvas, { mode: "page", glyph: canvas.dataset.glyph || "" }))
    .then((e) => {
      engine = e;
      document.body.classList.add("has-gl");
      if (reduce) return;
      gsap.to(intro, { u: 1, duration: 2.8, ease: "power2.inOut", delay: 0.1, onUpdate: pushU });
    })
    .catch(() => canvas.remove())); // sem WebGL: fica a letra fantasma em CSS
}

// prosa dos artigos entra bloco a bloco
document.querySelectorAll(".prosa").forEach((p) => {
  if (p.closest(".cartao")) return;
  p.querySelectorAll(":scope > *").forEach((el) => el.classList.add("reveal"));
});

if (reduce) {
  document.body.classList.add("revealed");
  root.style.setProperty("--progress", "1");
} else {
  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.6,
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // fio âmbar = progresso de leitura; partículas se desfazem e ganham energia
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      root.style.setProperty("--progress", self.progress.toFixed(4));
      scrollPart = smoothstep(0.02, 0.85, self.progress);
      pushU();
      if (engine) engine.kick(self.getVelocity() / 4000);
    },
  });

  // título: letras sobem em cascata, com leve giro
  document.querySelectorAll("[data-split]").forEach((el) => {
    const split = new SplitText(el, { type: "words,chars", wordsClass: "w" });
    gsap.from(split.chars, {
      yPercent: 110, opacity: 0, rotate: 4,
      stagger: 0.018, duration: 1.0, ease: "power4.out", delay: 0.15,
    });
  });

  // subtítulos da prosa: palavras sobem quando chegam na tela
  document.querySelectorAll(".prosa h2").forEach((h) => {
    if (h.closest(".cartao")) return;
    h.classList.remove("reveal");
    const split = new SplitText(h, { type: "words", wordsClass: "w" });
    gsap.from(split.words, {
      yPercent: 100, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.05,
      scrollTrigger: { trigger: h, start: "top 88%" },
    });
  });

  // rótulos e selos mono decodificam ao entrar
  scrambleOnView(".pagina .label, .pagina .selo, .pagina .meta");

  // reveals: entram em cascata quando chegam na tela
  const reveals = gsap.utils.toArray(".reveal");
  gsap.set(reveals, { opacity: 0, y: 28 });
  ScrollTrigger.batch(reveals, {
    start: "top 90%",
    onEnter: (batch) =>
      gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.09, overwrite: true }),
    // rolagem rápida ou âncora: o que já passou da tela fica visível na hora (conteúdo nunca depende da animação)
    onLeave: (batch) => gsap.set(batch, { opacity: 1, y: 0, overwrite: true }),
    onEnterBack: (batch) => gsap.set(batch, { opacity: 1, y: 0, overwrite: true }),
  });
  document.body.classList.add("revealed");

  // capas: abrem como cortina de baixo para cima e fazem parallax
  // (a cortina vai na própria imagem: o batch dos reveals usa overwrite no container)
  document.querySelectorAll(".cartao img, .capa img").forEach((img) => {
    gsap.fromTo(img,
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.out",
        scrollTrigger: { trigger: img, start: "top 92%" } });
  });
  document.querySelectorAll(".capa img").forEach((img) =>
    gsap.fromTo(img, { yPercent: 4, scale: 1.14 }, { yPercent: -6, scale: 1.06, ease: "none",
      scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } })
  );
  document.querySelectorAll(".ghost").forEach((g) =>
    gsap.to(g, { yPercent: -30, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } })
  );

  // cards: inclinação 3D que segue o cursor, com retorno elástico
  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".cartao").forEach((el) => {
      gsap.set(el, { transformPerspective: 900 });
      const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" });
      const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        // cards altos (portfólio, biblioteca) inclinam menos
        const k = Math.min(1, 520 / r.height);
        ry(px * 9 * k);
        rx(-py * 7 * k);
      });
      el.addEventListener("pointerleave", () => {
        gsap.to(el, { rotationX: 0, rotationY: 0, duration: 1.1, ease: "elastic.out(1,0.45)" });
      });
    });
  }
}
