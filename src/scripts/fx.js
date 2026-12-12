/* ============================================================
   Efeitos compartilhados (home + páginas internas)
   header que some ao descer · rótulos mono que "decodificam"
   cursor âmbar com anel · energia das partículas no scroll
   ============================================================ */
import { gsap } from "gsap";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;
const GLYPHS = "01<>/\\{}[]#*+=_-:;ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// texto mono embaralha e assenta letra a letra, da esquerda para a direita
export function scramble(el, { duration = 0.9 } = {}) {
  if (reduce || el.children.length) return;
  const final = el.textContent;
  const state = { p: 0 };
  gsap.to(state, {
    p: 1, duration, ease: "power2.out",
    onUpdate() {
      const n = Math.floor(state.p * final.length);
      let out = final.slice(0, n);
      for (let i = n; i < final.length; i++) {
        const ch = final[i];
        out += ch === " " || ch === "·" ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
    },
    onComplete() { el.textContent = final; },
  });
}

// observa e decodifica cada rótulo uma única vez, quando entra na tela
export function scrambleOnView(selector) {
  if (reduce) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      scramble(e.target);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll(selector).forEach((el) => io.observe(el));
}

// header: transparente no topo, some ao descer, volta ao subir
function header() {
  const topo = document.querySelector(".topo");
  if (!topo) return;
  let last = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    topo.classList.toggle("is-scrolled", y > 40);
    // menu do celular aberto: o cabeçalho não some
    if (topo.classList.contains("menu-aberto")) { last = y; return; }
    if (Math.abs(y - last) > 6) {
      topo.classList.toggle("is-hidden", y > last && y > 160);
      last = y;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (!reduce) {
    gsap.from(topo.querySelectorAll(".marca, .menu a"), {
      y: -18, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.06, delay: 0.25,
      clearProps: "transform,opacity",
    });
  }
}

// cursor: ponto âmbar preciso + anel com inércia que cresce sobre links
function cursor() {
  if (reduce || !finePointer) return;
  const dot = document.createElement("div");
  const ring = document.createElement("div");
  dot.className = "cursor-dot";
  ring.className = "cursor-ring";
  dot.setAttribute("aria-hidden", "true");
  ring.setAttribute("aria-hidden", "true");
  document.body.append(ring, dot);
  document.documentElement.classList.add("has-cursor");

  const dx = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3" });
  const dy = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3" });
  const rx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
  const ry = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
  let shown = false;
  window.addEventListener("pointermove", (e) => {
    if (!shown) { shown = true; gsap.set([dot, ring], { x: e.clientX, y: e.clientY }); document.documentElement.classList.add("cursor-on"); }
    dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
  }, { passive: true });
  document.addEventListener("pointerleave", () => document.documentElement.classList.remove("cursor-on"));
  document.addEventListener("pointerenter", () => shown && document.documentElement.classList.add("cursor-on"));

  const hot = "a, button, .cartao, [data-cursor]";
  document.addEventListener("pointerover", (e) => {
    const t = e.target.closest(hot);
    ring.classList.toggle("is-hot", !!t);
    ring.classList.toggle("is-card", !!(t && t.classList.contains("cartao")));
  });
  window.addEventListener("pointerdown", () => ring.classList.add("is-down"));
  window.addEventListener("pointerup", () => ring.classList.remove("is-down"));
}

export function initFx() {
  header();
  cursor();
}
