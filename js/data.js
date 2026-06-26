/* =====================================================================
   COMPREI — Banco de dados (mock estático)
   ---------------------------------------------------------------------
   25 produtos · ~124 ofertas · links reais da plataforma Logzz.
   Estrutura de cada produto:
     {
       id:       número sequencial
       slug:     identificador usado para a imagem (assets/products/<slug>.jpg)
       name:     nome exibido
       category: 'feminino' | 'masculino' | 'utilitario'
       desc:     descrição curta e neutra (tipo de produto)
       badge:    rótulo opcional exibido no card (ex.: 'Mais barato')
       offers:   [{ label, price, url }]
                 - price é NÚMERO (usado para ordenar e formatar)
                 - a formatação "R$ 0,00" é feita em app.js (formatBRL)
     }
   O preço exibido no card ("a partir de") é o MENOR preço entre as ofertas.
   ===================================================================== */

const LOGZZ = "https://entrega.logzz.com.br/pay";

const PRODUCTS = [
  /* ============================ FEMININO ============================ */
  {
    id: 1,
    slug: "active-liss",
    name: "Active Liss",
    category: "feminino",
    desc: "Cuidado e alisamento capilar.",
    offers: [
      { label: "1 unidade promo",        price: 99.99,  url: `${LOGZZ}/RNLQGZ/1-unidade-promo` },
      { label: "1 unidade 90 dias",      price: 109.99, url: `${LOGZZ}/RNLQGZ/1-unidade-90-dias` },
      { label: "1 unidade 90 dias alt.", price: 119.99, url: `${LOGZZ}/RNLQGZ/rxons-1-unidade-90-dias` },
      { label: "Oferta 1 unidade",       price: 129.99, url: `${LOGZZ}/RNLQGZ/oferta---1und` },
      { label: "1 unidade principal",    price: 149.99, url: `${LOGZZ}/RNLQGZ/xkpts-1-unidade` },
    ],
  },
  {
    id: 2,
    slug: "depilador-5em1",
    name: "Depilador Feminino 5 em 1",
    category: "feminino",
    desc: "Depilador elétrico 5 em 1.",
    offers: [
      { label: "1 unidade mais barata",   price: 89.99,  url: `${LOGZZ}/RFXMAH/1-unidade---depilador` },
      { label: "1 unidade promocional",   price: 99.90,  url: `${LOGZZ}/RFXMAH/ctbaj-1-unidade-promocional` },
      { label: "1 unidade com desconto",  price: 109.90, url: `${LOGZZ}/RFXMAH/1-unidade-depilador-desconto` },
      { label: "1 unidade alt. 1",        price: 119.99, url: `${LOGZZ}/RFXMAH/crljt-1-unidade---depilador` },
      { label: "1 unidade alt. 2",        price: 129.99, url: `${LOGZZ}/RFXMAH/nanzv-1-unidade---depilador` },
    ],
  },
  {
    id: 3,
    slug: "progressiva-vegetal",
    name: "Progressiva Vegetal Havana",
    category: "feminino",
    desc: "Progressiva capilar vegetal em creme.",
    offers: [
      { label: "1x R$ 170",                   price: 170.00, url: `${LOGZZ}/memvyl4lk/progressiva-vegetal-havana-1x170` },
      { label: "1x R$ 170 (alt.)",            price: 170.00, url: `${LOGZZ}/memvyl4lk/pnxen-progressiva-vegetal-havana-1x170` },
      { label: "1x R$ 198",                   price: 198.00, url: `${LOGZZ}/memvyl4lk/progressiva-vegetal-havana-1x198` },
      { label: "1x R$ 198 (Entrega Garantida)", price: 198.00, url: `${LOGZZ}/memvyl4lk/prog-veget-havana-1x198-entrega-garantida-080526` },
      { label: "1x R$ 170 (Entrega Garantida)", price: 170.00, url: `${LOGZZ}/memvyl4lk/01-progressiva-vegetal-havana-1x170-entrega-garantida-080526` },
    ],
  },
  {
    id: 4,
    slug: "body-shaper",
    name: "Body Shaper Modelador",
    category: "feminino",
    desc: "Body modelador (disponível em SP e Salvador).",
    offers: [
      { label: "Body modelador",            price: 109.99, url: `${LOGZZ}/memme2o3n/body-modelador-10999` },
      { label: "Body modelador",            price: 119.99, url: `${LOGZZ}/memme2o3n/body-modelador-11999` },
      { label: "Body modelador principal 2", price: 129.99, url: `${LOGZZ}/memme2o3n/body-modelador-129` },
      { label: "Body modelador principal 1", price: 139.99, url: `${LOGZZ}/memme2o3n/body-modelador---1-peca` },
    ],
  },
  {
    id: 5,
    slug: "escova-alisadora",
    name: "Escova Alisadora 3 em 1",
    category: "feminino",
    desc: "Escova alisadora 3 em 1.",
    offers: [
      { label: "1 unidade mais barata", price: 99.99,  url: `${LOGZZ}/memyykmoq/dzugh-1-unidade-escova-alisadora` },
      { label: "1 unidade alt. 1",      price: 109.99, url: `${LOGZZ}/memyykmoq/uazoe-1-unidade-escova-alisadora` },
      { label: "1 unidade alt. 2",      price: 119.99, url: `${LOGZZ}/memyykmoq/cwtbi-1-unidade-escova-alisadora` },
      { label: "1 unidade alt. 3",      price: 129.99, url: `${LOGZZ}/memyykmoq/ohcky-1-unidade-escova-alisadora` },
      { label: "1 unidade principal",   price: 139.99, url: `${LOGZZ}/memyykmoq/1-unidade-escova-alisadora` },
    ],
  },
  {
    id: 6,
    slug: "cinta-colete",
    name: "Cinta Colete Modeladora",
    category: "feminino",
    desc: "Cinta colete modeladora.",
    offers: [
      { label: "1 unidade mais barata", price: 89.99,  url: `${LOGZZ}/mem8e6rwo/aspdx-1-unidade` },
      { label: "1 unidade alt. 1",      price: 99.99,  url: `${LOGZZ}/mem8e6rwo/vlqxc-1-unidade` },
      { label: "1 unidade alt. 2",      price: 119.99, url: `${LOGZZ}/mem8e6rwo/1-unidade---informe-o-tamanho-no-complemento` },
      { label: "1 unidade principal",   price: 129.90, url: `${LOGZZ}/mem8e6rwo/jzsmo-1-unidade` },
    ],
  },
  {
    id: 7,
    slug: "liftneck",
    name: "LiftNeck — Fita Mágica Invisível",
    category: "feminino",
    desc: "Kit com 40 adesivos invisíveis de sustentação.",
    offers: [
      { label: "Kit 40 adesivos", price: 109.99, url: `${LOGZZ}/memnz6v7o/kit-40-adesivos---109` },
      { label: "Kit 40 adesivos", price: 119.99, url: `${LOGZZ}/memnz6v7o/kit-40-adesivos---119` },
      { label: "Kit 40 adesivos", price: 129.99, url: `${LOGZZ}/memnz6v7o/kit-40-adesivos-129` },
      { label: "Kit 40 adesivos", price: 139.99, url: `${LOGZZ}/memnz6v7o/kit-40-adesivos-139` },
      { label: "Kit 40 adesivos", price: 149.99, url: `${LOGZZ}/memnz6v7o/kit-40-adesivos---149` },
    ],
  },
  {
    id: 8,
    slug: "macaquinho-divaslim",
    name: "Macaquinho Modelador DivaSlim",
    category: "feminino",
    desc: "Macaquinho modelador.",
    offers: [
      { label: "1 macaquinho",      price: 119.99, url: `${LOGZZ}/mem6dq568/1-macaquinho-divaslim---119` },
      { label: "1 macaquinho",      price: 129.99, url: `${LOGZZ}/mem6dq568/1-macaquinho-divaslim---129` },
      { label: "1 macaquinho",      price: 139.99, url: `${LOGZZ}/mem6dq568/1-macaquinho-divaslim---139` },
      { label: "1 macaquinho (EG)", price: 139.99, url: `${LOGZZ}/mem6dq568/1-macaquinho-divaslim--139---eg` },
    ],
  },
  {
    id: 9,
    slug: "pente-alisador",
    name: "Pente Alisador Portátil",
    category: "feminino",
    desc: "Pente alisador portátil.",
    offers: [
      { label: "1 pente", price: 99.99,  url: `${LOGZZ}/mem5ym64m/1-pente-alisador-portatil---9999` },
      { label: "1 pente", price: 109.99, url: `${LOGZZ}/mem5ym64m/1-pente-alisador-portatil---10999` },
      { label: "1 pente", price: 119.99, url: `${LOGZZ}/mem5ym64m/1-pente-alisador-portatil---11999` },
      { label: "1 pente", price: 129.99, url: `${LOGZZ}/mem5ym64m/1-pente-alisador-portatil---12999` },
      { label: "1 pente", price: 139.99, url: `${LOGZZ}/mem5ym64m/1-pente-alisador-portatil---139` },
      { label: "1 pente", price: 149.99, url: `${LOGZZ}/mem5ym64m/1-pente-alisador-portatil---14999` },
    ],
  },
  {
    id: 10,
    slug: "clareador-manchas",
    name: "Clareador de Manchas de Pele",
    category: "feminino",
    desc: "Produto para cuidados com a pele.",
    offers: [
      { label: "1 frasco",            price: 97.00,  url: `${LOGZZ}/mem3qwoqp/1-frasco-9700-rmk` },
      { label: "1 frasco (promo)",    price: 99.00,  url: `${LOGZZ}/mem3qwoqp/99off` },
      { label: "1 frasco",            price: 119.00, url: `${LOGZZ}/mem3qwoqp/1-frasco-11900` },
      { label: "1 frasco",            price: 129.90, url: `${LOGZZ}/mem3qwoqp/1-frasco-12990` },
      { label: "1 frasco (principal)", price: 137.00, url: `${LOGZZ}/mem3qwoqp/1-frasco-principal` },
    ],
  },
  {
    id: 11,
    slug: "removedor-cravos",
    name: "Removedor de Cravos Elétrico",
    category: "feminino",
    desc: "Removedor de cravos elétrico.",
    offers: [
      { label: "1 unidade", price: 99.99,  url: `${LOGZZ}/memqyp8nm/removedor-de-cravos-eletrico-r-9999` },
      { label: "1 unidade", price: 109.99, url: `${LOGZZ}/memqyp8nm/removedor-de-cravos-eletrico-r-10999` },
      { label: "1 unidade", price: 119.99, url: `${LOGZZ}/memqyp8nm/removedor-de-cravos-eletrico-r-11999` },
      { label: "1 unidade", price: 129.99, url: `${LOGZZ}/memqyp8nm/removedor-de-cravos-eletrico-r-12999` },
      { label: "1 unidade", price: 139.99, url: `${LOGZZ}/memqyp8nm/removedor-de-cravos-eletrico-r-13999` },
      { label: "1 unidade", price: 149.99, url: `${LOGZZ}/memqyp8nm/removedor-de-cravos-eletrico-r14999` },
    ],
  },

  /* ============================ MASCULINO =========================== */
  {
    id: 12,
    slug: "american-fit",
    name: "O American Fit",
    category: "masculino",
    desc: "Suplemento masculino.",
    offers: [
      { label: "1 frasco",          price: 157.00, url: `${LOGZZ}/memekwpkp/1-frasco-american-fit-com-desconto-157` },
      { label: "1 frasco oficial",  price: 177.00, url: `${LOGZZ}/memekwpkp/1-frasco-american-fit-com-desconto-177-oficial` },
      { label: "1 frasco desconto", price: 197.00, url: `${LOGZZ}/memekwpkp/1-frasco-american-fit-com-desconto-r19700` },
    ],
  },
  {
    id: 13,
    slug: "vigor-black",
    name: "Vigor Black",
    category: "masculino",
    desc: "Suplemento masculino.",
    offers: [
      { label: "1 mês de tratamento", price: 117.00, url: `${LOGZZ}/memn303x3/lrzgx-1-mes-de-tratamento-ganha-mais-1-mes-de-brinde` },
      { label: "1 frasco",            price: 127.00, url: `${LOGZZ}/memn303x3/1-frasco--` },
      { label: "1 mês (oferta)",      price: 147.00, url: `${LOGZZ}/memn303x3/1-mes-de-tratamento-oferta-07` },
      { label: "1 mês + brinde",      price: 157.00, url: `${LOGZZ}/memn303x3/akvwd-1-mes-de-tratamento-ganha-mais-1-mes-de-brinde` },
      { label: "1 mês principal",     price: 197.00, url: `${LOGZZ}/memn303x3/1-mes-de-tratamento-ganha-mais-1-mes-de-brinde` },
    ],
  },
  {
    id: 14,
    slug: "fortificante-masculino",
    name: "Fortificante Masculino",
    category: "masculino",
    desc: "Suplemento masculino.",
    offers: [
      { label: "10 unidades",         price: 167.00, url: `${LOGZZ}/mem5505pm/10-unidades---r167` },
      { label: "10 unidades alt.",    price: 187.00, url: `${LOGZZ}/mem5505pm/10-unidades---r187` },
      { label: "12 unidades",         price: 197.00, url: `${LOGZZ}/mem5505pm/12-unidades---r197` },
      { label: "10 unidades premium", price: 257.00, url: `${LOGZZ}/mem5505pm/10-unidades---r257` },
      { label: "10 unidades máx.",    price: 297.00, url: `${LOGZZ}/mem5505pm/lsgeb-10-unidades` },
    ],
  },
  {
    id: 15,
    slug: "vergalhao-africano",
    name: "Vergalhão Africano",
    category: "masculino",
    desc: "Produto de bem-estar masculino.",
    offers: [
      { label: "1 unidade (promo)",     price: 99.00,  url: `${LOGZZ}/mempylg8n/ymokr-1-por-99` },
      { label: "1 unidade (principal)", price: 147.00, url: `${LOGZZ}/mempylg8n/mozxr-1-unidade` },
    ],
  },
  {
    id: 16,
    slug: "big-tora-gel",
    name: "Big Tora — Gel Estimulante",
    category: "masculino",
    desc: "Gel de bem-estar masculino.",
    offers: [
      { label: "1 unidade",           price: 79.90,  url: `${LOGZZ}/memn307rg/awfdu-1-unidade-gel` },
      { label: "1 unidade alt. 1",    price: 97.90,  url: `${LOGZZ}/memn307rg/vwucz-1-unidade-gel` },
      { label: "1 unidade alt. 2",    price: 103.90, url: `${LOGZZ}/memn307rg/jdops-1-unidade-gel` },
      { label: "1 unidade alt. 3",    price: 133.90, url: `${LOGZZ}/memn307rg/hetxc-1-unidade-gel` },
      { label: "1 unidade alt. 4",    price: 159.90, url: `${LOGZZ}/memn307rg/isdhn-1-unidade-gel` },
      { label: "1 unidade (premium)", price: 197.90, url: `${LOGZZ}/memn307rg/dzaki-1-unidade-gel` },
    ],
  },
  {
    id: 17,
    slug: "gel-volumetrao",
    name: "Gel Volumetrão",
    category: "masculino",
    desc: "Gel de bem-estar masculino.",
    offers: [
      { label: "1 por R$ 74",      price: 74.00,  url: `${LOGZZ}/mem4yveo6/1-por-74` },
      { label: "1 por R$ 87",      price: 87.00,  url: `${LOGZZ}/mem4yveo6/jcjti-1-por-87` },
      { label: "1 por R$ 89",      price: 89.00,  url: `${LOGZZ}/mem4yveo6/qszqr-1-por-89` },
      { label: "1 por R$ 97",      price: 97.00,  url: `${LOGZZ}/mem4yveo6/vxecd-1-por-97` },
      { label: "1 por R$ 107",     price: 107.00, url: `${LOGZZ}/mem4yveo6/aignq-1-por-107` },
      { label: "1 por R$ 117",     price: 117.00, url: `${LOGZZ}/mem4yveo6/qfczs-1-por-117` },
      { label: "1 por R$ 127",     price: 127.00, url: `${LOGZZ}/mem4yveo6/1-por-127` },
      { label: "1 por R$ 137",     price: 137.00, url: `${LOGZZ}/mem4yveo6/ktihp-1-por-137` },
      { label: "1 por R$ 147",     price: 147.00, url: `${LOGZZ}/mem4yveo6/1-por-147` },
    ],
  },
  {
    id: 18,
    slug: "gota-de-leao",
    name: "Gota de Leão",
    category: "masculino",
    desc: "Produto de bem-estar masculino.",
    offers: [
      { label: "1 unidade",             price: 157.00, url: `${LOGZZ}/mem42pn7e/1-unidade-por-157` },
      { label: "1 unidade alt.",        price: 177.00, url: `${LOGZZ}/mem42pn7e/1-por-177` },
      { label: "1 unidade (principal)", price: 197.00, url: `${LOGZZ}/mem42pn7e/1-unidade-por-197` },
    ],
  },
  {
    id: 19,
    slug: "joelheira-ortopedica",
    name: "Joelheira Ortopédica Premium",
    category: "masculino",
    desc: "Joelheira ortopédica premium.",
    offers: [
      { label: "Joelheira",             price: 59.90,  url: `${LOGZZ}/memvw0732/joelheira-79` },
      { label: "Joelheira exclusiva",   price: 69.90,  url: `${LOGZZ}/memvw0732/oferta-apenas-pra-mim` },
      { label: "Joelheira",             price: 79.90,  url: `${LOGZZ}/memvw0732/joelheira-80` },
      { label: "Joelheira ortopédica",  price: 89.90,  url: `${LOGZZ}/memvw0732/lqwdi-joelheira-ortopedica` },
      { label: "Joelheira (oferta)",    price: 99.90,  url: `${LOGZZ}/memvw0732/oferta-so-pra-mim-de-uma-unidade` },
      { label: "Joelheira ortopédica 2", price: 109.99, url: `${LOGZZ}/memvw0732/joelheira-ortopedica-2` },
      { label: "Joelheira elite",       price: 119.90, url: `${LOGZZ}/memvw0732/oferta-pra-vendeddor-de-elite` },
      { label: "Joelheira (premium)",   price: 129.90, url: `${LOGZZ}/memvw0732/oferta-pro-melhor-vendedor-da-logzz` },
    ],
  },

  /* =========================== UTILITÁRIO =========================== */
  {
    id: 20,
    slug: "oculos-2v-pro",
    name: "Óculos 2V PRO™",
    category: "utilitario",
    desc: "Óculos com lentes 2 em 1.",
    offers: [
      { label: "1 unidade (rmkt)", price: 119.90, url: `${LOGZZ}/mem4632kk/1-unidade-oculos-2v-pro-rmkt1` },
      { label: "1 unidade",        price: 129.90, url: `${LOGZZ}/mem4632kk/1-unidade-oculos-2v-pro------` },
      { label: "1 unidade alt.",   price: 149.90, url: `${LOGZZ}/mem4632kk/1-unidade-oculos-2v-pro-p` },
      { label: "1 unidade alt. 2", price: 159.90, url: `${LOGZZ}/mem4632kk/1-unidade-oculos-2v-pro2` },
      { label: "1 unidade 👑",     price: 169.90, url: `${LOGZZ}/mem4632kk/hnaie-1-unidade-link-3` },
      { label: "1 unidade alt. 3", price: 189.90, url: `${LOGZZ}/mem4632kk/1-oculos-2v-pro-18990` },
      { label: "1 unidade máx.",   price: 229.90, url: `${LOGZZ}/mem4632kk/1-oculos-22990` },
    ],
  },
  {
    id: 21,
    slug: "resina-extreme",
    name: "Resina Extreme",
    category: "utilitario",
    desc: "Resina de fixação extra forte.",
    offers: [
      { label: "1 oferta",        price: 88.00, url: `${LOGZZ}/memor387n/1-por-88-199-order-bump` },
      { label: "1 unidade",       price: 89.99, url: `${LOGZZ}/memor387n/xycef-1-oferta` },
      { label: "1 unidade (alt.)", price: 89.99, url: `${LOGZZ}/memor387n/oxybd-1-unidade-por-8999` },
      { label: "1 unidade",       price: 99.00, url: `${LOGZZ}/memor387n/jqtxg-1-unidade-promocao` },
      { label: "1 unidade (EG)",  price: 99.99, url: `${LOGZZ}/memor387n/1-por-9999-entrega-garantida` },
    ],
  },
  {
    id: 22,
    slug: "aspirador-portatil",
    name: "Aspirador de Pó Portátil",
    category: "utilitario",
    desc: "Aspirador de pó portátil.",
    offers: [
      { label: "1 unidade",             price: 119.99, url: `${LOGZZ}/memzpe648/oferta-1-unidade-remarketing-11999` },
      { label: "1 unidade (whats)",     price: 119.99, url: `${LOGZZ}/memzpe648/x1-whts` },
      { label: "1 unidade alt.",        price: 129.99, url: `${LOGZZ}/memzpe648/oferta-1-unidade-remarketing-12999` },
      { label: "1 unidade (principal)", price: 139.99, url: `${LOGZZ}/memzpe648/oxnro-1-unidade` },
    ],
  },
  {
    id: 23,
    slug: "ralador-3em1",
    name: "Ralador 3 em 1",
    category: "utilitario",
    desc: "Ralador de cozinha 3 em 1.",
    offers: [
      { label: "Remarketing",        price: 99.90,  url: `${LOGZZ}/mem8xye86/remartin-ultimo` },
      { label: "Remarketing alt.",   price: 119.99, url: `${LOGZZ}/mem8xye86/wfotx-remarketin` },
      { label: "Preço sugerido",     price: 129.99, url: `${LOGZZ}/mem8xye86/preco-sugerido` },
      { label: "Oferta",             price: 139.90, url: `${LOGZZ}/mem8xye86/yregl-oferta` },
      { label: "Sugerido",           price: 149.90, url: `${LOGZZ}/mem8xye86/sugerido` },
      { label: "Venda (principal)",  price: 169.90, url: `${LOGZZ}/mem8xye86/venda` },
    ],
  },
  {
    id: 24,
    slug: "movedor-moveis",
    name: "Movedor de Móveis Premium",
    category: "utilitario",
    desc: "Kit movedor de móveis com 5 peças.",
    offers: [
      { label: "Kit 5 peças",           price: 99.99,  url: `${LOGZZ}/memygn7m7/wgyte-oferta-01-kit-com-5-pecas` },
      { label: "Kit 5 peças alt. 1",    price: 110.00, url: `${LOGZZ}/memygn7m7/bdxih-oferta-principal-03` },
      { label: "Kit 5 peças alt. 2",    price: 119.99, url: `${LOGZZ}/memygn7m7/oferta-kit-com-5-pecas-1` },
      { label: "Kit 5 peças alt. 3",    price: 135.00, url: `${LOGZZ}/memygn7m7/oferta-01-kit-com-5-pecas-090` },
      { label: "Kit 5 peças alt. 4",    price: 139.99, url: `${LOGZZ}/memygn7m7/oferta-01-kit-com-5-pecas-l` },
      { label: "Kit 5 peças (premium)", price: 149.99, url: `${LOGZZ}/memygn7m7/dwmvt-oferta-01-kit-com-5-pecas` },
    ],
  },
  {
    id: 25,
    slug: "jogo-cozinha",
    name: "Jogo Cozinha Premium Silicone®",
    category: "utilitario",
    desc: "Jogo de utensílios de cozinha em silicone.",
    offers: [
      { label: "Jogo cozinha",      price: 147.00, url: `${LOGZZ}/memdkze67/jogo-cozinha-3` },
      { label: "Jogo cozinha alt.", price: 167.00, url: `${LOGZZ}/memdkze67/jogo-cozinha-oferta-2` },
      { label: "Oferta principal",  price: 197.00, url: `${LOGZZ}/memdkze67/jogo-cozinha-` },
    ],
  },
];

/* Rótulos legíveis das categorias (usados nos filtros e badges) */
const CATEGORIES = [
  { key: "todos",      label: "Todos" },
  { key: "feminino",   label: "Feminino" },
  { key: "masculino",  label: "Masculino" },
  { key: "utilitario", label: "Utilitário" },
];

/* Exporta para o escopo global (sem módulos, roda via file://) */
window.PRODUCTS = PRODUCTS;
window.CATEGORIES = CATEGORIES;
