// Eventos do GA4 ao longo da jornada. Nomes e parâmetros seguem os eventos
// recomendados e os de medição otimizada do GA4; eventos próprios só onde não há padrão.
// Nada é enviado sem consentimento, e nenhum parâmetro leva dado pessoal.

const pagina = () => window.__ga?.pagina ?? {};

function enviar(evento: string, params: Record<string, unknown> = {}) {
  if (!window.__gaCarregado || !window.gtag) return; // sem aceite, nada sai do navegador
  window.gtag('event', evento, { ...pagina(), ...params });
}

const DOWNLOADS = /\.(pdf|zip|rar|7z|csv|xlsx?|docx?|pptx?|key|numbers|pages|mp3|mp4|mov|png|jpe?g|svg|webp)$/i;
const SECOES: Record<string, string> = { artigos: 'artigo', tutoriais: 'tutorial', habilidades: 'habilidades', portfolio: 'portfolio' };

function local(el: Element) {
  if (el.closest('.topo')) return 'menu';
  if (el.closest('.rodape')) return 'rodape';
  if (el.closest('.consent')) return 'banner_consentimento';
  if (el.closest('.cartao, .lista li')) return 'lista';
  if (el.closest('.prosa')) return 'texto';
  return 'pagina';
}

function texto(el: Element) {
  return (el.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 100);
}

// Cliques: conteúdo escolhido, contato, saída do site, download e formatos para IA.
document.addEventListener('click', (ev) => {
  const a = (ev.target as Element).closest?.('a[href]') as HTMLAnchorElement | null;
  if (!a) return;
  const href = a.getAttribute('href') ?? '';
  const ui_location = local(a);

  // Contato: generate_lead, sem levar o endereço de e-mail ou telefone.
  const lead = href.startsWith('mailto:') ? 'email' : href.startsWith('tel:') ? 'telefone'
    : /wa\.me|whatsapp\.com/.test(href) ? 'whatsapp' : /linkedin\.com\/in\//.test(href) ? 'linkedin' : null;
  if (lead) enviar('generate_lead', { method: lead, ui_location });
  if (/^(mailto|tel):/.test(href)) return;

  let url: URL;
  try { url = new URL(a.href, location.href); } catch { return; }
  const link = { link_url: url.href, link_domain: url.hostname, link_text: texto(a), link_classes: a.className || undefined, link_id: a.id || undefined };

  const formato = /\/llms(-full)?\.txt$/.test(url.pathname) ? 'llms' : url.pathname.endsWith('.md') ? 'markdown'
    : url.pathname.endsWith('/rss.xml') ? 'rss' : DOWNLOADS.test(url.pathname) ? 'download' : null;

  // Conteúdo escolhido num card, na lista ou no texto: select_content.
  const marcado = a.closest<HTMLElement>('[data-content-type]');
  if (marcado) {
    enviar('select_content', { content_type: marcado.dataset.contentType, content_id: marcado.dataset.contentId, item_id: marcado.dataset.contentId, ui_location });
  } else if (url.origin === location.origin && !formato) {
    const [secao, slug] = url.pathname.split('/').filter(Boolean);
    if (slug && SECOES[secao]) {
      enviar('select_content', { content_type: SECOES[secao], content_id: slug, item_id: slug, ui_location });
    } else if (ui_location === 'menu' || ui_location === 'rodape') {
      enviar('select_content', { content_type: 'navegacao', content_id: url.pathname, ui_location });
    }
  }

  if (url.origin !== location.origin) {
    // Mesmo nome e parâmetros do clique de saída da medição otimizada.
    enviar('click', { ...link, outbound: true, ui_location });
  } else if (formato === 'llms') {
    enviar('view_llms_txt', { ...link, file_name: url.pathname.slice(1), ui_location });
  } else if (formato === 'markdown') {
    enviar('view_markdown', { ...link, ui_location });
  } else if (formato === 'rss') {
    enviar('select_content', { content_type: 'feed', content_id: 'rss', ui_location });
  } else if (formato === 'download') {
    const file_name = url.pathname.split('/').pop() ?? '';
    enviar('file_download', { ...link, file_name, file_extension: file_name.split('.').pop()?.toLowerCase(), ui_location });
  }
});

// Rolagem: marcos de 25, 50, 75 e 90% (percent_scrolled, como na medição otimizada).
const marcos = [25, 50, 75, 90];
const vistos = new Set<number>();
function rolagem() {
  if (!window.__gaCarregado) return; // marcos só contam depois do aceite
  const max = document.documentElement.scrollHeight - innerHeight;
  if (max <= 0) return;
  const pct = (scrollY / max) * 100;
  for (const m of marcos) if (pct >= m && !vistos.has(m)) { vistos.add(m); enviar('scroll', { percent_scrolled: m }); }
}
addEventListener('scroll', rolagem, { passive: true });

// Leitura até o fim de um artigo ou tutorial: read_complete (não há evento padrão).
const fim = document.querySelector('.prosa > :last-child');
if (fim && ['artigo', 'tutorial'].includes(pagina().page_type ?? '')) {
  const inicio = performance.now();
  const obs = new IntersectionObserver((entradas) => {
    if (!entradas.some((e) => e.isIntersecting)) return;
    obs.disconnect();
    enviar('read_complete', { reading_time_sec: Math.round((performance.now() - inicio) / 1000) });
  });
  obs.observe(fim);
}

// Copiar código: botão em cada bloco de código do texto, evento copy_code.
document.querySelectorAll<HTMLPreElement>('.prosa pre').forEach((pre) => {
  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = 'copiar';
  botao.title = 'Copiar este código';
  botao.textContent = 'Copiar';
  botao.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pre.querySelector('code')?.innerText ?? pre.innerText);
      botao.textContent = 'Copiado';
      setTimeout(() => (botao.textContent = 'Copiar'), 1600);
    } catch { botao.textContent = 'Selecione e copie'; }
    enviar('copy_code', { code_language: pre.dataset.language ?? 'texto' });
  });
  const caixa = document.createElement('div');
  caixa.className = 'codigo';
  pre.replaceWith(caixa);
  caixa.append(pre, botao);
});

// Compartilhar: share (evento recomendado), com method e o conteúdo.
if ('share' in navigator) document.querySelectorAll<HTMLElement>('[data-compartilhar="nativo"]').forEach((el) => (el.hidden = false));
document.querySelectorAll<HTMLElement>('[data-compartilhar]').forEach((el) => {
  el.addEventListener('click', async (ev) => {
    const metodo = el.dataset.compartilhar ?? 'link';
    const p = pagina();
    const base = { content_type: p.page_type, item_id: p.content_id, content_id: p.content_id };
    if (metodo === 'copiar') {
      ev.preventDefault();
      try { await navigator.clipboard.writeText(location.href.split('#')[0]); el.textContent = 'Link copiado'; } catch {}
    } else if (metodo === 'nativo') {
      ev.preventDefault();
      try { await navigator.share({ title: document.title, url: location.href }); } catch { return; }
    }
    enviar('share', { ...base, method: metodo });
  });
});

// Erros de JavaScript: exception (evento padrão do GA4), só a mensagem.
addEventListener('error', (e) => enviar('exception', { description: String(e.message).slice(0, 150), fatal: false }));
