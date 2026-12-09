import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';

const origin = 'https://kiesfihaeacai.com';
const name = 'Ki Esfiha & Açaí';
const esfihaImage = {
  path: '/assets/hero-esfihas.webp',
  alt: 'Esfihas abertas do Ki Esfiha & Açaí',
  width: 887,
  height: 887,
};
const acaiImage = {
  path: '/assets/hero-acai.webp',
  alt: 'Copos de açaí do Ki Açaí com frutas e complementos',
  width: 854,
  height: 1280,
};
const pages = {
  '/': {
    flavor: 'esfiha',
    title: 'Ki Esfiha & Açaí | Delivery em Venâncio Aires',
    description: 'Peça esfihas salgadas, doces e açaí em Venâncio Aires. Delivery e retirada no balcão pelo cardápio online do Ki Esfiha & Açaí.',
    heading: 'Ki Esfiha & Açaí em Venâncio Aires',
    esfihaCopy: 'Delivery de esfihas salgadas, doces e açaí em Venâncio Aires.',
    image: esfihaImage,
    file: 'index.html',
  },
  '/esfiha': {
    flavor: 'esfiha',
    title: 'Esfiha em Venâncio Aires | Ki Esfiha & Açaí',
    description: 'Esfihas salgadas e doces e combos para dividir. Escolha no cardápio online e peça para entrega ou retirada em Venâncio Aires.',
    heading: 'Esfihas em Venâncio Aires',
    image: esfihaImage,
    file: 'esfiha.html',
  },
  '/acai': {
    flavor: 'acai',
    title: 'Açaí em Venâncio Aires | Ki Esfiha & Açaí',
    description: 'Peça seu açaí no copo com os complementos que você escolher. Confira o cardápio do Ki Açaí para entrega ou retirada em Venâncio Aires.',
    heading: 'Açaí em Venâncio Aires',
    image: acaiImage,
    file: 'acai.html',
  },
};
const website = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': origin + '/#site',
      url: origin + '/',
      name,
      inLanguage: 'pt-BR',
      publisher: { '@id': origin + '/#empresa' },
    },
    {
      '@type': 'Organization',
      '@id': origin + '/#empresa',
      name,
      url: origin + '/',
      telephone: '+55 51 98908-9926',
      areaServed: { '@type': 'City', name: 'Venâncio Aires' },
      sameAs: ['https://www.instagram.com/kiesfihava/'],
    },
  ],
};

const escape = (value) => String(value)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#39;');

const meta = (key, value, attribute = 'property') =>
  `<meta ${attribute}="${key}" content="${escape(value)}">`;

function renderHead(path, page) {
  const url = origin + path;
  return [
    `<title>${escape(page.title)}</title>`,
    meta('description', page.description, 'name'),
    `<link rel="canonical" href="${url}">`,
    meta('og:type', 'website'),
    meta('og:locale', 'pt_BR'),
    meta('og:site_name', name),
    meta('og:title', page.title),
    meta('og:description', page.description),
    meta('og:url', url),
    meta('og:image', origin + page.image.path),
    meta('og:image:width', page.image.width),
    meta('og:image:height', page.image.height),
    meta('og:image:alt', page.image.alt),
    meta('twitter:card', 'summary_large_image', 'name'),
    `<script type="application/ld+json">${JSON.stringify(website)}</script>`,
  ].join('\n  ');
}

const template = await readFile('public/index.html', 'utf8');
const navigation = Object.fromEntries(Object.entries(pages).map(([path, page]) => [
  path, {
    flavor: page.flavor,
    title: page.title,
    heading: page.heading,
    esfihaCopy: page.esfihaCopy || 'Esfihas salgadas, doces e combos pra dividir em Venâncio Aires.',
  },
]));
await mkdir('dist', { recursive: true });
await cp('public', 'dist', { recursive: true });

for (const [path, page] of Object.entries(pages)) {
  const acai = page.flavor === 'acai';
  const replacements = {
    head: renderHead(path, page),
    flavor: page.flavor,
    heading: escape(page.heading),
    icon: acai ? '/favicon-acai.ico' : '/favicon.ico',
    routes: JSON.stringify(navigation),
    esfiha_copy: escape(navigation[path].esfihaCopy),
    esfiha_current: String(!acai),
    acai_current: String(acai),
    esfiha_hidden: String(acai),
    acai_hidden: String(!acai),
    esfiha_priority: acai ? 'auto' : 'high',
    acai_priority: acai ? 'high' : 'auto',
  };
  const html = template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!Object.hasOwn(replacements, key)) throw new Error(`Unknown placeholder: ${key}`);
    return replacements[key];
  });
  await writeFile(`dist/${page.file}`, html);
}

const urls = Object.keys(pages).map(path => `  <url><loc>${origin + path}</loc></url>`);
await writeFile('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>',
  '',
].join('\n'));
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
