export const questions = [
  {
    id: "presence",
    label: "Presença atual",
    question: "Como seu negócio aparece na internet hoje?",
    options: [
      {
        value: "none",
        label: "Ainda não tenho site",
        detail: "Uso redes sociais, indicação ou estou começando.",
      },
      {
        value: "old",
        label: "Tenho um site, mas está antigo",
        detail: "A imagem ou a experiência já não representam o negócio.",
      },
      {
        value: "good",
        label: "Já tenho um site funcionando bem",
        detail: "Quero melhorar aquisição, campanhas ou uma parte específica.",
      },
    ],
  },
  {
    id: "goal",
    label: "Objetivo",
    question: "Qual é o principal objetivo agora?",
    options: [
      {
        value: "brand",
        label: "Apresentar melhor a empresa",
        detail: "Quero mais clareza, credibilidade e uma presença própria.",
      },
      {
        value: "leads",
        label: "Receber mais contatos",
        detail: "Quero levar pessoas até WhatsApp, formulário ou agendamento.",
      },
      {
        value: "sell",
        label: "Vender produtos online",
        detail: "Preciso de catálogo, carrinho e uma estrutura de compra.",
      },
      {
        value: "traffic",
        label: "Atrair tráfego com Google Ads",
        detail: "Já tenho uma oferta e quero avaliar campanhas de pesquisa.",
      },
      { value: "app", label: "Criar um aplicativo ou sistema", detail: "Quero digitalizar uma rotina, oferecer um produto ou conectar processos." },
    ],
  },
  {
    id: "campaign",
    label: "Campanha",
    question:
      "Você precisa de uma página específica para uma oferta ou campanha?",
    options: [
      {
        value: "yes",
        label: "Sim",
        detail: "Uma página focada em uma ação principal faria sentido.",
      },
      {
        value: "no",
        label: "Não",
        detail: "Preciso apresentar o negócio de forma mais ampla.",
      },
      {
        value: "unsure",
        label: "Ainda não sei",
        detail: "Quero entender qual formato é mais adequado.",
      },
    ],
  },
  {
    id: "payment",
    label: "Venda online",
    question: "O cliente precisa pagar diretamente pelo site?",
    options: [
      {
        value: "yes",
        label: "Sim",
        detail: "Preciso de checkout e meios de pagamento.",
      },
      {
        value: "no",
        label: "Não",
        detail: "O contato ou fechamento acontece por outro canal.",
      },
    ],
  },
  {
    id: "priority",
    label: "Prioridade",
    question: "O que mais pesa na decisão do projeto?",
    options: [
      {
        value: "image",
        label: "Posicionamento e imagem",
        detail: "Quero que a empresa pareça mais profissional.",
      },
      {
        value: "contact",
        label: "Gerar contatos",
        detail: "Quero tornar o caminho até o atendimento mais claro.",
      },
      {
        value: "operation",
        label: "Operação de venda",
        detail: "Preciso estruturar catálogo, pagamento e gestão.",
      },
      {
        value: "acquisition",
        label: "Aquisição de tráfego",
        detail: "Quero testar demanda e campanhas de Google Ads.",
      },
    ],
  },
] as const;

type AnswerMap = Record<string, string>;

type Recommendation = {
  title: string;
  eyebrow: string;
  description: string;
  price: string;
  href: string;
  whatsapp: string;
  points: string[];
};

export const getRecommendation = (answers: AnswerMap): Recommendation => {
  const goal = answers.goal;
  const payment = answers.payment;
  const campaign = answers.campaign;
  const priority = answers.priority;
  const presence = answers.presence;

  if (goal === "app") {
    return {
      title: "Aplicativos", eyebrow: "Recomendação principal",
      description: "Seu projeto pede uma experiência digital própria. Vamos identificar a tarefa central, os perfis de usuário e o que precisa estar na primeira versão.",
      price: "Sob orçamento", href: "/servicos/aplicativos",
      whatsapp: "Olá, fiz o diagnóstico da Kubo Web e a recomendação foi Aplicativos. Quero conversar sobre minha ideia e os fluxos necessários.",
      points: ["Mapeamento de fluxos e usuários", "Protótipo navegável", "Arquitetura e integrações conforme escopo", "Validação em diferentes telas"],
    };
  }
  if (goal === "sell" || payment === "yes" || priority === "operation") {
    return {
      title: "Loja Virtual",
      eyebrow: "Recomendação principal",
      description:
        "Seu cenário pede uma estrutura de e-commerce. O próximo passo é mapear catálogo, pagamento, logística e a rotina que você precisa administrar depois da publicação.",
      price: "Sob orçamento",
      href: "/servicos/loja-virtual",
      whatsapp:
        "Olá, fiz o diagnóstico da Kubo Web e a recomendação foi Loja Virtual. Quero conversar sobre meu catálogo, pagamento e operação.",
      points: [
        "Catálogo e páginas de produto",
        "Carrinho e checkout",
        "Pagamento e frete conforme a solução",
        "Painel e integrações definidos no escopo",
      ],
    };
  }

  if (goal === "traffic" || priority === "acquisition") {
    return {
      title: "Google Ads",
      eyebrow: "Recomendação principal",
      description:
        "Seu objetivo está mais ligado à aquisição. Vale avaliar a oferta, a página de destino e a demanda de busca antes de definir campanha e orçamento de mídia.",
      price: "Sob orçamento",
      href: "/servicos/anuncios",
      whatsapp:
        "Olá, fiz o diagnóstico da Kubo Web e a recomendação foi Google Ads. Quero avaliar se campanhas fazem sentido para meu negócio.",
      points: [
        "Pesquisa de demanda e palavras-chave",
        "Estrutura de campanha",
        "Conversões e destinos",
        "Acompanhamento e ajustes",
      ],
    };
  }

  if (goal === "leads" || campaign === "yes" || priority === "contact") {
    return {
      title: "Landing Page",
      eyebrow: "Recomendação principal",
      description:
        "Uma página focada pode ser a melhor forma de apresentar uma oferta e conduzir o visitante até WhatsApp, formulário ou outra ação principal.",
      price: "A partir de R$ 697",
      href: "/servicos/landing-pages",
      whatsapp:
        "Olá, fiz o diagnóstico da Kubo Web e a recomendação foi Landing Page. Quero conversar sobre minha oferta e objetivo.",
      points: [
        "Mensagem e oferta organizadas",
        "CTA principal",
        "Design responsivo",
        "Integrações conforme campanha",
      ],
    };
  }

  return {
    title: "Site Institucional",
    eyebrow: "Recomendação principal",
    description:
      presence === "old"
        ? "Seu site atual parece ser o principal ponto a evoluir. Um novo site institucional pode atualizar posicionamento, estrutura, conteúdo e experiência mobile."
        : "Seu cenário pede uma presença mais completa para apresentar empresa, serviços, diferenciais e contato em um endereço próprio.",
    price: "A partir de R$ 1.497",
    href: "/servicos/sites-institucionais",
    whatsapp:
      "Olá, fiz o diagnóstico da Kubo Web e a recomendação foi Site Institucional. Quero conversar sobre meu projeto.",
    points: [
      "Estrutura de páginas",
      "Design sob medida",
      "Versão mobile e desktop",
      "Base técnica para indexação e contato",
    ],
  };
};
