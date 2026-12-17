/*
 * WebMCP: ferramentas expostas a agentes que rodam no navegador
 * (navigator.modelContext). Registradas no carregamento da página.
 */
(function () {
  var mc = typeof navigator !== "undefined" && navigator.modelContext;
  if (!mc || typeof mc.registerTool !== "function") return;

  var firm = {
    name: "MS Advogados",
    legalName: "MS Advogados de Dr. Marcos Augusto dos Santos",
    telephone: "+55 11 95328-9714",
    email: "contato@msadvogados.site",
    whatsapp: "https://wa.me/5511953289714",
    address: "Rua São Geraldo, 194 - Centro, Bom Jesus dos Perdões - SP, Brasil",
    openingHours: "Segunda a sexta, das 09:00 às 17:00",
    pages: {
      sobre: "https://msadvogados.site/sobre/",
      contato: "https://msadvogados.site/contato/",
      termos: "https://msadvogados.site/termos-de-uso/",
      privacidade: "https://msadvogados.site/politica-de-privacidade/"
    }
  };
  var areas = [
    "Direito do Trabalho (Reclamação Trabalhista)",
    "Direito Criminal",
    "Direito Médico (planos de saúde, liminares, internação)",
    "Ações de Família (pensão, guarda, visita, divórcio)",
    "Contratos para pessoas físicas e jurídicas",
    "Seguradoras e acidentes de trânsito",
    "Advocacia Mensal para empresas",
    "Consultoria em transações imobiliárias"
  ];
  var text = function (value) {
    return { content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }] };
  };
  var register = function (tool) {
    try { mc.registerTool(tool); } catch (error) { console.warn("[WebMCP]", tool.name, error); }
  };

  register({
    name: "get_firm_info",
    description: "Retorna nome, endereço, horário de atendimento e contatos (telefone, e-mail, WhatsApp) da MS Advogados.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: function () { return text(firm); }
  });

  register({
    name: "list_practice_areas",
    description: "Lista as áreas de atuação jurídica da MS Advogados.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: function () { return text(areas); }
  });

  register({
    name: "request_consultation",
    description: "Abre o WhatsApp da MS Advogados com uma mensagem pré-preenchida pedindo uma consulta. O usuário ainda precisa confirmar o envio no WhatsApp.",
    inputSchema: {
      type: "object",
      properties: {
        nome: { type: "string", description: "Nome completo" },
        email: { type: "string", description: "E-mail para retorno" },
        telefone: { type: "string", description: "Telefone com DDD" },
        mensagem: { type: "string", description: "Breve descrição do caso" }
      },
      required: ["nome", "telefone", "mensagem"]
    },
    execute: function (input) {
      input = input || {};
      var message = [
        "Olá, MS Advogados. Gostaria de solicitar uma consulta.",
        "",
        "Nome: " + (input.nome || "Não informado"),
        "E-mail: " + (input.email || "Não informado"),
        "Telefone: " + (input.telefone || "Não informado"),
        "Mensagem: " + (input.mensagem || "Não informada")
      ].join("\n");
      var url = firm.whatsapp + "?text=" + encodeURIComponent(message);
      window.open(url, "_blank", "noopener,noreferrer");
      return text("WhatsApp aberto com a mensagem pré-preenchida: " + url);
    }
  });
})();
