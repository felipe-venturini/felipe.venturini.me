// Roda o que é pesado (three.js e o motor de partículas) só depois que a página já
// apareceu: o texto pinta primeiro e o carregamento não fica travado.
// No computador, espera o load e um momento ocioso. No celular, onde a CPU é mais
// fraca, espera também a primeira interação (toque, rolagem, tecla) ou alguns segundos.
export function depoisDoPrimeiroDesenho(fn, { esperaCelular = 3500 } = {}) {
  const celular = !window.matchMedia("(pointer: fine)").matches || window.innerWidth < 768;
  let feito = false;
  const rodar = () => {
    if (feito) return;
    feito = true;
    eventos.forEach((e) => window.removeEventListener(e, rodar));
    (window.requestIdleCallback || ((f) => setTimeout(f, 1)))(() => fn(), { timeout: 1500 });
  };
  const eventos = celular ? ["pointerdown", "touchstart", "wheel", "scroll", "keydown"] : [];
  eventos.forEach((e) => window.addEventListener(e, rodar, { once: true, passive: true }));
  const depoisDoLoad = () => setTimeout(rodar, celular ? esperaCelular : 0);
  if (document.readyState === "complete") depoisDoLoad();
  else window.addEventListener("load", depoisDoLoad, { once: true });
}
