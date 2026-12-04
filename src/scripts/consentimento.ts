// Banner de consentimento (LGPD/GDPR). A escolha fica no localStorage do navegador.
// Aceitar carrega o GA4 (window.carregarGA, definido no <head>). Recusar não carrega nada.
const CHAVE = 'consentimento';
const banner = document.querySelector<HTMLElement>('.consent');

function ler() {
  try { return localStorage.getItem(CHAVE); } catch { return null; }
}

function apagarCookiesDoGA() {
  const dominios = [location.hostname, `.${location.hostname.split('.').slice(-2).join('.')}`];
  for (const cookie of document.cookie.split(';')) {
    const nome = cookie.split('=')[0].trim();
    if (!nome.startsWith('_ga')) continue;
    for (const d of dominios) document.cookie = `${nome}=; Max-Age=0; path=/; domain=${d}`;
    document.cookie = `${nome}=; Max-Age=0; path=/`;
  }
}

function escolher(valor: 'aceito' | 'recusado') {
  const antes = ler();
  try { localStorage.setItem(CHAVE, valor); } catch {}
  if (banner) banner.hidden = true;
  if (valor === 'aceito') {
    window.carregarGA?.();
  } else if (antes === 'aceito') {
    // Revogou: para de medir, apaga os cookies e recarrega a página sem o GA.
    window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
    apagarCookiesDoGA();
    location.reload();
  }
}

if (banner) {
  if (!ler()) banner.hidden = false;
  banner.querySelectorAll<HTMLButtonElement>('[data-consentimento]').forEach((b) =>
    b.addEventListener('click', () => escolher(b.dataset.consentimento as 'aceito' | 'recusado')),
  );
  document.querySelectorAll('[data-abrir-consentimento]').forEach((b) =>
    b.addEventListener('click', () => {
      banner.hidden = false;
      banner.querySelector<HTMLButtonElement>('[data-consentimento="aceito"]')?.focus();
    }),
  );
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    carregarGA?: () => void;
    __gaCarregado?: boolean;
    __ga?: { id: string; pagina: Record<string, string> };
  }
}
