import { useEffect } from "react";
import FileLibrary from "./pages/FileLibrary";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const isPrivacy = pathname === "/politica-de-privacidade";
  const isFiles = pathname === "/arquivos";
  useEffect(() => {
    const title = isPrivacy ? "Política de Privacidade | MS Advogados" : isFiles ? "Arquivos | MS Advogados" : "MS Advogados — A justiça é um direito de todos";
    const description = isPrivacy
      ? "Política de privacidade da MS Advogados de Dr. Marcos Augusto dos Santos."
      : isFiles ? "Biblioteca interna de arquivos da MS Advogados." : "MS Advogados em Bom Jesus dos Perdões - SP. Atendimento jurídico personalizado em direito trabalhista, criminal, médico, família e empresarial.";
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[name="robots"]')?.setAttribute("content", isFiles ? "noindex, nofollow" : "index, follow, max-image-preview:large");
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `https://msadvogados.site${isPrivacy ? "/politica-de-privacidade/" : isFiles ? "/arquivos/" : "/"}`);
  }, [isFiles, isPrivacy]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "MS Advogados de Dr. Marcos Augusto dos Santos",
    url: `https://msadvogados.site${isPrivacy ? "/politica-de-privacidade/" : "/"}`,
    telephone: "+55-11-95328-9714",
    email: "contato@msadvogados.site",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua São Geraldo, 194 - Centro",
      addressLocality: "Bom Jesus dos Perdões",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    areaServed: "Bom Jesus dos Perdões e região",
    sameAs: ["https://www.facebook.com/msadvogadosbjp"],
  };

  // make sure to consider if you need authentication for certain routes
  return (
    <>
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      {isFiles ? <FileLibrary /> : isPrivacy ? <Privacy /> : <Home />}
    </>
  );
}
