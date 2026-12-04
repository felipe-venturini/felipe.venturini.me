/* ============================================================
   Motor das páginas internas — Lenis + GSAP
   Scroll suave · título em cascata · reveals · fio de leitura
   parallax da capa e do numeral · spotlight e ímã nos cards
   ============================================================ */
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);
window.__cinematicReady = true;

const root = document.documentElement;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// spotlight âmbar que segue o cursor dentro dos cards (barato, sem rAF)
document.querySelectorAll(".cartao").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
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

  // fio âmbar = progresso de leitura
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => root.style.setProperty("--progress", self.progress.toFixed(4)),
  });

  // título: palavras sobem em cascata
  document.querySelectorAll("[data-split]").forEach((el) => {
    const split = new SplitText(el, { type: "words,chars", wordsClass: "w" });
    gsap.from(split.chars, {
      yPercent: 110, opacity: 0, rotate: 4,
      stagger: 0.018, duration: 1.0, ease: "power4.out", delay: 0.15,
    });
  });

  // reveals: entram em cascata quando chegam na tela
  const reveals = gsap.utils.toArray(".reveal");
  gsap.set(reveals, { opacity: 0, y: 28 });
  ScrollTrigger.batch(reveals, {
    start: "top 90%",
    onEnter: (batch) =>
      gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.09, overwrite: true }),
  });
  document.body.classList.add("revealed");

  // parallax da capa e do numeral fantasma
  document.querySelectorAll(".capa img").forEach((img) =>
    gsap.to(img, { yPercent: -6, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } })
  );
  document.querySelectorAll(".ghost").forEach((g) =>
    gsap.to(g, { yPercent: -30, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } })
  );

  // ímã sutil nos cards e links marcados
  document.querySelectorAll(".magnetic").forEach((el) => {
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1,0.5)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1,0.5)" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.04);
      yTo((e.clientY - r.top - r.height / 2) * 0.06);
    });
    el.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
  });
}
