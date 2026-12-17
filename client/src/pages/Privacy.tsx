import { ArrowLeft, ArrowUpRight, Facebook, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";

const logoUrl = "/images/footer-logo.png";
const footerLogoUrl = "/images/footer-logo.png";
const facebookUrl = "https://www.facebook.com/msadvogadosbjp";
const whatsappUrl = "https://wa.me/5511953289714";

const sections = [
  { id: "quem-somos", title: "Quem somos", content: <p>O endereço do nosso site é: <a href="https://msadvogados.site">https://msadvogados.site</a>.</p> },
  {
    id: "dados",
    title: "Quais dados pessoais coletamos e porque",
    content: <>
      <h3>Comentários</h3>
      <p>Quando os visitantes deixam comentários no site, coletamos os dados mostrados no formulário de comentários, além do endereço de IP e de dados do navegador do visitante, para auxiliar na detecção de spam.</p>
      <p>Uma sequência anonimizada de caracteres criada a partir do seu e-mail (também chamada de hash) poderá ser enviada para o Gravatar para verificar se você usa o serviço. A política de privacidade do Gravatar está disponível <a href="https://automattic.com/privacy/" target="_blank" rel="noreferrer">aqui</a>. Depois da aprovação do seu comentário, a foto do seu perfil fica visível publicamente junto de seu comentário.</p>
      <h3>Mídia</h3>
      <p>Se você envia imagens para o site, evite enviar as que contenham dados de localização incorporados (EXIF GPS). Visitantes podem baixar estas imagens do site e extrair delas seus dados de localização.</p>
      <h3>Formulários de contato</h3>
      <p>As informações enviadas pelos formulários de contato são utilizadas exclusivamente para retornar o contato solicitado e prestar o atendimento necessário.</p>
      <h3>Cookies</h3>
      <p>Ao deixar um comentário no site, você poderá optar por salvar seu nome, e-mail e site nos cookies. Isso visa seu conforto, assim você não precisará preencher seus dados novamente quando fizer outro comentário. Esses cookies duram um ano.</p>
      <p>Se você tem uma conta e acessa este site, um cookie temporário será criado para determinar se seu navegador aceita cookies. Ele não contém nenhum dado pessoal e será descartado quando você fechar seu navegador.</p>
      <p>Quando você acessa sua conta no site, também criamos vários cookies para salvar os dados da sua conta e suas escolhas de exibição de tela. Cookies de login são mantidos por dois dias e cookies de opções de tela por um ano. Se você selecionar “Lembrar-me”, seu acesso será mantido por duas semanas. Se você se desconectar da sua conta, os cookies de login serão removidos.</p>
      <p>Se você editar ou publicar um artigo, um cookie adicional será salvo no seu navegador. Este cookie não inclui nenhum dado pessoal e simplesmente indica o ID do post referente ao artigo que você acabou de editar. Ele expira depois de 1 dia.</p>
    </>,
  },
  {
    id: "incorporada",
    title: "Mídia incorporada de outros sites",
    content: <p>Artigos neste site podem incluir conteúdo incorporado como, por exemplo, vídeos, imagens, artigos, etc. Conteúdos incorporados de outros sites se comportam exatamente da mesma forma como se o visitante estivesse visitando o outro site.</p>,
  },
  { id: "analises", title: "Análises", content: <p>Podemos utilizar informações de navegação de forma agregada para compreender como o site é utilizado e aprimorar a experiência dos visitantes.</p> },
  { id: "compartilhamento", title: "Com quem partilhamos seus dados", content: <p>Se você solicitar uma redefinição de senha, seu endereço de IP será incluído no e-mail de redefinição de senha.</p> },
  {
    id: "retencao",
    title: "Por quanto tempo mantemos os seus dados",
    content: <p>Se você deixar um comentário, o comentário e os seus metadados são conservados indefinidamente. Fazemos isso para que seja possível reconhecer e aprovar automaticamente qualquer comentário posterior ao invés de retê-lo para moderação.</p>,
  },
  {
    id: "direitos",
    title: "Quais os seus direitos sobre seus dados",
    content: <p>Se você tiver uma conta neste site ou se tiver deixado comentários, pode solicitar um arquivo exportado dos dados pessoais que mantemos sobre você, inclusive quaisquer dados que nos tenha fornecido. Também pode solicitar que removamos qualquer dado pessoal que mantemos sobre você. Isto não inclui nenhuns dados que somos obrigados a manter para propósitos administrativos, legais ou de segurança.</p>,
  },
  { id: "envio", title: "Para onde enviamos seus dados", content: <p>Comentários de visitantes podem ser marcados por um serviço automático de detecção de spam.</p> },
  { id: "contato", title: "Suas informações de contato", content: <p>Para dúvidas sobre privacidade, tratamento de dados ou para exercer seus direitos, entre em contato conosco pelo e-mail <a href="mailto:contato@msadvogados.site">contato@msadvogados.site</a>.</p> },
  {
    id: "adicionais",
    title: "Informações adicionais",
    content: <>
      <h3>Como protegemos seus dados</h3>
      <p>Adotamos medidas razoáveis para proteger as informações recebidas e preservar o sigilo dos dados tratados pela equipe.</p>
      <h3>Quais são nossos procedimentos contra violação de dados</h3>
      <p>Em caso de suspeita de violação, avaliamos o ocorrido e adotamos as medidas cabíveis para reduzir riscos e proteger os titulares.</p>
      <h3>De quais terceiros nós recebemos dados</h3>
      <p>Não recebemos dados pessoais de terceiros para finalidades diferentes das descritas nesta política.</p>
      <h3>Quais tomadas de decisão ou análises de perfil automatizadas fazemos com os dados de usuários</h3>
      <p>Não realizamos tomadas de decisão ou análises de perfil automatizadas que produzam efeitos relevantes sobre os usuários.</p>
      <h3>Requisitos obrigatórios de divulgação para sua categoria profissional</h3>
      <p>As informações profissionais e de contato apresentadas neste site são divulgadas para possibilitar o atendimento aos clientes e visitantes.</p>
    </>,
  },
];

export default function Privacy() {
  return (
    <div className="privacy-page">
      <header className="site-header">
        <div className="topline"><div className="container topline__inner"><span>Atendimento personalizado para pessoas e empresas</span><div className="topline__links"><a href="tel:+5511953289714"><Phone size={14} /> (11) 95328-9714</a><a href="mailto:contato@msadvogados.site"><Mail size={14} /> contato@msadvogados.site</a></div></div></div>
        <div className="container nav-wrap"><a className="brand" href="/"><img src={logoUrl} alt="Logo MS Advogados" /></a><nav className="main-nav" aria-label="Navegação principal"><a href="/">Home</a><a href="/#areas">Áreas de Atuação</a><a href="/#services">Serviços</a><a href="/#blog">Blog</a><a href="/sobre/">Sobre</a><a href="/contato/">Contato</a><a className="nav-social" href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={17} /></a></nav></div>
      </header>
      <main>
        <section className="privacy-hero"><div className="container"><span className="eyebrow eyebrow--gold">MS ADVOGADOS · TRANSPARÊNCIA E SEGURANÇA</span><h1>Política de <em>privacidade.</em></h1><div className="privacy-breadcrumb"><a href="/">Página inicial</a><span>/</span><strong>Política de privacidade</strong></div></div></section>
        <section className="privacy-content section"><div className="container privacy-layout"><aside className="privacy-aside"><div className="privacy-aside__card"><ShieldCheck size={24} /><strong>Sua privacidade importa.</strong><p>Esta política explica quais dados podem ser coletados, por que são utilizados e quais são os seus direitos.</p></div><nav className="privacy-index" aria-label="Índice da política"><span>Nesta página</span>{sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}</nav><a className="text-link" href="/" ><ArrowLeft size={15} /> Voltar para a home</a></aside><article className="privacy-article">{sections.map((section, index) => <section id={section.id} className="privacy-section" key={section.id}><span className="privacy-section__number">{String(index + 1).padStart(2, "0")}</span><div><h2>{section.title}</h2>{section.content}</div></section>)}</article></div></section>
      </main>
      <footer className="site-footer"><div className="container footer__top"><a className="brand brand--footer" href="/"><img src={footerLogoUrl} alt="Marcos Augusto dos Santos Advogados" /></a><p>© Copyright – Todos os Direitos Reservados a MS Advogados de Dr. Marcos Augusto dos Santos</p><a href="/" className="back-top">Voltar para a home <ArrowUpRight size={15} /></a></div><div className="container footer__bottom"><span>Advogado Marcos Augusto dos Santos</span><a href="/sobre/">Sobre</a><a href="/contato/">Contato</a><a href="/termos-de-uso/">Termos de uso</a><a href="/politica-de-privacidade/">Política de privacidade</a><span>Bom Jesus dos Perdões — SP</span></div></footer>
      <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Falar com a MS Advogados pelo WhatsApp" title="Falar pelo WhatsApp"><MessageCircle size={25} /></a>
    </div>
  );
}
