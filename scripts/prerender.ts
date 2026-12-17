/**
 * Roda depois de `vite build`. Gera, a partir de dist/public/index.html:
 *  - um HTML por rota (/, /sobre/, /contato/, /termos-de-uso/, /politica-de-privacidade/, /arquivos/)
 *    com título, meta tags, JSON-LD e o conteúdo da página em HTML puro (legível sem JavaScript);
 *  - 404.html;
 *  - sitemap.xml com <lastmod>.
 * O conteúdo vem dos arquivos Markdown em client/public (os mesmos servidos para agentes).
 */
import fs from "node:fs";
import path from "node:path";
import { buildJsonLd, firm, SITE_URL } from "../shared/site";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist", "public");
const publicDir = path.join(root, "client", "public");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
const today = new Date().toISOString().slice(0, 10);

type Route = {
  path: string;
  out: string;
  title: string;
  description: string;
  md?: string;
  /** HTML do conteúdo, quando não vem de um arquivo Markdown. */
  html?: string;
  /** "react": a aplicação React substitui o conteúdo; "static": página só em HTML. */
  mode: "react" | "static";
  pageType?: string;
  noindex?: boolean;
  priority?: string;
};

const routes: Route[] = [
  {
    path: "/",
    out: "index.html",
    title: "MS Advogados — A justiça é um direito de todos",
    description: "MS Advogados em Bom Jesus dos Perdões - SP. Atendimento jurídico personalizado em direito trabalhista, criminal, médico, família e empresarial.",
    md: "index.md",
    mode: "react",
    priority: "1.0",
  },
  {
    path: "/sobre/",
    out: "sobre/index.html",
    title: "Sobre o escritório | MS Advogados",
    description: "Conheça a MS Advogados, escritório do Dr. Marcos Augusto dos Santos em Bom Jesus dos Perdões - SP.",
    md: "sobre.md",
    mode: "static",
    pageType: "AboutPage",
    priority: "0.8",
  },
  {
    path: "/contato/",
    out: "contato/index.html",
    title: "Contato | MS Advogados",
    description: "Telefone, WhatsApp, e-mail, endereço e horário de atendimento da MS Advogados em Bom Jesus dos Perdões - SP.",
    md: "contato.md",
    mode: "static",
    pageType: "ContactPage",
    priority: "0.8",
  },
  {
    path: "/termos-de-uso/",
    out: "termos-de-uso/index.html",
    title: "Termos de uso | MS Advogados",
    description: "Termos de uso do site da MS Advogados.",
    md: "termos-de-uso.md",
    mode: "static",
    priority: "0.3",
  },
  {
    path: "/politica-de-privacidade/",
    out: "politica-de-privacidade/index.html",
    title: "Política de Privacidade | MS Advogados",
    description: "Política de privacidade da MS Advogados de Dr. Marcos Augusto dos Santos.",
    md: "politica-de-privacidade.md",
    mode: "react",
    priority: "0.3",
  },
  {
    path: "/arquivos/",
    out: "arquivos/index.html",
    title: "Arquivos | MS Advogados",
    description: "Biblioteca interna de arquivos da MS Advogados.",
    mode: "react",
    noindex: true,
  },
];

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function inline(text: string) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label: string, href: string) => {
      const local = href.startsWith(SITE_URL) ? href.slice(SITE_URL.length) || "/" : href;
      const external = /^https?:/.test(local);
      return `<a href="${local}"${external ? ' target="_blank" rel="noreferrer"' : ""}>${label}</a>`;
    });
}

/** Conversor Markdown → HTML suficiente para os arquivos deste site. */
function markdownToHtml(md: string) {
  const html: string[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  const flush = () => {
    if (paragraph.length) html.push(`<p>${paragraph.map(inline).join("<br />")}</p>`);
    if (list.length) html.push(`<ul>${list.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`);
    paragraph = [];
    list = [];
  };
  for (const line of md.split("\n")) {
    const heading = /^(#{1,3}) (.*)$/.exec(line);
    if (heading) {
      flush();
      html.push(`<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>`);
    } else if (line.startsWith("> ")) {
      flush();
      html.push(`<p class="lead">${inline(line.slice(2))}</p>`);
    } else if (line.startsWith("- ")) {
      if (paragraph.length) flush();
      list.push(line.slice(2));
    } else if (line.trim() === "") {
      flush();
    } else {
      if (list.length) flush();
      paragraph.push(line.trim());
    }
  }
  flush();
  return html.join("\n");
}

const navLinks = `<a href="/">Home</a><a href="/sobre/">Sobre</a><a href="/#areas">Áreas de Atuação</a><a href="/#blog">Blog</a><a href="/contato/">Contato</a>`;
const contactLinks = `<a href="tel:+5511953289714">${firm.telephoneDisplay}</a><a href="mailto:${firm.email}">${firm.email}</a>`;
const footer = `<footer class="site-footer"><div class="container footer__top"><a class="brand brand--footer" href="/"><img src="/images/footer-logo.png" alt="Marcos Augusto dos Santos Advogados" /></a><p>© Copyright – Todos os Direitos Reservados a ${firm.legalName}</p><a href="/" class="back-top">Voltar para a home</a></div><div class="container footer__bottom"><a href="/sobre/">Sobre</a><a href="/contato/">Contato</a><a href="/termos-de-uso/">Termos de uso</a><a href="/politica-de-privacidade/">Política de privacidade</a><span>${firm.address.streetAddress}, ${firm.address.addressLocality} - ${firm.address.addressRegion}</span></div></footer>`;

/** Página estática com o visual da página de política de privacidade. */
function staticPage(bodyHtml: string) {
  const [, h1 = "", rest = bodyHtml] = /^<h1>(.*?)<\/h1>\n?([\s\S]*)$/.exec(bodyHtml) ?? [];
  return `<div class="privacy-page">
<header class="site-header"><div class="topline"><div class="container topline__inner"><span>Atendimento personalizado para pessoas e empresas</span><div class="topline__links">${contactLinks}</div></div></div><div class="container nav-wrap"><a class="brand" href="/"><img src="/images/footer-logo.png" alt="Logo MS Advogados" /></a><nav class="main-nav" aria-label="Navegação principal">${navLinks}</nav></div></header>
<main id="main-content"><section class="privacy-hero"><div class="container"><span class="eyebrow eyebrow--gold">MS ADVOGADOS · BOM JESUS DOS PERDÕES</span><h1>${h1}</h1><div class="privacy-breadcrumb"><a href="/">Página inicial</a><span>/</span><strong>${h1}</strong></div></div></section>
<section class="privacy-content section"><div class="container"><article class="privacy-article static-article">${rest}</article></div></section></main>
${footer}
</div>`;
}

function render(route: Route) {
  const canonical = `${SITE_URL}${route.path}`;
  const mdPath = route.md ? `/${route.md}` : undefined;
  const bodyHtml = route.md ? markdownToHtml(fs.readFileSync(path.join(publicDir, route.md), "utf-8")) : route.html ?? "";
  const jsonLd = JSON.stringify(buildJsonLd(route.path, route.title, route.pageType)).replace(/</g, "\\u003c");

  let rootHtml: string;
  if (route.mode === "static") {
    rootHtml = `<div id="root" data-static="true">${staticPage(bodyHtml)}</div>`;
  } else {
    // Conteúdo para quem lê o HTML sem executar JavaScript (agentes, buscadores).
    // Fica visualmente oculto enquanto o React carrega e é substituído por ele.
    const fallback = route.md ? bodyHtml : `<h1>${escapeHtml(route.title)}</h1>`;
    rootHtml = `<div id="root"><div class="prerender-fallback"><nav aria-label="Navegação principal">${navLinks}<a href="/termos-de-uso/">Termos de uso</a><a href="/politica-de-privacidade/">Política de privacidade</a></nav><main>${fallback}</main><footer><p>${contactLinks}</p></footer></div></div>`;
  }

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${escapeHtml(route.description)}"`)
    .replace(/(<meta name="robots" content=")[^"]*"/, `$1${route.noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large"}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${canonical}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${canonical}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${escapeHtml(route.title)}"`)
    .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${escapeHtml(route.title)}"`)
    .replace(/<div id="root"><\/div>/, rootHtml);

  const headExtra = [
    mdPath ? `<link rel="alternate" type="text/markdown" href="${mdPath}" />` : "",
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join("\n    ");
  html = html.replace("</head>", `    ${headExtra}\n  </head>`);

  if (!html.includes(rootHtml)) throw new Error(`#root não encontrado no template para ${route.path}`);
  const outFile = path.join(dist, route.out);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html);
  console.log(`prerender: ${route.path} → ${route.out}`);
}

for (const route of routes) render(route);

// 404 (sem canonical)
render({
  path: "/404.html",
  out: "404.html",
  title: "Página não encontrada | MS Advogados",
  description: "A página procurada não existe.",
  html: `<h1>Página não encontrada</h1>\n<p>O endereço acessado não existe ou foi removido.</p><ul><li><a href="/">Página inicial</a></li><li><a href="/sobre/">Sobre o escritório</a></li><li><a href="/contato/">Contato</a></li></ul>`,
  mode: "static",
  noindex: true,
});
{
  const file = path.join(dist, "404.html");
  fs.writeFileSync(file, fs.readFileSync(file, "utf-8").replace(/<link rel="canonical"[^>]*>\s*/, ""));
}

// sitemap.xml
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .filter((route) => !route.noindex)
  .map((route) => `  <url>\n    <loc>${SITE_URL}${route.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${route.priority}</priority>\n  </url>`)
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
console.log("prerender: sitemap.xml");
