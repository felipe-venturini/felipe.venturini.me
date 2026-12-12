// Menu hambúrguer do celular (até 720px). Sem JavaScript, o botão fica escondido e os links seguem visíveis.
// Abre e fecha pelo botão; fecha com Esc, ao clicar num link ou fora do menu. Ao abrir, o foco vai para
// o primeiro link e fica preso no menu; ao fechar, volta para o botão.
const botao = document.querySelector<HTMLButtonElement>('.menu-botao');
const menu = document.getElementById('menu-principal');
const topo = document.querySelector<HTMLElement>('.topo');
const celular = window.matchMedia('(max-width: 720px)');

if (botao && menu && topo) {
  botao.hidden = false;
  const links = () => Array.from(menu.querySelectorAll<HTMLAnchorElement>('a'));
  const aberto = () => botao.getAttribute('aria-expanded') === 'true';

  const fechar = (devolverFoco = true) => {
    if (!aberto()) return;
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-label', 'Abrir menu');
    topo.classList.remove('menu-aberto');
    document.removeEventListener('keydown', teclado);
    document.removeEventListener('pointerdown', fora);
    if (devolverFoco) botao.focus();
  };
  const abrir = () => {
    botao.setAttribute('aria-expanded', 'true');
    botao.setAttribute('aria-label', 'Fechar menu');
    topo.classList.add('menu-aberto');
    topo.classList.remove('is-hidden');
    document.addEventListener('keydown', teclado);
    document.addEventListener('pointerdown', fora);
    links()[0]?.focus();
  };
  // Esc fecha; Tab circula só entre o botão e os links enquanto o menu está aberto.
  function teclado(e: KeyboardEvent) {
    if (e.key === 'Escape') { e.preventDefault(); fechar(); return; }
    if (e.key !== 'Tab') return;
    const focaveis = [botao!, ...links()];
    const i = focaveis.indexOf(document.activeElement as HTMLElement);
    const proximo = e.shiftKey ? (i <= 0 ? focaveis.length - 1 : i - 1) : (i === focaveis.length - 1 ? 0 : i + 1);
    e.preventDefault();
    focaveis[proximo].focus();
  }
  function fora(e: PointerEvent) {
    if (!topo!.contains(e.target as Node)) fechar(false);
  }

  botao.addEventListener('click', () => (aberto() ? fechar() : abrir()));
  menu.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) fechar(false); });
  // Voltou para a tela larga com o menu aberto: fecha sem roubar o foco.
  celular.addEventListener('change', () => { if (!celular.matches) fechar(false); });
}
