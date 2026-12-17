import { type FormEvent, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock3,
  Facebook,
  Gavel,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const logoUrl = "/images/footer-logo.png";
const footerLogoUrl = "/images/footer-logo.png";
const facebookUrl = "https://www.facebook.com/msadvogadosbjp";
const privacyUrl = "/politica-de-privacidade/";
const whatsappUrl = "https://wa.me/5511953289714";
const telUrl = "tel:+5511953289714";
// Formulários anotados para WebMCP declarativo (agentes no navegador).
const consultFormTool = { toolname: "request_consultation", tooldescription: "Solicita uma consulta à MS Advogados: envia nome, e-mail, telefone com DDD e mensagem pelo WhatsApp do escritório." } as Record<string, string>;

const practiceAreas = [
  {
    index: "01",
    eyebrow: "Direito Empresarial",
    title: "Reclamação Trabalhista",
    intro: "trabalhista",
    text: "Atuamos na esfera preventiva, em âmbito consultivo e contencioso, com foco na eliminação ou mitigação dos riscos trabalhistas.",
    image: "/images/h6-circle-img-3.jpg",
  },
  {
    index: "02",
    eyebrow: "Direito Criminal",
    title: "Direito Criminal",
    intro: "No Caminho da Lei",
    text: "Utilizamos todo nosso know-how para oferecer a melhor defesa para seu caso.",
    image: "/images/h6-circle-img-1.jpg",
  },
  {
    index: "03",
    eyebrow: "Direito Médico",
    title: "Direito Médico",
    intro: "Danos pessoais",
    text: "Ações envolvendo planos de saúde, garantia de liminares, internação e tratamentos emergenciais.",
    image: "/images/h6-circle-img-2.jpg",
  },
  {
    index: "04",
    eyebrow: "Ações de Família",
    title: "Ações de Família",
    intro: "separação/divórcio",
    text: "Ampla atuação na área do direito de família em ações de pensão, guarda, visita e divórcio.",
    image: "/images/h6-circle-img-8.jpg",
  },
  {
    index: "05",
    eyebrow: "CONTRATOS",
    title: "Para pessoas físicas e jurídicas",
    intro: "contratos",
    text: "Atuamos na elaboração e análise de contratos tanto para pessoas físicas como jurídicas proporcionando maior segurança no seu dia a dia.",
    image: "/images/h6-circle-img-4.jpg",
  },
  {
    index: "06",
    eyebrow: "Seguradoras e acidentes de trânsito",
    title: "Seguradoras e acidentes de trânsito",
    intro: "Danos ao veículo",
    text: "Possuímos ampla atuação em causas de acidentes de trânsito, seguradora de veículos, multas e suspensão/cassação de carteira de motorista.",
    image: "/images/h6-circle-img-5.jpg",
  },
  {
    index: "07",
    eyebrow: "Advocacia Mensal",
    title: "Advocacia Mensal",
    intro: "contencioso empresarial",
    text: "Possuímos planos que cabem no bolso da sua empresa para que você se preocupe apenas com a gestão do negócio.",
    image: "/images/h6-circle-img-6.jpg",
  },
  {
    index: "08",
    eyebrow: "Consultoria em transações imobiliárias",
    title: "Consultoria em transações imobiliárias",
    intro: "No Caminho da Lei",
    text: "Na hora de comprar ou vender seu imóvel não deixe de contar com nossa assessoria.",
    image: "/images/h6-circle-img-7.jpg",
  },
];

const services = [
  ["Nossa prioridade é você", "Para nossa equipe, o nosso maior objetivo é cuidar de você"],
  ["Ideias inteligentes para você", "Nosso trabalho vai muito além de descomplicar o juridiquês, queremos ser parte do seu sucesso."],
  ["Vamos até você", "Fazemos atendimento em empresas para pequenos e grandes grupos."],
  ["Na busca dos melhores resultados", "Sempre buscamos o melhor resultado para seu caso."],
  ["Facilitação na cobrança", "Nosso objetivo é facilitar sua vida, por isso oferecemos as mais varias formas de pagamento."],
  ["Consultas com horário marcado", "Para nossa equipe, o nosso maior objetivo é cuidar de você"],
  ["Segurança de dados", "Sabemos que seus dados são muito importantes e garantimos o sigilo de suas informações."],
  ["Agende sua consulta online", "Investimos em tecnologia para te trazer comodidade, agende sua consulta online agora mesmo"],
  ["Consulta e atendimento via teleconferência", "Sem tempo para vir até nós? Agende seu atendimento por teleconferência."],
];

const posts = [
  {
    date: "20/03/2020",
    category: "Direito tributário",
    title: "Aprovada Resolução nº 152/2020, que prorroga o prazo para pagamento dos tributos federais no âmbito do Simples Nacional",
    excerpt: "O Comitê Gestor do Simples Nacional (CGSN) aprovou a Resolução CGSN nº 152, de 18 de março de 2020, que prorroga o prazo para pagamento dos tributos",
    url: "https://msadvogados.site/aprovada-resolucao-no-152-2020-que-prorroga-o-prazo-para-pagamento-dos-tributos-federais-no-ambito-do-simples-nacional/",
  },
  {
    date: "20/03/2020",
    category: "Direito do trabalho",
    title: "Conheça 15 direitos trabalhistas previstos na CLT",
    excerpt: "Atualmente muito se discute sobre as condições de trabalho, mas é sempre necessário relembrar quais são os principais direitos",
    url: "https://msadvogados.site/conheca-15-direitos-trabalhistas-previstos-na-clt/",
  },
  {
    date: "20/03/2020",
    category: "Direito do trabalho",
    title: "DIREITOS TRABALHISTAS – RESPOSTAS PRÁTICAS E ATUALIZADAS",
    excerpt: "Foi-se o tempo em que as empresas dispunham de profissionais de recursos humanos que despendiam da maior parte de sua jornada de trabalho especificamente",
    url: "https://msadvogados.site/direitos-trabalhistas-respostas-praticas-e-atualizadas/",
  },
  {
    date: "20/03/2020",
    category: "Direito do trabalho",
    title: "As 10 mudanças mais importantes da Reforma Trabalhista",
    excerpt: "Muito se tem falado sobre a Reforma Trabalhista, contudo, é importante que se receba com bons olhos a evolução das antigas",
    url: "https://msadvogados.site/as-10-mudancas-mais-importantes-da-reforma-trabalhista/",
  },
  {
    date: "20/03/2020",
    category: "Gestão",
    title: "Reforma trabalhista: entenda o que muda na gestão de benefícios da empresa",
    excerpt: "Uma dúvida bastante comum sobre os impactos da reforma trabalhista e a gestão de benefícios da empresa.",
    url: "https://msadvogados.site/reforma-trabalhista-entenda-o-que-muda-na-gestao-de-beneficios-da-empresa/",
  },
  {
    date: "20/03/2020",
    category: "Atualidades",
    title: "Medidas de Bolsonaro contra crise agravam ‘reforma’ trabalhista, alerta Dieese",
    excerpt: "Economia. Coronavírus. “Governo vai na mesma linha de retirar renda da mão dos trabalhadores”, avalia.",
    url: "https://msadvogados.site/medidas-de-bolsonaro-contra-crise-agravam-reforma-trabalhista-alerta-dieese/",
  },
];

function SectionHeading({ kicker, title, text, light = false }: { kicker: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? "section-heading--light" : ""}`}>
      <span className="eyebrow">{kicker}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [cookieOpen, setCookieOpen] = useState(true);

  const closeMenu = () => setMenuOpen(false);
  const handleWhatsAppSubmit = (event: FormEvent<HTMLFormElement>, formName: string) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      `Olá, MS Advogados. Gostaria de solicitar ${formName}.`,
      "",
      `Nome: ${data.get("nome") || "Não informado"}`,
      `E-mail: ${data.get("email") || "Não informado"}`,
      `Telefone: ${data.get("telefone") || "Não informado"}`,
      `Mensagem: ${data.get("mensagem") || "Não informada"}`,
    ].join("\n");
    window.open(`${whatsappUrl}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setFormSent(true);
    event.currentTarget.reset();
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Pular para o conteúdo</a>
      <header className="site-header">
        <div className="topline">
          <div className="container topline__inner">
            <span>Atendimento personalizado para pessoas e empresas</span>
            <div className="topline__links">
              <a href={telUrl}><Phone size={14} /> (11) 95328-9714</a>
              <a href="mailto:contato@msadvogados.site"><Mail size={14} /> contato@msadvogados.site</a>
            </div>
          </div>
        </div>
        <div className="container nav-wrap">
          <a className="brand" href="#top" aria-label="MS Advogados - início">
            <img src={logoUrl} alt="Logo MS Advogados" />
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen((value) => !value)}>
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
          <nav className={`main-nav ${menuOpen ? "main-nav--open" : ""}`} aria-label="Navegação principal">
            <a href="#top" onClick={closeMenu}>Home</a>
            <a href="#areas" onClick={closeMenu}>Áreas de Atuação</a>
            <a href="#services" onClick={closeMenu}>Serviços</a>
            <a href="#blog" onClick={closeMenu}>Blog</a>
            <a href="/sobre/" onClick={closeMenu}>Sobre</a>
            <a href="/contato/" onClick={closeMenu}>Contato</a>
            <a className="nav-social" href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook da MS Advogados"><Facebook size={17} /></a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="top">
          <div className="hero__wash" />
          <div className="container hero__grid">
            <div className="hero__copy reveal-up">
              <span className="eyebrow eyebrow--gold">MS ADVOGADOS · BOM JESUS DOS PERDÕES</span>
              <h1>A justiça é um direito <em>de todos.</em></h1>
              <p>Por isso, na msadvogados, lutamos sempre para garantir esse direito.</p>
              <div className="hero__actions">
                <a className="button button--gold" href="#contact">Fale com a nossa equipe <ArrowRight size={17} /></a>
                <a className="hero__scroll" href="#areas"><span>Descubra nossas áreas</span><ArrowDown size={17} /></a>
              </div>
            </div>
            <div className="consult-card reveal-up reveal-up--delay">
              <div className="consult-card__tag"><Sparkles size={14} /> Atendimento sob medida</div>
              <h2>Faça-nos uma consulta.</h2>
              <p>Assim que você entrar em contato, nossa equipe de especialistas lhe retornará.</p>
              <form {...consultFormTool} onSubmit={(event) => handleWhatsAppSubmit(event, "uma consulta") }>
                <label><span className="sr-only">Nome</span><input required name="nome" type="text" placeholder="Nome" /></label>
                <label><span className="sr-only">E-mail</span><input required name="email" type="email" placeholder="E-mail" /></label>
                <label><span className="sr-only">Com DDD</span><input required name="telefone" type="tel" placeholder="Com DDD" /></label>
                <label><span className="sr-only">Mensagem</span><textarea required name="mensagem" placeholder="Mensagem" rows={3} /></label>
                <label className="consent"><input required type="checkbox" /> <span>Li e aceito os <a href={privacyUrl} target="_blank" rel="noreferrer">Termos de Políticas de privacidade.</a></span></label>
                <button className="button button--coral" type="submit">{formSent ? "Mensagem enviada" : "Enviar consulta"} <ArrowUpRight size={17} /></button>
              </form>
              <span className="privacy-note"><ShieldCheck size={15} /> 100% de Privacidade Garantida.</span>
            </div>
          </div>
          <div className="hero__side-label">MS ADVOGADOS <span>·</span> 2020—2026</div>
        </section>

        <section className="intro-strip">
          <div className="container intro-strip__inner">
            <div className="intro-strip__number">01<span>/</span><small>04</small></div>
            <p>Experiência jurídica com <strong>escuta, estratégia e proximidade</strong> para cuidar do que realmente importa.</p>
            <div className="intro-strip__line" />
            <Scale size={28} strokeWidth={1.2} />
          </div>
        </section>

        <section className="areas section" id="areas">
          <div className="container">
            <div className="section-topline"><span>01 — Áreas de atuação</span><span>Conheça nossa experiência</span></div>
            <SectionHeading kicker="Onde podemos ajudar" title="Direito com visão humana." text="Atuamos de forma consultiva e contenciosa, oferecendo segurança para decisões importantes e clareza em cada etapa." />
            <div className="areas-grid">
              {practiceAreas.map((area) => (
                <article className="area-card" key={area.index}>
                  <div className="area-card__image-wrap"><img src={area.image} alt="" /><span className="area-card__index">{area.index}</span></div>
                  <div className="area-card__body">
                    <span className="area-card__eyebrow">{area.eyebrow}</span>
                    <h3>{area.title}</h3>
                    <span className="area-card__intro">{area.intro}</span>
                    <p>{area.text}</p>
                    <a className="text-link" href="#contact">Saiba mais <ArrowUpRight size={15} /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services section section--dark" id="services">
          <div className="container services__layout">
            <div className="services__intro">
              <div className="section-topline section-topline--light"><span>02 — Serviços</span><span>Como trabalhamos</span></div>
              <SectionHeading light kicker="Nossa prioridade é você" title="Mais que descomplicar o juridiquês." text="Nosso trabalho vai muito além: queremos ser parte do seu sucesso, com atendimento próximo e soluções que façam sentido para a sua realidade." />
              <a className="button button--outline-light" href="#contact">Conheça nosso atendimento <ArrowRight size={17} /></a>
            </div>
            <div className="services__list">
              {services.map(([title, text], index) => (
                <div className="service-row" key={title}>
                  <span className="service-row__number">0{index + 1}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                  <ArrowUpRight className="service-row__arrow" size={18} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="statement section">
          <div className="container statement__inner">
            <div className="statement__mark"><Gavel size={25} /></div>
            <blockquote>“Entre em contato agora mesmo, deixe a gente lutar por você!”</blockquote>
            <a className="button button--dark" href="#contact">Entre em contato agora <ArrowRight size={17} /></a>
          </div>
        </section>

        <section className="blog section" id="blog">
          <div className="container">
            <div className="section-topline"><span>03 — Últimas postagens</span><span>Informação para decidir melhor</span></div>
            <SectionHeading kicker="Conteúdo jurídico" title="Ideias que ajudam você a seguir em frente." text="Acompanhe nossas publicações e fique por dentro dos seus direitos." />
            <div className="posts-grid">
              {posts.map((post, index) => (
                <article className="post-card" key={post.title}>
                  <div className="post-card__meta"><span>{post.category}</span><time>{post.date}</time></div>
                  <span className="post-card__index">{String(index + 1).padStart(2, "0")}</span>
                  <h3><a href={post.url} target="_blank" rel="noreferrer">{post.title}</a></h3>
                  <p>{post.excerpt}</p>
                  <a className="text-link" href={post.url} target="_blank" rel="noreferrer">Read More <ArrowRight size={15} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="container contact__layout">
            <div className="contact__copy">
              <div className="section-topline section-topline--light"><span>04 — Entre em contato</span><span>Estamos aqui para ouvir</span></div>
              <SectionHeading light kicker="Fale com a MS Advogados" title="Vamos conversar sobre o seu caso." text="Nossa equipe está pronta para entender sua necessidade e indicar o melhor caminho." />
              <div className="contact-details">
                <a href="mailto:contato@msadvogados.site"><Mail size={18} /><span><small>E-mail</small>contato@msadvogados.site</span></a>
                <a href={telUrl}><Phone size={18} /><span><small>Telefone</small>(11) 95328-9714</span></a>
                <a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} /><span><small>WhatsApp</small>(11) 95328-9714</span></a>
                <div><MapPin size={18} /><span><small>Endereço</small>Rua São Geraldo, 194 - Centro<br />Bom Jesus dos Perdões - SP</span></div>
                <div><Clock3 size={18} /><span><small>Horário de funcionamento</small>09:00hs as 17:00 hs<br />Funcionamento Seg. a Sex.</span></div>
              </div>
              <div className="social-row"><span>Conecte-se conosco</span><a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={17} /></a><a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a></div>
            </div>
            <div className="contact__form-wrap">
              <div className="contact__form-heading"><span>Agende sua consulta online</span><strong>Conte-nos como podemos ajudar.</strong></div>
              <form className="contact-form" {...consultFormTool} onSubmit={(event) => handleWhatsAppSubmit(event, "um atendimento") }>
                <div className="form-grid"><label><span>Seu nome</span><input required name="nome" type="text" placeholder="Como podemos chamar você?" /></label><label><span>Seu e-mail</span><input required name="email" type="email" placeholder="voce@email.com" /></label></div>
                <label><span>Telefone</span><input required name="telefone" type="tel" placeholder="Com DDD" /></label>
                <label><span>Mensagem</span><textarea required name="mensagem" placeholder="Escreva brevemente como podemos ajudar" rows={5} /></label>
                <label className="consent consent--dark"><input required type="checkbox" /><span>Li e aceito os <a href={privacyUrl} target="_blank" rel="noreferrer">Termos de Políticas de privacidade.</a></span></label>
                <button className="button button--coral" type="submit">{formSent ? "Mensagem enviada" : "Enviar mensagem"} <ArrowRight size={17} /></button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer__top"><a className="brand brand--footer" href="#top"><img src={footerLogoUrl} alt="Marcos Augusto dos Santos Advogados" /></a><p>© Copyright – Todos os Direitos Reservados a MS Advogados de Dr. Marcos Augusto dos Santos. Site Desenvolvido por Gestão Express.</p><a href="#top" className="back-top">Voltar ao topo <ArrowUpRight size={15} /></a></div>
        <div className="container footer__bottom"><span>Advogado Marcos Augusto dos Santos</span><a href="/sobre/">Sobre</a><a href="/contato/">Contato</a><a href="/termos-de-uso/">Termos de uso</a><a href={privacyUrl}>Política de privacidade</a><a href={telUrl}>(11) 95328-9714</a><a href="mailto:contato@msadvogados.site">contato@msadvogados.site</a><span>Bom Jesus dos Perdões — SP</span></div>
      </footer>

      <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Falar com a MS Advogados pelo WhatsApp" title="Falar pelo WhatsApp"><MessageCircle size={25} /></a>

      {cookieOpen && <aside className="cookie-banner" aria-label="Aviso de cookies"><div><strong>Privacidade e cookies</strong><p>Usamos cookies em nosso site para fornecer a experiência mais relevante, lembrando suas preferências e visitas repetidas.</p></div><div className="cookie-banner__actions"><a href={privacyUrl} target="_blank" rel="noreferrer">Saiba mais</a><button type="button" onClick={() => setCookieOpen(false)}><Check size={15} /> Aceitar</button></div></aside>}
    </div>
  );
}
