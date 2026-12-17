/**
 * Dados institucionais da MS Advogados, em um só lugar.
 * Usados pelo JSON-LD gerado no build (scripts/prerender.ts) e pelo servidor MCP (server/mcp.ts).
 */

export const SITE_URL = "https://msadvogados.site";

export const firm = {
  name: "MS Advogados",
  legalName: "MS Advogados de Dr. Marcos Augusto dos Santos",
  founder: "Marcos Augusto dos Santos",
  slogan: "A justiça é um direito de todos",
  description:
    "Escritório de advocacia em Bom Jesus dos Perdões - SP com atendimento jurídico personalizado para pessoas e empresas: direito trabalhista, criminal, médico, família, contratos, seguros e acidentes de trânsito, advocacia mensal para empresas e consultoria imobiliária.",
  telephone: "+55-11-95328-9714",
  telephoneDisplay: "(11) 95328-9714",
  email: "contato@msadvogados.site",
  whatsappUrl: "https://wa.me/5511953289714",
  address: {
    streetAddress: "Rua São Geraldo, 194 - Centro",
    addressLocality: "Bom Jesus dos Perdões",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
  openingHoursDisplay: "Segunda a sexta, das 09:00 às 17:00",
  areaServed: "Bom Jesus dos Perdões e região",
  logo: `${SITE_URL}/images/footer-logo.png`,
  /** Perfis externos oficiais. Acrescente aqui Instagram, Google Business Profile, OAB, LinkedIn etc. */
  sameAs: ["https://www.facebook.com/msadvogadosbjp"],
} as const;

export const practiceAreas = [
  { name: "Direito do Trabalho (Reclamação Trabalhista)", description: "Atuação preventiva, consultiva e contenciosa, com foco na eliminação ou mitigação dos riscos trabalhistas." },
  { name: "Direito Criminal", description: "Defesa criminal com todo o know-how da equipe para o seu caso." },
  { name: "Direito Médico", description: "Ações envolvendo planos de saúde, garantia de liminares, internação e tratamentos emergenciais." },
  { name: "Ações de Família", description: "Pensão, guarda, visita, separação e divórcio." },
  { name: "Contratos", description: "Elaboração e análise de contratos para pessoas físicas e jurídicas." },
  { name: "Seguradoras e Acidentes de Trânsito", description: "Acidentes de trânsito, seguradoras de veículos, multas e suspensão/cassação da CNH." },
  { name: "Advocacia Mensal para Empresas", description: "Planos mensais de assessoria e contencioso empresarial que cabem no orçamento da empresa." },
  { name: "Consultoria em Transações Imobiliárias", description: "Assessoria na compra e venda de imóveis." },
] as const;

export const pages = [
  { path: "/", title: "Página inicial", md: "/index.md" },
  { path: "/sobre/", title: "Sobre o escritório", md: "/sobre.md" },
  { path: "/contato/", title: "Contato", md: "/contato.md" },
  { path: "/termos-de-uso/", title: "Termos de uso", md: "/termos-de-uso.md" },
  { path: "/politica-de-privacidade/", title: "Política de privacidade", md: "/politica-de-privacidade.md" },
] as const;

/** Grafo JSON-LD (schema.org) da página informada. */
export function buildJsonLd(pagePath: string, pageTitle: string, pageType: string = "WebPage") {
  const orgId = `${SITE_URL}/#organization`;
  const siteId = `${SITE_URL}/#website`;
  const pageUrl = `${SITE_URL}${pagePath}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LegalService", "LocalBusiness", "Organization"],
        "@id": orgId,
        name: firm.name,
        legalName: firm.legalName,
        alternateName: firm.legalName,
        slogan: firm.slogan,
        description: firm.description,
        url: `${SITE_URL}/`,
        logo: { "@type": "ImageObject", url: firm.logo },
        image: firm.logo,
        telephone: firm.telephone,
        email: firm.email,
        address: { "@type": "PostalAddress", ...firm.address },
        areaServed: firm.areaServed,
        priceRange: "$$",
        founder: { "@type": "Person", name: firm.founder, jobTitle: "Advogado" },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: firm.openingHours.days,
          opens: firm.openingHours.opens,
          closes: firm.openingHours.closes,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: firm.telephone,
            email: firm.email,
            url: `${SITE_URL}/contato/`,
            availableLanguage: "Portuguese",
            areaServed: "BR",
          },
        ],
        knowsAbout: practiceAreas.map((area) => area.name),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Áreas de atuação",
          itemListElement: practiceAreas.map((area) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: area.name, description: area.description, provider: { "@id": orgId } },
          })),
        },
        sameAs: firm.sameAs,
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: `${SITE_URL}/`,
        name: firm.name,
        inLanguage: "pt-BR",
        publisher: { "@id": orgId },
      },
      {
        "@type": pageType,
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageTitle,
        inLanguage: "pt-BR",
        isPartOf: { "@id": siteId },
        about: { "@id": orgId },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Página inicial", item: `${SITE_URL}/` },
          ...(pagePath === "/" ? [] : [{ "@type": "ListItem", position: 2, name: pageTitle, item: pageUrl }]),
        ],
      },
    ],
  };
}
