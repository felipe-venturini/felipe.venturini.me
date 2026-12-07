// Dados do site. Campos vazios simplesmente não aparecem.
export const SITE = {
  nome: 'Felipe Venturini',
  titulo: 'Felipe Venturini · bastidores, tutoriais e ferramentas de IA',
  descricao: 'Bastidores, tutoriais e uma biblioteca do que eu construo com IA no dia a dia: o que funcionou, o que quebrou e o passo a passo para você repetir.',
  url: 'https://felipe.venturini.me',
  repo: 'https://github.com/felipe-venturini/felipe.venturini.me',
  linkedin: 'https://www.linkedin.com/in/felipeventurini',
  github: 'https://github.com/felipe-venturini',
  // Redes opcionais: preenchidas, aparecem no rodapé (com rel="me") e no sameAs do JSON-LD.
  x: 'https://x.com/fventurini',
  instagram: 'https://www.instagram.com/felipeventurini/',
  facebook: '',
  // Google Analytics 4. Só carrega depois que a pessoa aceita os cookies (ver src/scripts/consentimento.ts).
  ga4: 'G-3NWHQ8BXB7',
};

// Categorias da Biblioteca, na ordem em que aparecem na página. Item com outra categoria não passa no build.
export const CATEGORIAS = [
  'Assistentes de IA',
  'Agentes e automação',
  'Reuniões e voz',
  'Código e frameworks',
  'BI e dados',
  'Analytics e medição',
  'CRMs e vendas',
  'APIs de mídia e marketing',
  'Nuvem e infraestrutura',
  'IA Hoje: produção de vídeo',
  'IA Hoje: publicação',
  'Práticas e formatos',
] as const;
