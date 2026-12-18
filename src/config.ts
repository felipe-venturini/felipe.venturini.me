// Dados do site. Campos vazios simplesmente não aparecem.
export const SITE = {
  nome: 'Felipe Venturini',
  titulo: 'Felipe Venturini · inteligência artificial, inovação e BI',
  descricao: 'Domino IA e dados: construo automação e produtos de IA em produção, ligando BI, ETL e mídia à decisão. E mostro os bastidores aqui.',
  url: 'https://felipe.venturini.me',
  repo: 'https://github.com/felipe-venturini/felipe.venturini.me',
  linkedin: 'https://www.linkedin.com/in/felipeventurini',
  github: 'https://github.com/felipe-venturini',
  // Canal do IA Hoje no YouTube: aparece no hero da home e no rodapé. Vazio, o link some.
  youtube: 'https://www.youtube.com/@iahojenews',
  // Contato: WhatsApp aparece em Vamos conversar e no fim da home. E-mail vazio fica oculto em todo o site.
  whatsapp: 'https://wa.me/@felipeventurini',
  email: 'felipe@venturini.me',
  // Projetos da pessoa: entram no JSON-LD como subjectOf (o sameAs fica só com perfis pessoais).
  projetos: [
    { nome: 'newsreel', url: 'https://github.com/iahojenews/newsreel' },
    { nome: 'Alembra', url: 'https://felipe-venturini.github.io/alembra/', codigo: 'https://github.com/felipe-venturini/alembra' },
    { nome: 'Wefta', url: 'https://wefta.ai/' },
    { nome: 'IA Hoje', url: 'https://www.youtube.com/@iahojenews' },
  ],
  // Frase de posicionamento (description da pessoa no JSON-LD).
  posicionamento: 'Head de Inovação na Sioux, em São Paulo, com 17 anos no digital: constrói automação e produtos de IA em produção, ligando BI, ETL e mídia à decisão.',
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

// Vereditos da Biblioteca, do mais forte ao mais fraco. Item sem veredito ainda não foi avaliado.
export const VEREDITOS = ['domino', 'uso no dia a dia', 'testando', 'deixei de usar'] as const;


