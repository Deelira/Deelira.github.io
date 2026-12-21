
-- Conteúdo atual como rascunho e publicado inicial. Se já existir, não sobrescreve.
insert into public.portfolio_content (id, draft_data, published_data, published_at)
values (
  'principal',
  $portfolio_json${
  "version": 1,
  "sections": [
    {
      "id": "projetos",
      "label": "Projetos",
      "visible": true,
      "order": 1
    },
    {
      "id": "sistemas",
      "label": "Sistemas para testar",
      "visible": true,
      "order": 2
    },
    {
      "id": "nichos",
      "label": "Nichos",
      "visible": true,
      "order": 3
    },
    {
      "id": "servicos",
      "label": "Serviços",
      "visible": true,
      "order": 4
    },
    {
      "id": "precos",
      "label": "Preços",
      "visible": true,
      "order": 5
    },
    {
      "id": "processo",
      "label": "Processo",
      "visible": true,
      "order": 6
    },
    {
      "id": "sobre",
      "label": "Sobre",
      "visible": true,
      "order": 7
    },
    {
      "id": "contato",
      "label": "Contato",
      "visible": true,
      "order": 8
    }
  ],
  "hero": {
    "status": "Disponível para novos projetos",
    "title": "Design + código, num pacote só.",
    "lead": "Sou o Alisson Lira, designer e desenvolvedor. Faço sites completos para pequenos negócios — da identidade visual à página no ar, com uma pessoa só cuidando de tudo.",
    "primaryLabel": "Pedir um orçamento",
    "primaryHref": "#contato",
    "secondaryLabel": "Ver projetos",
    "secondaryHref": "#projetos",
    "systemsBadge": "Novo · ao vivo",
    "systemsTitle": "Veja os sistemas que estou construindo — teste agora.",
    "systemsText": "Abre aqui dentro do portfólio, navega como visitante e vê como ficaria a página do seu negócio — sem instalar nada e sem sair daqui.",
    "systemsButton": "Testar agora ↓",
    "meta": "Design de interfaces · Identidade visual · Sites e landing pages",
    "marquee": "Identidade visual ✳ Landing pages ✳ Sites institucionais ✳ UI Design ✳ HTML · CSS · JavaScript ✳ Design para redes sociais ✳"
  },
  "headings": {
    "projetos": {
      "title": "Projetos de identidade visual",
      "intro": "Trabalhos reais de identidade visual. Toque em uma identidade para abrir a marca, a paleta, a tipografia e as aplicações de perto.",
      "label": ""
    },
    "sistemas": {
      "title": "Sistemas para testar Teste agora",
      "intro": "Clique e teste o sistema funcionando, sem sair da página. São sistemas reais, funcionando de verdade: toque em “Testar o sistema”, navegue como visitante e veja como ficaria a página do seu negócio.",
      "label": "Sistemas reais — em uso e para testar"
    },
    "nichos": {
      "title": "11 nichos, sistemas completos",
      "intro": "Não é só uma página bonita. Cada nicho já nasce com o que o negócio precisa para vender, atender e organizar a rotina — página do cliente, painel do dono e automação no WhatsApp, espelhado no padrão das grandes referências de cada área. Abra um nicho e veja tudo que entra.",
      "label": ""
    },
    "servicos": {
      "title": "Serviços",
      "intro": "Três formas de trabalhar comigo — ou o pacote completo, que é onde o design e o código se encontram.",
      "label": ""
    },
    "precos": {
      "title": "Preços e pacotes",
      "intro": "Preço fechado, sem surpresa: você sabe quanto custa antes de qualquer trabalho começar.",
      "label": ""
    },
    "processo": {
      "title": "Como funciona",
      "intro": "Do primeiro papo à entrega, em quatro passos simples.",
      "label": ""
    },
    "sobre": {
      "title": "Sobre",
      "intro": "",
      "label": ""
    }
  },
  "systems": [
    {
      "id": "bugarena",
      "name": "BugArena",
      "badge": "★ Em destaque — teste agora",
      "description": "Jogo de quiz de programação com duelos online, ranking e revisão por período da faculdade. Página de jogos →",
      "tags": [
        "100 desafios",
        "Duelo online",
        "XP e ranking"
      ],
      "imageUrl": "",
      "imageAlt": "BugArena",
      "url": "https://bugarena-yxdo.onrender.com",
      "status": "",
      "buttonLabel": "Testar o sistema ↗",
      "featured": true,
      "visible": true,
      "order": 1
    },
    {
      "id": "jobs-fotografia",
      "name": "Jobs Fotografia",
      "badge": "● Em uso real — funcionando",
      "description": "Sistema completo, em uso real: Live Fotos ao vivo no evento, favoritos e comentários dos convidados, seleção de fotos do pacote e painel do fotógrafo com resultados em tempo real.",
      "tags": [
        "Live Fotos ao vivo",
        "Em eventos reais",
        "Painel completo"
      ],
      "imageUrl": "",
      "imageAlt": "Jobs Fotografia",
      "url": "https://jobs-fotografias.alissonlira.com.br",
      "status": "Sistema em uso real — funcionando",
      "buttonLabel": "Testar o sistema ↗",
      "featured": false,
      "visible": true,
      "order": 2
    },
    {
      "id": "sl-presents",
      "name": "SL Presents",
      "badge": "● Teste agora",
      "description": "Vitrine de presentes e belezaria com catálogo de produtos de exemplo O Boticário e Natura: monte o carrinho e o pedido chega prontinho no WhatsApp da loja.",
      "tags": [
        "Catálogo e estoque",
        "Carrinho",
        "Pedido no WhatsApp"
      ],
      "imageUrl": "",
      "imageAlt": "SL Presents",
      "url": "https://sl-presentes.alissonlira.com.br",
      "status": "",
      "buttonLabel": "Testar o sistema ↗",
      "featured": false,
      "visible": true,
      "order": 3
    }
  ],
  "nichesBase": [
    {
      "title": "Página que vende",
      "text": "Identidade do negócio, carregamento rápido e tudo pensado primeiro para o celular."
    },
    {
      "title": "Painel só do dono",
      "text": "Área separada, com login, para você atualizar sem depender de mim nem de programador."
    },
    {
      "title": "WhatsApp no fluxo",
      "text": "Pedido, agendamento e confirmação chegam prontinhos na conversa que você já usa."
    },
    {
      "title": "Google e mapa",
      "text": "SEO local, endereço, horário e rota para quem procura o seu serviço na cidade."
    },
    {
      "title": "Números na mão",
      "text": "Visitas, pedidos, agendamentos e itens mais procurados, sem planilha solta."
    },
    {
      "title": "Segurança e suporte",
      "text": "HTTPS, backup, privacidade dos dados dos clientes e treinamento na entrega."
    }
  ],
  "niches": [
    {
      "id": "loja-de-moda",
      "category": "vendas",
      "reference": "Padrão · Nuvemshop / Shopify",
      "title": "Loja de moda",
      "description": "Vitrine viva da coleção: o cliente passeia, monta o kit e fecha no WhatsApp — e você troca peça e preço em minutos.",
      "core": [
        "Catálogo por categoria",
        "Tamanho, cor e estoque",
        "Carrinho e pedido no WhatsApp",
        "Novidades e promoções"
      ],
      "groups": [
        {
          "title": "Cliente vê",
          "items": [
            "Busca, filtros e página de cada peça com fotos e medidas",
            "Provador de combinação: monte o look completo",
            "Entrega, retirada, troca e formas de pagamento claras"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Cadastro de peças, variações, estoque e preço promocional",
            "Pedidos recebidos, status e histórico do cliente",
            "Cupom, coleção da estação e peças em destaque"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Pedido formatado no WhatsApp e aviso de peça esgotada",
            "Mais vistos, mais pedidos e estoque baixo em alerta",
            "Link pronto para Instagram, bio e status"
          ]
        }
      ],
      "search": "loja moda roupa catalogo estoque tamanho cor carrinho vitrine",
      "visible": true,
      "order": 1
    },
    {
      "id": "salo-e-barbearia",
      "category": "agenda",
      "reference": "Padrão · Trinks / Booksy",
      "title": "Salão e barbearia",
      "description": "Agenda cheia sem telefone tocando: o cliente escolhe serviço, profissional e horário livre — e você só atende.",
      "core": [
        "Agendamento online",
        "Profissionais e serviços",
        "Lembrete no WhatsApp",
        "Resultados e avaliações"
      ],
      "groups": [
        {
          "title": "Cliente vê",
          "items": [
            "Serviços com preço, duração e fotos de resultados",
            "Horários realmente livres, sem conflito de agenda",
            "Pacotes, combos e vale-presente"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Agenda do dia por profissional, bloqueios e folgas",
            "Cadastro de clientes, preferências e histórico",
            "Comissão, caixa do dia e serviços mais procurados"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Confirmação, lembrete e pedido de avaliação automáticos",
            "Lista de espera quando o horário lota",
            "Retorno de cliente que sumiu há semanas"
          ]
        }
      ],
      "search": "salao barbearia beleza cabelo unha agenda profissional comissao",
      "visible": true,
      "order": 2
    },
    {
      "id": "fisioterapia",
      "category": "agenda",
      "reference": "Padrão · Doctoralia",
      "title": "Fisioterapia",
      "description": "Confiança antes da primeira sessão: especialidades claras, agenda online e acompanhamento da evolução do paciente.",
      "core": [
        "Agendamento de avaliação",
        "Especialidades e convênios",
        "Prontuário de evolução",
        "Lembrete de sessão"
      ],
      "groups": [
        {
          "title": "Paciente vê",
          "items": [
            "Áreas de atuação, formação e depoimentos",
            "Primeira avaliação com horários livres e endereço no mapa",
            "Orientações pré-sessão e perguntas frequentes"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Agenda, pacotes de sessões e faltas",
            "Ficha do paciente e evolução sessão a sessão",
            "Recebimentos por paciente e por convênio"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Lembrete e confirmação no WhatsApp",
            "Aviso de pacote acabando para renovar",
            "Dados de saúde protegidos, acesso só com login"
          ]
        }
      ],
      "search": "fisioterapia fisio saude consulta avaliacao sessao evolucao paciente",
      "visible": true,
      "order": 3
    },
    {
      "id": "psicologia",
      "category": "agenda",
      "reference": "Padrão · Doctoralia Pro",
      "title": "Psicologia",
      "description": "Acolhimento com sigilo: agenda discreta, prontuário protegido e a rotina do consultório organizada num lugar só.",
      "core": [
        "Agenda online e presencial",
        "Prontuário sigiloso",
        "Lembrete discreto",
        "Controle de sessões"
      ],
      "groups": [
        {
          "title": "Paciente vê",
          "items": [
            "Abordagem, público atendido e como funciona a terapia",
            "Horários livres sem expor a agenda de ninguém",
            "Valor, duração e atendimento online explicados"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Prontuário por paciente, com acesso só seu",
            "Agenda, remarcação, faltas e pacotes mensais",
            "Financeiro por paciente, sem misturar com o pessoal"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Lembrete neutro, sem expor o motivo da consulta",
            "Contrato e orientações enviados na primeira sessão",
            "Privacidade e LGPD desde a estrutura do sistema"
          ]
        }
      ],
      "search": "psicologia psicologa terapia prontuario sigilo sessao online paciente lgpd",
      "visible": true,
      "order": 4
    },
    {
      "id": "massoterapia-e-bem-estar",
      "category": "agenda",
      "reference": "Padrão · Trinks / Booksy",
      "title": "Massoterapia e bem-estar",
      "description": "Experiência que se vende sozinha: técnicas, benefícios e pacotes com agendamento em poucos toques.",
      "core": [
        "Agendamento online",
        "Técnicas e benefícios",
        "Pacotes e vale-presente",
        "Ficha de anamnese"
      ],
      "groups": [
        {
          "title": "Cliente vê",
          "items": [
            "Cada técnica com duração, benefício e preço",
            "Horários livres e escolha do ambiente",
            "Pacote com desconto e vale-presente para presentear"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Agenda com tempo de preparo entre sessões",
            "Anamnese, contraindicações e preferências do cliente",
            "Saldo de pacotes e validade de cada vale"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Confirmação e lembrete no WhatsApp",
            "Convite de retorno no ritmo ideal de cada cliente",
            "Técnicas mais procuradas e horários de pico"
          ]
        }
      ],
      "search": "massoterapia massagem relaxamento bem estar sessao pacote vale presente",
      "visible": true,
      "order": 5
    },
    {
      "id": "agncia-de-marketing",
      "category": "conteudo",
      "reference": "Padrão · mLabs / Etus",
      "title": "Agência de marketing",
      "description": "Vitrine que prova resultado: serviços, cases e uma entrada organizada para novos clientes pedirem proposta.",
      "core": [
        "Serviços e planos",
        "Cases com resultado",
        "Pedido de proposta",
        "Vitrine de conteúdo"
      ],
      "groups": [
        {
          "title": "Cliente vê",
          "items": [
            "Serviços, planos e o que entra em cada um",
            "Cases, bastidores e conteúdo recente da agência",
            "Formulário de briefing que já qualifica o pedido"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Leads recebidos com origem e status de contato",
            "Publicação de cases e novidades sem programador",
            "Clientes ativos, entregas e renovação de contrato"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Lead novo cai direto no WhatsApp da equipe",
            "Resposta automática com próximos passos",
            "Serviço mais pedido e canal que mais traz cliente"
          ]
        }
      ],
      "search": "agencia marketing social media conteudo portfolio servicos leads proposta",
      "visible": true,
      "order": 6
    },
    {
      "id": "fotografia-e-live-fotos",
      "category": "conteudo",
      "reference": "Padrão · Alboom",
      "title": "Fotografia e Live Fotos",
      "description": "O evento acontecendo na tela do convidado — e o cliente selecionando o álbum sem troca infinita de mensagens.",
      "core": [
        "Galeria ao vivo do evento",
        "Seleção de fotos do pacote",
        "Portfólio por tipo de evento",
        "Pedido de orçamento"
      ],
      "groups": [
        {
          "title": "Cliente e convidado veem",
          "items": [
            "Fotos do evento publicadas durante a festa, por capítulo",
            "Busca e download em alta qualidade",
            "Seleção das fotos do pacote com contador ao vivo"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Criação de evento com página e código próprios",
            "Publicação automática das fotos, sem duplicar",
            "Contratos, datas e entregas pendentes"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Link do evento pronto para QR code na mesa",
            "Aviso quando o cliente termina a seleção",
            "Acessos e downloads de cada evento"
          ]
        }
      ],
      "search": "fotografia fotografo evento live fotos galeria selecao album casamento formatura",
      "visible": true,
      "order": 7
    },
    {
      "id": "lanchonete-e-delivery-prprio",
      "category": "vendas",
      "reference": "Padrão · iFood / Anota AI",
      "title": "Lanchonete e delivery próprio",
      "description": "Seu delivery sem mensalidade de plataforma: cardápio seu, cliente seu, pedido direto no seu WhatsApp.",
      "core": [
        "Cardápio com fotos e combos",
        "Carrinho e checkout simples",
        "Entrega ou retirada",
        "Aberto/fechado ao vivo"
      ],
      "groups": [
        {
          "title": "Cliente vê",
          "items": [
            "Cardápio por categoria, adicionais e observação do lanche",
            "Taxa e tempo de entrega antes de fechar",
            "Pagamento na entrega ou no Pix, sem cadastro chato"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Preço, combo do dia e item esgotado na hora",
            "Pedidos recebidos, status e impressão da comanda",
            "Área de entrega, taxa por bairro e horários"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Pedido completo e formatado no WhatsApp",
            "Fidelidade com carimbo digital para quem volta",
            "Lanches campeões e horários de maior movimento"
          ]
        }
      ],
      "search": "lanchonete hamburgueria delivery ifood cardapio pedido entrega fidelidade combo",
      "visible": true,
      "order": 8
    },
    {
      "id": "presentes-e-cosmticos",
      "category": "vendas",
      "reference": "Padrão · Nuvemshop",
      "title": "Presentes e cosméticos",
      "description": "Catálogo sempre atualizado para vender sem depender de foto solta no status: kit montado, estoque certo, pedido no WhatsApp.",
      "core": [
        "Catálogo por categoria",
        "Kits para presentear",
        "Estoque em tempo real",
        "Carrinho no WhatsApp"
      ],
      "groups": [
        {
          "title": "Cliente vê",
          "items": [
            "Perfumes, cuidados e kits com preço e descrição",
            "Busca por ocasião: aniversário, mãe, namorados",
            "Cartão de presente e embalagem na finalização"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Cadastro com foto, categoria, preço e quantidade",
            "Alerta de estoque baixo e item que acabou",
            "Pedidos, clientes frequentes e datas especiais"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Pedido no WhatsApp já com itens e total",
            "Lembrete de data comemorativa para o cliente fiel",
            "Produtos campeões em cada época do ano"
          ]
        }
      ],
      "search": "presentes cosmeticos perfumaria boticario natura catalogo kit estoque revenda",
      "visible": true,
      "order": 9
    },
    {
      "id": "quiz-e-educao-gamificada",
      "category": "conteudo",
      "reference": "Padrão · Kahoot",
      "title": "Quiz e educação gamificada",
      "description": "Aprender jogando: trilhas de desafios, duelo com colegas e ranking que faz o aluno voltar todo dia.",
      "core": [
        "Trilhas por assunto",
        "Duelo e ranking",
        "XP, nível e conquistas",
        "Revisão do conteúdo"
      ],
      "groups": [
        {
          "title": "Aluno vê",
          "items": [
            "Desafios por trilha e nível, com explicação da resposta",
            "Duelo em tempo real e ranking da turma",
            "Progresso, sequência de dias e medalhas"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Banco de questões por tema e dificuldade",
            "Turmas, alunos e desempenho de cada um",
            "Assuntos com mais erro para reforçar em aula"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Desafio do dia e lembrete de sequência",
            "Relatório de evolução por aluno e por turma",
            "Login simples, pensado para o celular"
          ]
        }
      ],
      "search": "quiz educacao jogo escola curso aluno ranking duelo xp trilha aprendizagem",
      "visible": true,
      "order": 10
    },
    {
      "id": "portflio-e-identidade-pessoal",
      "category": "conteudo",
      "reference": "Padrão · Behance",
      "title": "Portfólio e identidade pessoal",
      "description": "Sua marca com presença de referência: cases bem apresentados, serviços claros e contato em um toque.",
      "core": [
        "Identidade visual completa",
        "Cases com galeria",
        "Serviços e preços",
        "Contato direto"
      ],
      "groups": [
        {
          "title": "Visitante vê",
          "items": [
            "Quem você é, o que faz e para quem já fez",
            "Cases com marca, paleta, tipografia e aplicações",
            "Pacotes com preço fechado, sem precisar perguntar"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Novos trabalhos e sistemas para testar",
            "Preços, pacotes e disponibilidade",
            "Links de Instagram, WhatsApp e e-mail num lugar só"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Pedido de orçamento já formatado no WhatsApp",
            "Link único para bio, cartão e proposta",
            "Visitas e cliques em cada serviço"
          ]
        }
      ],
      "search": "portfolio pessoal identidade visual marca designer profissional cases behance",
      "visible": true,
      "order": 11
    }
  ],
  "services": [
    {
      "id": "design",
      "title": "Design",
      "description": "A cara do seu negócio: identidade visual, interfaces e peças para redes sociais que passam confiança antes da primeira conversa.",
      "tags": [
        "Identidade visual",
        "UI Design",
        "Redes sociais",
        "Figma"
      ],
      "priceLabel": "Identidade visual — R$ 300",
      "featured": false,
      "visible": true,
      "order": 1
    },
    {
      "id": "desenvolvimento",
      "title": "Desenvolvimento",
      "description": "Sites rápidos, responsivos e fáceis de manter — que funcionam bem no celular, onde a maioria dos seus clientes vai te encontrar.",
      "tags": [
        "HTML · CSS · JavaScript",
        "Sites responsivos",
        "Performance",
        "SEO básico"
      ],
      "priceLabel": "Landing page — R$ 700",
      "featured": false,
      "visible": true,
      "order": 2
    },
    {
      "id": "site-completo-design-cdigo",
      "title": "Site completo — design + código",
      "description": "O pacote inteiro: eu desenho e construo o site do seu negócio, do primeiro rascunho à publicação. Você aprova cada etapa e recebe tudo pronto, sem precisar contratar duas pessoas.",
      "tags": [
        "Identidade + site",
        "Landing page",
        "Publicação inclusa",
        "Suporte na entrega"
      ],
      "priceLabel": "Pacote completo — R$ 900 · R$ 100 de desconto",
      "featured": true,
      "visible": true,
      "order": 3
    }
  ],
  "pricing": [
    {
      "id": "s-a-marca",
      "kind": "Identidade visual",
      "title": "Só a marca",
      "price": 300,
      "oldPrice": null,
      "badge": "",
      "description": "A cara do seu negócio, pronta para usar em tudo.",
      "items": [
        "Logotipo e versões",
        "Paleta de cores",
        "Tipografia da marca",
        "Aplicações da identidade"
      ],
      "buttonLabel": "Quero a identidade",
      "featured": false,
      "visible": true,
      "order": 1
    },
    {
      "id": "s-o-site",
      "kind": "Landing page",
      "title": "Só o site",
      "price": 700,
      "oldPrice": null,
      "badge": "",
      "description": "Uma página completa e responsiva para apresentar seu negócio e receber contatos.",
      "items": [
        "Site completo e responsivo",
        "Seções do seu negócio",
        "Botão de contato / WhatsApp",
        "Publicação inclusa"
      ],
      "buttonLabel": "Quero a landing page",
      "featured": false,
      "visible": true,
      "order": 2
    },
    {
      "id": "identidade-landing-page",
      "kind": "Pacote completo",
      "title": "Identidade + landing page",
      "price": 900,
      "oldPrice": 1000,
      "badge": "Economize R$ 100",
      "description": "R$ 100 de desconto em relação aos dois separados — marca e site feitos juntos, por uma pessoa só.",
      "items": [
        "Tudo da identidade visual",
        "Tudo da landing page",
        "Site já com a sua marca aplicada",
        "Publicação inclusa"
      ],
      "buttonLabel": "Quero o pacote completo",
      "featured": true,
      "visible": true,
      "order": 3
    }
  ],
  "pricingNote": "Precisa de algo diferente disso? Me chama no contato que eu monto uma proposta fechada para o seu caso.",
  "process": [
    {
      "id": "conversa",
      "title": "Conversa",
      "text": "Você me conta sobre o negócio e o que precisa. Sem compromisso e sem juridiquês.",
      "visible": true,
      "order": 1
    },
    {
      "id": "proposta",
      "title": "Proposta",
      "text": "Você recebe escopo, prazo e preço fechados antes de qualquer trabalho começar.",
      "visible": true,
      "order": 2
    },
    {
      "id": "design-e-construo",
      "title": "Design e construção",
      "text": "Você aprova o visual primeiro; só depois ele vira site de verdade, com revisões no caminho.",
      "visible": true,
      "order": 3
    },
    {
      "id": "entrega",
      "title": "Entrega",
      "text": "Site publicado, arquivos organizados e uma explicação simples de como tudo funciona.",
      "visible": true,
      "order": 4
    }
  ],
  "about": {
    "paragraphs": [
      "Sou Alisson Lira, designer e desenvolvedor. Junto as duas pontas do trabalho: penso a identidade, desenho a interface e construo o site — então nada se perde entre o que foi imaginado e o que vai ao ar.",
      "Meu foco é o pequeno negócio que precisa parecer grande na internet: uma presença profissional, rápida de carregar e fácil para o cliente entrar em contato.",
      "Trabalho com identidade visual, UI design e desenvolvimento com HTML, CSS e JavaScript — e juntei os dois lados num serviço só para pequenos negócios: a marca nasce junto com o site, sem se perder no caminho entre o desenho e a publicação."
    ],
    "photoUrl": ""
  },
  "contact": {
    "title": "Tem um negócio e precisa de um site?",
    "text": "Escolha o canal que for melhor pra você e me chama. Eu te respondo com uma proposta clara e fechada — o que está incluso, quanto custa e em quanto tempo fica pronto. Sem compromisso e sem surpresas.",
    "links": [
      {
        "id": "instagram",
        "label": "Instagram",
        "value": "@oalissonlira",
        "href": "https://instagram.com/oalissonlira",
        "visible": true,
        "order": 1
      },
      {
        "id": "whatsapp",
        "label": "WhatsApp",
        "value": "(83) 9 9332-3222 · só WhatsApp",
        "href": "https://wa.me/5583993323222",
        "visible": true,
        "order": 2
      },
      {
        "id": "e-mail",
        "label": "E-mail",
        "value": "alisson.lira.dev@gmail.com",
        "href": "mailto:alisson.lira.dev@gmail.com",
        "visible": true,
        "order": 3
      }
    ]
  },
  "footer": {
    "left": "© 2026 Alisson Lira — Design + Desenvolvimento",
    "right": "Desde 2017 desenvolvendo marcas"
  }
}$portfolio_json$::jsonb,
  $portfolio_json${
  "version": 1,
  "sections": [
    {
      "id": "projetos",
      "label": "Projetos",
      "visible": true,
      "order": 1
    },
    {
      "id": "sistemas",
      "label": "Sistemas para testar",
      "visible": true,
      "order": 2
    },
    {
      "id": "nichos",
      "label": "Nichos",
      "visible": true,
      "order": 3
    },
    {
      "id": "servicos",
      "label": "Serviços",
      "visible": true,
      "order": 4
    },
    {
      "id": "precos",
      "label": "Preços",
      "visible": true,
      "order": 5
    },
    {
      "id": "processo",
      "label": "Processo",
      "visible": true,
      "order": 6
    },
    {
      "id": "sobre",
      "label": "Sobre",
      "visible": true,
      "order": 7
    },
    {
      "id": "contato",
      "label": "Contato",
      "visible": true,
      "order": 8
    }
  ],
  "hero": {
    "status": "Disponível para novos projetos",
    "title": "Design + código, num pacote só.",
    "lead": "Sou o Alisson Lira, designer e desenvolvedor. Faço sites completos para pequenos negócios — da identidade visual à página no ar, com uma pessoa só cuidando de tudo.",
    "primaryLabel": "Pedir um orçamento",
    "primaryHref": "#contato",
    "secondaryLabel": "Ver projetos",
    "secondaryHref": "#projetos",
    "systemsBadge": "Novo · ao vivo",
    "systemsTitle": "Veja os sistemas que estou construindo — teste agora.",
    "systemsText": "Abre aqui dentro do portfólio, navega como visitante e vê como ficaria a página do seu negócio — sem instalar nada e sem sair daqui.",
    "systemsButton": "Testar agora ↓",
    "meta": "Design de interfaces · Identidade visual · Sites e landing pages",
    "marquee": "Identidade visual ✳ Landing pages ✳ Sites institucionais ✳ UI Design ✳ HTML · CSS · JavaScript ✳ Design para redes sociais ✳"
  },
  "headings": {
    "projetos": {
      "title": "Projetos de identidade visual",
      "intro": "Trabalhos reais de identidade visual. Toque em uma identidade para abrir a marca, a paleta, a tipografia e as aplicações de perto.",
      "label": ""
    },
    "sistemas": {
      "title": "Sistemas para testar Teste agora",
      "intro": "Clique e teste o sistema funcionando, sem sair da página. São sistemas reais, funcionando de verdade: toque em “Testar o sistema”, navegue como visitante e veja como ficaria a página do seu negócio.",
      "label": "Sistemas reais — em uso e para testar"
    },
    "nichos": {
      "title": "11 nichos, sistemas completos",
      "intro": "Não é só uma página bonita. Cada nicho já nasce com o que o negócio precisa para vender, atender e organizar a rotina — página do cliente, painel do dono e automação no WhatsApp, espelhado no padrão das grandes referências de cada área. Abra um nicho e veja tudo que entra.",
      "label": ""
    },
    "servicos": {
      "title": "Serviços",
      "intro": "Três formas de trabalhar comigo — ou o pacote completo, que é onde o design e o código se encontram.",
      "label": ""
    },
    "precos": {
      "title": "Preços e pacotes",
      "intro": "Preço fechado, sem surpresa: você sabe quanto custa antes de qualquer trabalho começar.",
      "label": ""
    },
    "processo": {
      "title": "Como funciona",
      "intro": "Do primeiro papo à entrega, em quatro passos simples.",
      "label": ""
    },
    "sobre": {
      "title": "Sobre",
      "intro": "",
      "label": ""
    }
  },
  "systems": [
    {
      "id": "bugarena",
      "name": "BugArena",
      "badge": "★ Em destaque — teste agora",
      "description": "Jogo de quiz de programação com duelos online, ranking e revisão por período da faculdade. Página de jogos →",
      "tags": [
        "100 desafios",
        "Duelo online",
        "XP e ranking"
      ],
      "imageUrl": "",
      "imageAlt": "BugArena",
      "url": "https://bugarena-yxdo.onrender.com",
      "status": "",
      "buttonLabel": "Testar o sistema ↗",
      "featured": true,
      "visible": true,
      "order": 1
    },
    {
      "id": "jobs-fotografia",
      "name": "Jobs Fotografia",
      "badge": "● Em uso real — funcionando",
      "description": "Sistema completo, em uso real: Live Fotos ao vivo no evento, favoritos e comentários dos convidados, seleção de fotos do pacote e painel do fotógrafo com resultados em tempo real.",
      "tags": [
        "Live Fotos ao vivo",
        "Em eventos reais",
        "Painel completo"
      ],
      "imageUrl": "",
      "imageAlt": "Jobs Fotografia",
      "url": "https://jobs-fotografias.alissonlira.com.br",
      "status": "Sistema em uso real — funcionando",
      "buttonLabel": "Testar o sistema ↗",
      "featured": false,
      "visible": true,
      "order": 2
    },
    {
      "id": "sl-presents",
      "name": "SL Presents",
      "badge": "● Teste agora",
      "description": "Vitrine de presentes e belezaria com catálogo de produtos de exemplo O Boticário e Natura: monte o carrinho e o pedido chega prontinho no WhatsApp da loja.",
      "tags": [
        "Catálogo e estoque",
        "Carrinho",
        "Pedido no WhatsApp"
      ],
      "imageUrl": "",
      "imageAlt": "SL Presents",
      "url": "https://sl-presentes.alissonlira.com.br",
      "status": "",
      "buttonLabel": "Testar o sistema ↗",
      "featured": false,
      "visible": true,
      "order": 3
    }
  ],
  "nichesBase": [
    {
      "title": "Página que vende",
      "text": "Identidade do negócio, carregamento rápido e tudo pensado primeiro para o celular."
    },
    {
      "title": "Painel só do dono",
      "text": "Área separada, com login, para você atualizar sem depender de mim nem de programador."
    },
    {
      "title": "WhatsApp no fluxo",
      "text": "Pedido, agendamento e confirmação chegam prontinhos na conversa que você já usa."
    },
    {
      "title": "Google e mapa",
      "text": "SEO local, endereço, horário e rota para quem procura o seu serviço na cidade."
    },
    {
      "title": "Números na mão",
      "text": "Visitas, pedidos, agendamentos e itens mais procurados, sem planilha solta."
    },
    {
      "title": "Segurança e suporte",
      "text": "HTTPS, backup, privacidade dos dados dos clientes e treinamento na entrega."
    }
  ],
  "niches": [
    {
      "id": "loja-de-moda",
      "category": "vendas",
      "reference": "Padrão · Nuvemshop / Shopify",
      "title": "Loja de moda",
      "description": "Vitrine viva da coleção: o cliente passeia, monta o kit e fecha no WhatsApp — e você troca peça e preço em minutos.",
      "core": [
        "Catálogo por categoria",
        "Tamanho, cor e estoque",
        "Carrinho e pedido no WhatsApp",
        "Novidades e promoções"
      ],
      "groups": [
        {
          "title": "Cliente vê",
          "items": [
            "Busca, filtros e página de cada peça com fotos e medidas",
            "Provador de combinação: monte o look completo",
            "Entrega, retirada, troca e formas de pagamento claras"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Cadastro de peças, variações, estoque e preço promocional",
            "Pedidos recebidos, status e histórico do cliente",
            "Cupom, coleção da estação e peças em destaque"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Pedido formatado no WhatsApp e aviso de peça esgotada",
            "Mais vistos, mais pedidos e estoque baixo em alerta",
            "Link pronto para Instagram, bio e status"
          ]
        }
      ],
      "search": "loja moda roupa catalogo estoque tamanho cor carrinho vitrine",
      "visible": true,
      "order": 1
    },
    {
      "id": "salo-e-barbearia",
      "category": "agenda",
      "reference": "Padrão · Trinks / Booksy",
      "title": "Salão e barbearia",
      "description": "Agenda cheia sem telefone tocando: o cliente escolhe serviço, profissional e horário livre — e você só atende.",
      "core": [
        "Agendamento online",
        "Profissionais e serviços",
        "Lembrete no WhatsApp",
        "Resultados e avaliações"
      ],
      "groups": [
        {
          "title": "Cliente vê",
          "items": [
            "Serviços com preço, duração e fotos de resultados",
            "Horários realmente livres, sem conflito de agenda",
            "Pacotes, combos e vale-presente"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Agenda do dia por profissional, bloqueios e folgas",
            "Cadastro de clientes, preferências e histórico",
            "Comissão, caixa do dia e serviços mais procurados"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Confirmação, lembrete e pedido de avaliação automáticos",
            "Lista de espera quando o horário lota",
            "Retorno de cliente que sumiu há semanas"
          ]
        }
      ],
      "search": "salao barbearia beleza cabelo unha agenda profissional comissao",
      "visible": true,
      "order": 2
    },
    {
      "id": "fisioterapia",
      "category": "agenda",
      "reference": "Padrão · Doctoralia",
      "title": "Fisioterapia",
      "description": "Confiança antes da primeira sessão: especialidades claras, agenda online e acompanhamento da evolução do paciente.",
      "core": [
        "Agendamento de avaliação",
        "Especialidades e convênios",
        "Prontuário de evolução",
        "Lembrete de sessão"
      ],
      "groups": [
        {
          "title": "Paciente vê",
          "items": [
            "Áreas de atuação, formação e depoimentos",
            "Primeira avaliação com horários livres e endereço no mapa",
            "Orientações pré-sessão e perguntas frequentes"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Agenda, pacotes de sessões e faltas",
            "Ficha do paciente e evolução sessão a sessão",
            "Recebimentos por paciente e por convênio"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Lembrete e confirmação no WhatsApp",
            "Aviso de pacote acabando para renovar",
            "Dados de saúde protegidos, acesso só com login"
          ]
        }
      ],
      "search": "fisioterapia fisio saude consulta avaliacao sessao evolucao paciente",
      "visible": true,
      "order": 3
    },
    {
      "id": "psicologia",
      "category": "agenda",
      "reference": "Padrão · Doctoralia Pro",
      "title": "Psicologia",
      "description": "Acolhimento com sigilo: agenda discreta, prontuário protegido e a rotina do consultório organizada num lugar só.",
      "core": [
        "Agenda online e presencial",
        "Prontuário sigiloso",
        "Lembrete discreto",
        "Controle de sessões"
      ],
      "groups": [
        {
          "title": "Paciente vê",
          "items": [
            "Abordagem, público atendido e como funciona a terapia",
            "Horários livres sem expor a agenda de ninguém",
            "Valor, duração e atendimento online explicados"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Prontuário por paciente, com acesso só seu",
            "Agenda, remarcação, faltas e pacotes mensais",
            "Financeiro por paciente, sem misturar com o pessoal"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Lembrete neutro, sem expor o motivo da consulta",
            "Contrato e orientações enviados na primeira sessão",
            "Privacidade e LGPD desde a estrutura do sistema"
          ]
        }
      ],
      "search": "psicologia psicologa terapia prontuario sigilo sessao online paciente lgpd",
      "visible": true,
      "order": 4
    },
    {
      "id": "massoterapia-e-bem-estar",
      "category": "agenda",
      "reference": "Padrão · Trinks / Booksy",
      "title": "Massoterapia e bem-estar",
      "description": "Experiência que se vende sozinha: técnicas, benefícios e pacotes com agendamento em poucos toques.",
      "core": [
        "Agendamento online",
        "Técnicas e benefícios",
        "Pacotes e vale-presente",
        "Ficha de anamnese"
      ],
      "groups": [
        {
          "title": "Cliente vê",
          "items": [
            "Cada técnica com duração, benefício e preço",
            "Horários livres e escolha do ambiente",
            "Pacote com desconto e vale-presente para presentear"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Agenda com tempo de preparo entre sessões",
            "Anamnese, contraindicações e preferências do cliente",
            "Saldo de pacotes e validade de cada vale"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Confirmação e lembrete no WhatsApp",
            "Convite de retorno no ritmo ideal de cada cliente",
            "Técnicas mais procuradas e horários de pico"
          ]
        }
      ],
      "search": "massoterapia massagem relaxamento bem estar sessao pacote vale presente",
      "visible": true,
      "order": 5
    },
    {
      "id": "agncia-de-marketing",
      "category": "conteudo",
      "reference": "Padrão · mLabs / Etus",
      "title": "Agência de marketing",
      "description": "Vitrine que prova resultado: serviços, cases e uma entrada organizada para novos clientes pedirem proposta.",
      "core": [
        "Serviços e planos",
        "Cases com resultado",
        "Pedido de proposta",
        "Vitrine de conteúdo"
      ],
      "groups": [
        {
          "title": "Cliente vê",
          "items": [
            "Serviços, planos e o que entra em cada um",
            "Cases, bastidores e conteúdo recente da agência",
            "Formulário de briefing que já qualifica o pedido"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Leads recebidos com origem e status de contato",
            "Publicação de cases e novidades sem programador",
            "Clientes ativos, entregas e renovação de contrato"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Lead novo cai direto no WhatsApp da equipe",
            "Resposta automática com próximos passos",
            "Serviço mais pedido e canal que mais traz cliente"
          ]
        }
      ],
      "search": "agencia marketing social media conteudo portfolio servicos leads proposta",
      "visible": true,
      "order": 6
    },
    {
      "id": "fotografia-e-live-fotos",
      "category": "conteudo",
      "reference": "Padrão · Alboom",
      "title": "Fotografia e Live Fotos",
      "description": "O evento acontecendo na tela do convidado — e o cliente selecionando o álbum sem troca infinita de mensagens.",
      "core": [
        "Galeria ao vivo do evento",
        "Seleção de fotos do pacote",
        "Portfólio por tipo de evento",
        "Pedido de orçamento"
      ],
      "groups": [
        {
          "title": "Cliente e convidado veem",
          "items": [
            "Fotos do evento publicadas durante a festa, por capítulo",
            "Busca e download em alta qualidade",
            "Seleção das fotos do pacote com contador ao vivo"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Criação de evento com página e código próprios",
            "Publicação automática das fotos, sem duplicar",
            "Contratos, datas e entregas pendentes"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Link do evento pronto para QR code na mesa",
            "Aviso quando o cliente termina a seleção",
            "Acessos e downloads de cada evento"
          ]
        }
      ],
      "search": "fotografia fotografo evento live fotos galeria selecao album casamento formatura",
      "visible": true,
      "order": 7
    },
    {
      "id": "lanchonete-e-delivery-prprio",
      "category": "vendas",
      "reference": "Padrão · iFood / Anota AI",
      "title": "Lanchonete e delivery próprio",
      "description": "Seu delivery sem mensalidade de plataforma: cardápio seu, cliente seu, pedido direto no seu WhatsApp.",
      "core": [
        "Cardápio com fotos e combos",
        "Carrinho e checkout simples",
        "Entrega ou retirada",
        "Aberto/fechado ao vivo"
      ],
      "groups": [
        {
          "title": "Cliente vê",
          "items": [
            "Cardápio por categoria, adicionais e observação do lanche",
            "Taxa e tempo de entrega antes de fechar",
            "Pagamento na entrega ou no Pix, sem cadastro chato"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Preço, combo do dia e item esgotado na hora",
            "Pedidos recebidos, status e impressão da comanda",
            "Área de entrega, taxa por bairro e horários"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Pedido completo e formatado no WhatsApp",
            "Fidelidade com carimbo digital para quem volta",
            "Lanches campeões e horários de maior movimento"
          ]
        }
      ],
      "search": "lanchonete hamburgueria delivery ifood cardapio pedido entrega fidelidade combo",
      "visible": true,
      "order": 8
    },
    {
      "id": "presentes-e-cosmticos",
      "category": "vendas",
      "reference": "Padrão · Nuvemshop",
      "title": "Presentes e cosméticos",
      "description": "Catálogo sempre atualizado para vender sem depender de foto solta no status: kit montado, estoque certo, pedido no WhatsApp.",
      "core": [
        "Catálogo por categoria",
        "Kits para presentear",
        "Estoque em tempo real",
        "Carrinho no WhatsApp"
      ],
      "groups": [
        {
          "title": "Cliente vê",
          "items": [
            "Perfumes, cuidados e kits com preço e descrição",
            "Busca por ocasião: aniversário, mãe, namorados",
            "Cartão de presente e embalagem na finalização"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Cadastro com foto, categoria, preço e quantidade",
            "Alerta de estoque baixo e item que acabou",
            "Pedidos, clientes frequentes e datas especiais"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Pedido no WhatsApp já com itens e total",
            "Lembrete de data comemorativa para o cliente fiel",
            "Produtos campeões em cada época do ano"
          ]
        }
      ],
      "search": "presentes cosmeticos perfumaria boticario natura catalogo kit estoque revenda",
      "visible": true,
      "order": 9
    },
    {
      "id": "quiz-e-educao-gamificada",
      "category": "conteudo",
      "reference": "Padrão · Kahoot",
      "title": "Quiz e educação gamificada",
      "description": "Aprender jogando: trilhas de desafios, duelo com colegas e ranking que faz o aluno voltar todo dia.",
      "core": [
        "Trilhas por assunto",
        "Duelo e ranking",
        "XP, nível e conquistas",
        "Revisão do conteúdo"
      ],
      "groups": [
        {
          "title": "Aluno vê",
          "items": [
            "Desafios por trilha e nível, com explicação da resposta",
            "Duelo em tempo real e ranking da turma",
            "Progresso, sequência de dias e medalhas"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Banco de questões por tema e dificuldade",
            "Turmas, alunos e desempenho de cada um",
            "Assuntos com mais erro para reforçar em aula"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Desafio do dia e lembrete de sequência",
            "Relatório de evolução por aluno e por turma",
            "Login simples, pensado para o celular"
          ]
        }
      ],
      "search": "quiz educacao jogo escola curso aluno ranking duelo xp trilha aprendizagem",
      "visible": true,
      "order": 10
    },
    {
      "id": "portflio-e-identidade-pessoal",
      "category": "conteudo",
      "reference": "Padrão · Behance",
      "title": "Portfólio e identidade pessoal",
      "description": "Sua marca com presença de referência: cases bem apresentados, serviços claros e contato em um toque.",
      "core": [
        "Identidade visual completa",
        "Cases com galeria",
        "Serviços e preços",
        "Contato direto"
      ],
      "groups": [
        {
          "title": "Visitante vê",
          "items": [
            "Quem você é, o que faz e para quem já fez",
            "Cases com marca, paleta, tipografia e aplicações",
            "Pacotes com preço fechado, sem precisar perguntar"
          ]
        },
        {
          "title": "Você controla",
          "items": [
            "Novos trabalhos e sistemas para testar",
            "Preços, pacotes e disponibilidade",
            "Links de Instagram, WhatsApp e e-mail num lugar só"
          ]
        },
        {
          "title": "Automação e números",
          "items": [
            "Pedido de orçamento já formatado no WhatsApp",
            "Link único para bio, cartão e proposta",
            "Visitas e cliques em cada serviço"
          ]
        }
      ],
      "search": "portfolio pessoal identidade visual marca designer profissional cases behance",
      "visible": true,
      "order": 11
    }
  ],
  "services": [
    {
      "id": "design",
      "title": "Design",
      "description": "A cara do seu negócio: identidade visual, interfaces e peças para redes sociais que passam confiança antes da primeira conversa.",
      "tags": [
        "Identidade visual",
        "UI Design",
        "Redes sociais",
        "Figma"
      ],
      "priceLabel": "Identidade visual — R$ 300",
      "featured": false,
      "visible": true,
      "order": 1
    },
    {
      "id": "desenvolvimento",
      "title": "Desenvolvimento",
      "description": "Sites rápidos, responsivos e fáceis de manter — que funcionam bem no celular, onde a maioria dos seus clientes vai te encontrar.",
      "tags": [
        "HTML · CSS · JavaScript",
        "Sites responsivos",
        "Performance",
        "SEO básico"
      ],
      "priceLabel": "Landing page — R$ 700",
      "featured": false,
      "visible": true,
      "order": 2
    },
    {
      "id": "site-completo-design-cdigo",
      "title": "Site completo — design + código",
      "description": "O pacote inteiro: eu desenho e construo o site do seu negócio, do primeiro rascunho à publicação. Você aprova cada etapa e recebe tudo pronto, sem precisar contratar duas pessoas.",
      "tags": [
        "Identidade + site",
        "Landing page",
        "Publicação inclusa",
        "Suporte na entrega"
      ],
      "priceLabel": "Pacote completo — R$ 900 · R$ 100 de desconto",
      "featured": true,
      "visible": true,
      "order": 3
    }
  ],
  "pricing": [
    {
      "id": "s-a-marca",
      "kind": "Identidade visual",
      "title": "Só a marca",
      "price": 300,
      "oldPrice": null,
      "badge": "",
      "description": "A cara do seu negócio, pronta para usar em tudo.",
      "items": [
        "Logotipo e versões",
        "Paleta de cores",
        "Tipografia da marca",
        "Aplicações da identidade"
      ],
      "buttonLabel": "Quero a identidade",
      "featured": false,
      "visible": true,
      "order": 1
    },
    {
      "id": "s-o-site",
      "kind": "Landing page",
      "title": "Só o site",
      "price": 700,
      "oldPrice": null,
      "badge": "",
      "description": "Uma página completa e responsiva para apresentar seu negócio e receber contatos.",
      "items": [
        "Site completo e responsivo",
        "Seções do seu negócio",
        "Botão de contato / WhatsApp",
        "Publicação inclusa"
      ],
      "buttonLabel": "Quero a landing page",
      "featured": false,
      "visible": true,
      "order": 2
    },
    {
      "id": "identidade-landing-page",
      "kind": "Pacote completo",
      "title": "Identidade + landing page",
      "price": 900,
      "oldPrice": 1000,
      "badge": "Economize R$ 100",
      "description": "R$ 100 de desconto em relação aos dois separados — marca e site feitos juntos, por uma pessoa só.",
      "items": [
        "Tudo da identidade visual",
        "Tudo da landing page",
        "Site já com a sua marca aplicada",
        "Publicação inclusa"
      ],
      "buttonLabel": "Quero o pacote completo",
      "featured": true,
      "visible": true,
      "order": 3
    }
  ],
  "pricingNote": "Precisa de algo diferente disso? Me chama no contato que eu monto uma proposta fechada para o seu caso.",
  "process": [
    {
      "id": "conversa",
      "title": "Conversa",
      "text": "Você me conta sobre o negócio e o que precisa. Sem compromisso e sem juridiquês.",
      "visible": true,
      "order": 1
    },
    {
      "id": "proposta",
      "title": "Proposta",
      "text": "Você recebe escopo, prazo e preço fechados antes de qualquer trabalho começar.",
      "visible": true,
      "order": 2
    },
    {
      "id": "design-e-construo",
      "title": "Design e construção",
      "text": "Você aprova o visual primeiro; só depois ele vira site de verdade, com revisões no caminho.",
      "visible": true,
      "order": 3
    },
    {
      "id": "entrega",
      "title": "Entrega",
      "text": "Site publicado, arquivos organizados e uma explicação simples de como tudo funciona.",
      "visible": true,
      "order": 4
    }
  ],
  "about": {
    "paragraphs": [
      "Sou Alisson Lira, designer e desenvolvedor. Junto as duas pontas do trabalho: penso a identidade, desenho a interface e construo o site — então nada se perde entre o que foi imaginado e o que vai ao ar.",
      "Meu foco é o pequeno negócio que precisa parecer grande na internet: uma presença profissional, rápida de carregar e fácil para o cliente entrar em contato.",
      "Trabalho com identidade visual, UI design e desenvolvimento com HTML, CSS e JavaScript — e juntei os dois lados num serviço só para pequenos negócios: a marca nasce junto com o site, sem se perder no caminho entre o desenho e a publicação."
    ],
    "photoUrl": ""
  },
  "contact": {
    "title": "Tem um negócio e precisa de um site?",
    "text": "Escolha o canal que for melhor pra você e me chama. Eu te respondo com uma proposta clara e fechada — o que está incluso, quanto custa e em quanto tempo fica pronto. Sem compromisso e sem surpresas.",
    "links": [
      {
        "id": "instagram",
        "label": "Instagram",
        "value": "@oalissonlira",
        "href": "https://instagram.com/oalissonlira",
        "visible": true,
        "order": 1
      },
      {
        "id": "whatsapp",
        "label": "WhatsApp",
        "value": "(83) 9 9332-3222 · só WhatsApp",
        "href": "https://wa.me/5583993323222",
        "visible": true,
        "order": 2
      },
      {
        "id": "e-mail",
        "label": "E-mail",
        "value": "alisson.lira.dev@gmail.com",
        "href": "mailto:alisson.lira.dev@gmail.com",
        "visible": true,
        "order": 3
      }
    ]
  },
  "footer": {
    "left": "© 2026 Alisson Lira — Design + Desenvolvimento",
    "right": "Desde 2017 desenvolvendo marcas"
  }
}$portfolio_json$::jsonb,
  now()
)
on conflict (id) do nothing;
