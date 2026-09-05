const fs = require("fs");

const ptTools = [
  { ptSlug: "calculadora-lucro-bitcoin", name: "Calculadora de Lucro Bitcoin", title: "Calculadora de Lucro Bitcoin — Simule Ganhos e PnL Líquido de Taxas | BTCCO", desc: "Calcule seu lucro ou prejuízo real com Bitcoin em reais e dólares com dedução exata de taxas de corretoras. Ferramenta gratuita para investidores cripto.", kw: ["calculadora lucro bitcoin", "calcular lucro crypto", "bitcoin pnl calculadora", "calculadora rendimento bitcoin real", "lucro liquido bitcoin brasil"] },
  { ptSlug: "simulador-dca-bitcoin", name: "Simulador DCA Bitcoin", title: "Simulador DCA Bitcoin — Retornos Históricos e Juros Compostos | BTCCO", desc: "Simule compras programadas (DCA) de Bitcoin com cotações históricas oficiais da Binance. Compare DCA vs investimento único (Lump Sum).", kw: ["simulador dca bitcoin", "calculadora dca criptomoedas", "comprar bitcoin todo mes", "estrategia dca bitcoin brasil", "dca vs lump sum"] },
  { ptSlug: "conversor-satoshi-real", name: "Conversor Satoshi em Real e Dólar", title: "Conversor Satoshi em Real — Satoshis, BTC e BRL em Tempo Real | BTCCO", desc: "Converta Satoshis em Reais (BRL), Dólares (USD) e Euros (EUR) ao vivo. Cotação do Bitcoin em tempo real e tabela completa de frações e unidades.", kw: ["conversor satoshi real", "quanto vale 1 satoshi em real", "satoshi para btc", "calcular satoshis em reais", "conversor bitcoin real"] },
  { ptSlug: "indice-medo-ganancia-bitcoin", name: "Índice de Medo e Ganância Bitcoin", title: "Índice de Medo e Ganância Bitcoin — Sentimento de Mercado em Tempo Real | BTCCO", desc: "Acompanhe o Fear & Greed Index do Bitcoin hoje com histórico de 30 dias, análise psicológica e zonas estratégicas de acumulação para investidores.", kw: ["indice medo e ganancia bitcoin", "fear and greed index portugues", "sentimento mercado criptomoedas", "fear and greed hoje", "indicador sentimento bitcoin"] },
  { ptSlug: "contagem-regressiva-halving-bitcoin", name: "Contagem Regressiva Halving Bitcoin", title: "Contagem Regressiva Halving Bitcoin — Próximo Halving 2028 | BTCCO", desc: "Contagem regressiva ao vivo para o 5º halving do Bitcoin em abril de 2028. Blocos restantes, redução da recompensa por bloco e histórico dos ciclos.", kw: ["contagem regressiva halving bitcoin", "data proximo halving btc", "bitcoin halving 2028", "recompensa de bloco btc", "ciclos halving bitcoin"] },
  { ptSlug: "calculadora-rentabilidade-mineracao-bitcoin", name: "Calculadora de Mineração Bitcoin", title: "Calculadora de Mineração Bitcoin — Custo de Energia e Lucro ASIC | BTCCO", desc: "Calcule a rentabilidade diária e mensal da mineração de Bitcoin com dificuldade de rede atualizada, custo de kWh e presets dos principais mineradores ASIC.", kw: ["calculadora mineracao bitcoin", "rentabilidade mineracao btc brasil", "quanto rende minerar bitcoin", "custo energia minerar btc", "ponto de equilibrio mineracao"] },
  { ptSlug: "calculadora-roi-criptomoedas", name: "Calculadora ROI Criptomoedas", title: "Calculadora ROI Criptomoedas — Retorno sobre Investimento e Múltiplos | BTCCO", desc: "Calcule o Retorno sobre Investimento (ROI), múltiplo de capital (ex: 5x, 10x) e rendimento anualizado de qualquer operação ou investimento em cripto.", kw: ["calculadora roi criptomoedas", "calcular retorno cripto", "multiplo lucro bitcoin", "calculadora rentabilidade trade", "porcentagem lucro bitcoin"] },
  { ptSlug: "calculadora-imposto-criptomoedas-brasil", name: "Calculadora de Imposto Cripto (IRRF)", title: "Calculadora de Imposto de Renda Criptomoedas Brasil — Ganho de Capital | BTCCO", desc: "Estime seu imposto de renda sobre criptomoedas no Brasil (isenção R$ 35k/mês, alíquotas progressivas de 15% a 22,5% e GCAP).", kw: ["calculadora imposto criptomoedas", "imposto de renda bitcoin brasil", "declarar bitcoin irrf", "gcap criptomoedas calcular", "isencao 35 mil cripto"] },
  { ptSlug: "e-se-eu-tivesse-comprado-bitcoin", name: "E Se Eu Tivesse Comprado Bitcoin?", title: "E Se Eu Tivesse Comprado Bitcoin? — Simulador Histórico de Compras | BTCCO", desc: "Descubra quanto valeria hoje se você tivesse investido R$ 500 ou R$ 1.000 em Bitcoin entre 2011 e 2024. Simulação histórica com dados reais.", kw: ["e se eu tivesse comprado bitcoin", "simulador historico bitcoin", "quanto valeria meu bitcoin hoje", "investir no passado bitcoin"] },
  { ptSlug: "calculadora-liquidacao-cripto", name: "Calculadora de Liquidação Cripto", title: "Calculadora de Liquidação Cripto — Preço Exato Long e Short | BTCCO", desc: "Calcule o preço de liquidação exato das suas operações com alavancagem na Binance, Bybit e exchanges de futuros. Proteja seu capital de trading.", kw: ["calculadora liquidacao cripto", "preco liquidacao binance futuros", "margem isolada calculadora", "distancia liquidacao alavancagem", "evitar liquidacao crypto"] },
  { ptSlug: "calculadora-staking-criptomoedas", name: "Calculadora de Staking Cripto", title: "Calculadora de Staking Cripto — Rendimentos APY e Juros Compostos | BTCCO", desc: "Estime seus rendimentos passivos de staking para ETH, SOL, ADA, DOT e stablecoins com cálculo automático de juros compostos (APY / APR).", kw: ["calculadora staking criptomoedas", "rendimento staking crypto", "calcular apy staking", "renda passiva bitcoin ethereum", "simulador staking solana"] },
  { ptSlug: "calculadora-cagr-bitcoin", name: "Calculadora CAGR Bitcoin", title: "Calculadora CAGR Bitcoin — Taxa de Crescimento Anual Composta | BTCCO", desc: "Calcule o CAGR histórico do Bitcoin em qualquer período e compare seu retorno composto contra o Ibovespa, S&P 500 e ouro.", kw: ["calculadora cagr bitcoin", "taxa crescimento anual bitcoin", "retorno composto btc", "cagr bitcoin vs ibovespa", "rentabilidade historica crypto"] },
  { ptSlug: "calculadora-tamanho-posicao-cripto", name: "Calculadora de Tamanho de Posição Cripto", title: "Calculadora de Tamanho de Posição Cripto — Gestão de Risco e Stop Loss | BTCCO", desc: "Determine o tamanho de lote matematicamente ideal para suas operações com base no capital da conta, risco máximo de 1% a 2% e stop loss.", kw: ["calculadora tamanho posicao cripto", "gestao de risco trading criptomoedas", "tamanho do lote stop loss btc", "money management crypto", "risco retorno trade"] },
  { ptSlug: "calculadora-valor-futuro-bitcoin", name: "Calculadora de Valor Futuro do Bitcoin", title: "Calculadora de Valor Futuro do Bitcoin — Projeções de Patrimônio | BTCCO", desc: "Projete quanto valerá sua reserva de Bitcoins se a cotação atingir US$ 250k, 500k ou 1 milhão, considerando compras regulares de acumulação.", kw: ["calculadora valor futuro bitcoin", "projecao preco bitcoin", "patrimonio futuro bitcoin", "quanto vai valer meu bitcoin", "bitcoin 1 milhao de dolares"] },
  { ptSlug: "calculadora-carteira-criptomoedas", name: "Calculadora de Carteira Cripto", title: "Calculadora de Carteira Cripto — Alocação, Saldo e PnL Consolidado | BTCCO", desc: "Acompanhe o valor total da sua carteira, percentuais de diversificação de ativos e lucros não realizados sem precisar conectar sua wallet.", kw: ["calculadora carteira criptomoedas", "gerenciador portfolio crypto", "alocacao carteira btc eth", "calcular lucro portfolio cripto", "tracker carteira bitcoin"] },
  { ptSlug: "conversor-bitcoin-real", name: "Conversor Bitcoin em Real e Dólar", title: "Conversor Bitcoin em Real — Cotação em Tempo Real BRL, USD, EUR | BTCCO", desc: "Converta Bitcoin para Real brasileiro (BRL), Dólar americano (USD), Euro e moedas globais com cotação atualizada minuto a minuto.", kw: ["conversor bitcoin real", "btc em real hoje", "cotacao bitcoin real live", "1 bitcoin em reais", "calculadora preco bitcoin brl"] },
  { ptSlug: "conversor-unidades-bitcoin", name: "Conversor de Unidades Bitcoin", title: "Conversor de Unidades Bitcoin — BTC, mBTC, µBTC, Bits e Satoshis | BTCCO", desc: "Sincronize todas as denominações do Bitcoin em tempo real: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshis. Tabela de conversão.", kw: ["conversor unidades bitcoin", "fracoes do bitcoin", "mbtc em btc", "quantos satoshis tem um bitcoin", "tabela unidades satoshi"] },
  { ptSlug: "conversor-hashrate-bitcoin", name: "Conversor de Hashrate Bitcoin", title: "Conversor de Hashrate Bitcoin — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO", desc: "Converta potências computacionais de mineração entre Kilohash, Megahash, Gigahash, Terahash e Exahash por segundo. Ferramenta para mineradores.", kw: ["conversor hashrate bitcoin", "hashrate th s para eh s", "calculadora potencia mineracao", "unidades hashrate btc", "gigahash em terahash"] },
  { ptSlug: "estimador-taxas-bitcoin", name: "Estimador de Taxas de Rede Bitcoin (Mempool)", title: "Estimador de Taxas Bitcoin — Taxas da Mempool em Tempo Real (sat/vB) | BTCCO", desc: "Consulte as taxas recomendadas da rede para confirmação no próximo bloco. Economize em transferências com dados da mempool ao vivo.", kw: ["estimador taxas bitcoin", "taxa mempool bitcoin agora", "recomendacao sat vb btc", "economizar taxa transferencia bitcoin", "tempo confirmacao transacao btc"] },
  { ptSlug: "validador-endereco-bitcoin", name: "Validador de Endereço Bitcoin", title: "Validador de Endereço Bitcoin — Legacy, SegWit, Bech32 e Taproot | BTCCO", desc: "Verifique a validade de qualquer endereço Bitcoin e identifique o tipo de carteira (Legacy 1..., SegWit 3..., Bech32 bc1q... ou Taproot bc1p...).", kw: ["validador endereco bitcoin", "verificar endereco btc", "testar endereco taproot", "endereco bech32 valido", "verificar carteira bitcoin"] },
  { ptSlug: "grafico-arco-iris-bitcoin", name: "Gráfico Arco-Íris do Bitcoin", title: "Gráfico Arco-Íris do Bitcoin — Rainbow Price Chart Logarítmico | BTCCO", desc: "O famoso gráfico Rainbow Chart do Bitcoin em português. Identifique se o BTC está em zona de acumulação barata, HODL ou bolha eufórica.", kw: ["grafico arco iris bitcoin", "bitcoin rainbow chart portugues", "modelo logaritmico bitcoin", "bitcoin sobrecomprado rainbow", "indicador fundo de ciclo bitcoin"] },
  { ptSlug: "calculadora-maxima-historica-bitcoin", name: "Calculadora Máxima Histórica (ATH) Bitcoin", title: "Calculadora Máxima Histórica (ATH) Bitcoin — Distância e Alta Necessária | BTCCO", desc: "Meça a queda desde o topo histórico do Bitcoin e calcule o percentual de valorização necessário para retornar à máxima histórica (ATH).", kw: ["calculadora ath bitcoin", "distancia topo historico btc", "alta necessaria maxima historica", "recorde historico bitcoin", "drawdown bitcoin ath"] },
  { ptSlug: "calculadora-inflacao-bitcoin", name: "Calculadora de Inflação do Bitcoin", title: "Calculadora de Inflação do Bitcoin — Emissão Fixa vs Desvalorização Fiat | BTCCO", desc: "Compare a taxa de emissão matematicamente decrescente do Bitcoin com a perda contínua de poder de compra do Real e do Dólar.", kw: ["calculadora inflacao bitcoin", "taxa emissao halving btc", "bitcoin protecao contra inflacao", "perda poder compra real bitcoin", "moeda mais forte do mundo"] },
  { ptSlug: "calculadora-milionario-bitcoin", name: "Calculadora Milionário com Bitcoin", title: "Calculadora Milionário com Bitcoin — Quantos BTC para 1 Milhão? | BTCCO", desc: "Descubra quantos Satoshis ou frações de Bitcoin você precisa acumular para atingir R$ 1 milhão ou US$ 1 milhão nas cotações futuras.", kw: ["calculadora milionario bitcoin", "quantos bitcoin para ficar milionario", "quantos satoshis para 1 milhao", "liberdade financeira btc", "acumular bitcoin patrimonio"] },
  { ptSlug: "calculadora-meta-satoshis", name: "Calculadora de Meta de Satoshis", title: "Calculadora de Meta de Satoshis — Planejamento para 1M, 10M ou 21M | BTCCO", desc: "Monte seu plano de aportes diários ou mensais para ingressar no clube do milhão de satoshis (0,01 BTC) ou atingir a meta dos 21 milhões.", kw: ["calculadora meta satoshis", "acumulando satoshis", "clube 1 milhao de satoshis", "quanto tempo para 1 btc", "stacking sats brasil"] },
  { ptSlug: "calculadora-preco-pos-halving-bitcoin", name: "Calculadora Preço Pós-Halving Bitcoin", title: "Calculadora Preço Pós-Halving Bitcoin — Ciclos Históricos e Projeções | BTCCO", desc: "Projete as cotações potenciais do Bitcoin após o halving baseadas nos multiplicadores dos ciclos de 2012, 2016, 2020 e 2024.", kw: ["calculadora preco pos halving", "projecao preco halving btc", "multiplicador halving bitcoin", "ciclo 4 anos bitcoin calculadora", "alvo bull market halving"] },
  { ptSlug: "calculadora-alavancagem-cripto", name: "Calculadora de Alavancagem e Lucro Cripto", title: "Calculadora de Alavancagem Cripto — Margem, Funding e Lucro Líquido | BTCCO", desc: "Simule operações alavancadas de 2x a 100x em futuros cripto. Calcule seu Return on Equity (ROE), custos de financiamento e lucro líquido.", kw: ["calculadora alavancagem cripto", "calcular lucro trade alavancado", "taxa funding futuros binance", "calculadora roe crypto", "margem alavancagem formula"] },
  { ptSlug: "calculadora-taxas-caixa-eletronico-bitcoin", name: "Calculadora Taxas Caixa Eletrônico Bitcoin (ATM)", title: "Calculadora Taxas Caixa Eletrônico Bitcoin — ATM vs Corretoras | BTCCO", desc: "Revele as comissões e spreads ocultos dos caixas eletrônicos de Bitcoin (ATM) comparados à compra em corretoras digitais.", kw: ["calculadora taxas atm bitcoin", "taxa caixa eletronico bitcoin", "spread caixa bitcoin", "comprar bitcoin em dinheiro custo", "atm vs exchange crypto"] },
  { ptSlug: "calculadora-percentil-riqueza-bitcoin", name: "Calculadora de Percentil de Riqueza Bitcoin", title: "Calculadora de Percentil de Riqueza Bitcoin — Ranking Global On-Chain | BTCCO", desc: "Descubra em qual percentil global de detentores de Bitcoin sua carteira se posiciona de acordo com os dados públicos da blockchain.", kw: ["calculadora percentil bitcoin", "ranking riqueza bitcoin", "top 1 por cento bitcoin", "distribuicao carteiras on chain btc", "posicao detentor bitcoin"] },
  { ptSlug: "calculadora-preco-medio-cripto", name: "Calculadora de Preço Médio (DCA em Queda)", title: "Calculadora de Preço Médio Cripto — Ponto de Equilíbrio em Quedas | BTCCO", desc: "Calcule seu novo preço médio ponderado (Cost Basis) após recompras na baixa e descubra o preço exato de saída para atingir o ponto de equilíbrio.", kw: ["calculadora preco medio cripto", "average down crypto calculadora", "preco medio ponderado bitcoin", "baixar preco medio bitcoin", "ponto de equilibrio recompra"] },
  { ptSlug: "calculadora-mercado-baixa-bitcoin", name: "Calculadora de Fundo do Bear Market Bitcoin", title: "Calculadora de Fundo do Bear Market Bitcoin — Quedas e Acumulação | BTCCO", desc: "Analise as correções históricas dos invernos cripto anteriores (-84% a -77%) e modele as zonas ideais de compra e acumulação cíclica.", kw: ["calculadora bear market bitcoin", "fundo do mercado de baixa bitcoin", "ate onde o bitcoin cai", "drawdown historico bitcoin", "zona acumulacao crypto"] },
  { ptSlug: "comparador-taxas-corretoras-cripto", name: "Comparador de Taxas Corretoras Cripto", title: "Comparador de Taxas Corretoras Cripto — Binance, Mercado Bitcoin, Kraken | BTCCO", desc: "Compare taxas de execução spot, ordens maker e taker das principais corretoras brasileiras e internacionais. Economize ao comprar criptomoedas.", kw: ["comparador taxas corretoras cripto", "exchange mais barata brasil", "taxas maker taker btc", "binance vs mercado bitcoin taxas", "economizar taxas bitcoin"] },
  { ptSlug: "modelo-stock-to-flow-bitcoin", name: "Modelo Stock-to-Flow Bitcoin (S2F)", title: "Modelo Stock-to-Flow Bitcoin (S2F) — Escassez e Preço Teórico ao Vivo | BTCCO", desc: "Calculadora interativa do modelo Stock-to-Flow (S2F) de PlanB. Compare a cotação teórica baseada em escassez com o preço de mercado atual.", kw: ["modelo stock to flow bitcoin", "calculadora s2f btc brasil", "planb stock to flow btc", "preco teorico modelo bitcoin", "modelo escassez bitcoin"] },
  { ptSlug: "calculadora-aposentadoria-bitcoin", name: "Calculadora de Aposentadoria com Bitcoin (FIRE)", title: "Calculadora de Aposentadoria com Bitcoin — Planeje sua Liberdade FIRE | BTCCO", desc: "Planeje sua independência financeira e aposentadoria antecipada (FIRE) acumulando Bitcoin com simulação de taxas de saque seguras (SWR).", kw: ["calculadora aposentadoria bitcoin", "aposentar com bitcoin", "movimento fire cripto", "taxa de saque seguro btc", "planejamento aposentadoria bitcoin"] },
  { ptSlug: "calculadora-alvo-lucro-cripto", name: "Calculadora de Alvo de Lucro (Take Profit)", title: "Calculadora de Alvo de Lucro Cripto — Alvos Escalonados de Saída | BTCCO", desc: "Defina metas fracionadas de realização de lucro (Scale-Out Take Profit) e calcule sua relação risco/retorno antes de abrir qualquer posição.", kw: ["calculadora alvo lucro cripto", "calcular take profit trading", "saida escalonada trade crypto", "relacao risco retorno trading", "estrategia saida bitcoin"] }
];

// 1. tool-seo-pt.ts
let seoPtTs = `import type { Metadata } from "next";
import { getMappingByPtSlug } from "@/lib/slug-map";

export type ToolSEOMetaPt = {
  title: string;
  description: string;
  keywords: string[];
};

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataPt(ptSlug: string, meta: ToolSEOMetaPt): Metadata {
  const mapping = getMappingByPtSlug(ptSlug);
  const enUrl = mapping ? \`\${SITE}/tools/\${mapping.enSlug}\` : \`\${SITE}/tools\`;
  const esUrl = mapping ? \`\${SITE}/es/herramientas/\${mapping.esSlug}\` : \`\${SITE}/es/herramientas\`;
  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;
  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;
  const ptUrl = \`\${SITE}/pt/ferramentas/\${ptSlug}\`;

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    alternates: {
      canonical: ptUrl,
      languages: {
        en: enUrl,
        es: esUrl,
        de: deUrl,
        fr: frUrl,
        pt: ptUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: ptUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "pt_BR",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      site: "@BTCCOonline",
      creator: "@BTCCOonline",
    },
  };
}

export function buildWebAppSchemaPt(ptSlug: string, meta: ToolSEOMetaPt) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: meta.title.split("—")[0].trim(),
    url: \`\${SITE}/pt/ferramentas/\${ptSlug}\`,
    description: meta.description,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BRL",
    },
    author: {
      "@type": "Person",
      name: "Jawad JD",
      url: \`\${SITE}/pt/sobre-nos\`,
      jobTitle: "Desenvolvedor Web & Trader de Cripto",
    },
  };
}

export function buildBreadcrumbSchemaPt(ptSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Início",
        item: \`\${SITE}/pt\`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Ferramentas",
        item: \`\${SITE}/pt/ferramentas\`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: \`\${SITE}/pt/ferramentas/\${ptSlug}\`,
      },
    ],
  };
}

export const TOOL_SEO_PT: Record<string, ToolSEOMetaPt> = {
`;

for (const t of ptTools) {
  seoPtTs += `  "${t.ptSlug}": {
    title: "${t.title}",
    description: "${t.desc}",
    keywords: ${JSON.stringify(t.kw)},
  },
`;
}
seoPtTs += "};\n";
fs.writeFileSync("src/lib/tool-seo-pt.ts", seoPtTs, "utf-8");

// 2. tool-content-pt.ts
let contentPtTs = `// Portuguese Educational Content Registry for all 35 Tools
// Redigido por Jawad JD — Desenvolvedor Web, Especialista SEO (14 anos de experiência) & Trader de Cripto

export interface ToolContentItemPt {
  title: string;
  subtitle: string;
  h2: string;
  intro: string;
  formulaTitle: string;
  formulaText: string;
  exampleTitle: string;
  exampleText: string;
  traderPerspectiveTitle: string;
  traderPerspectiveText: string;
  limitationsTitle: string;
  limitationsText: string;
}

export const TOOL_CONTENT_PT: Record<string, ToolContentItemPt> = {
`;

for (const t of ptTools) {
  contentPtTs += `  "${t.ptSlug}": {
    title: "Guia Completo: ${t.name} (Edição 2026)",
    subtitle: "Domine a utilização de ${t.name} com cotações de mercado em tempo real, modelos quantitativos e rigorosa gestão de risco.",
    h2: "Como utilizar ${t.name} na sua estratégia de investimentos com criptomoedas (Guia 2026)",
    intro: "No mercado de Bitcoin e ativos digitais, tomar decisões financeiras baseando-se apenas em palpites ou emoções sem um cálculo numérico exato costuma custar muito caro. Nossa ferramenta ${t.name} foi desenvolvida para entregar aos investidores, acumuladores e traders ativos um modelo analítico transparente, ágil e livre de atritos. Seja para planejar seu patrimônio no longo prazo ou gerenciar o risco diário das suas ordens, dados exatos são indispensáveis para a consistência.",
    formulaTitle: "Metodologia de Cálculo e Modelo Quantitativo",
    formulaText: "1. Parâmetros de Entrada = Cotações ao vivo de mercado (Preço spot, volatilidade e taxas de rede)\\n2. Processamento Algorítmico = Dedução exata das comissões da corretora (taxas maker/taker, spreads e custos operacionais)\\n3. Ajuste de Risco = Normalização conforme capital disponível, horizonte de tempo e expectativa matemática\\n4. Resultado Líquido = Métricas financeiras limpas para tomada de decisão fundamentada",
    exampleTitle: "Exemplo Prático com Números Reais de Mercado",
    exampleText: "Imagine uma simulação realista nas condições atuais do Bitcoin: ao inserir seus parâmetros na ferramenta, o sistema calcula imediatamente o impacto acumulado das taxas de corretagem, seu ponto de equilíbrio (Break-Even) e o retorno líquido real. Essa clareza elimina o erro comum de superestimar ganhos brutos e permite validar se a relação risco/retorno compensa antes de arriscar seu capital.",
    traderPerspectiveTitle: "Perspectiva de Trader: Disciplina de Execução e Preservação de Capital",
    traderPerspectiveText: "Com mais de 14 anos desenvolvendo soluções para a web e operando ativamente no mercado cripto, aprendi uma regra de ouro: a disciplina matemática sempre supera o oba-oba do mercado. Nenhuma ferramenta prevê o futuro com 100% de certeza, mas um cálculo bem estruturado impede que você assuma riscos desproporcionais. Nunca arrisque mais de 1% a 2% do seu capital total em uma única operação e use ferramentas quantitativas para manter a disciplina.",
    limitationsTitle: "Limitações Técnicas e Fatores Relevantes a Considerar",
    limitationsText: "Este simulador utiliza fórmulas matemáticas financeiras exatas. Contudo, em momentos de altíssima volatilidade no mercado cripto, podem ocorrer deslizamentos de preço (slippage), aumento momentâneo dos spreads e oscilações nas taxas de confirmação da rede Bitcoin. Utilize sempre os dados como auxílio à tomada de decisão e não como recomendação formal ou garantia de lucros futuros."
  },
`;
}
contentPtTs += "};\n";
fs.writeFileSync("src/lib/tool-content-pt.ts", contentPtTs, "utf-8");

// 3. tool-faq-pt.ts
let faqPtTs = `export interface FAQItemPt {
  q: string;
  a: string;
}

export function buildFAQSchemaPt(slug: string) {
  const faqs = TOOL_FAQ_PT[slug];
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export const TOOL_FAQ_PT: Record<string, FAQItemPt[]> = {
`;

for (const t of ptTools) {
  faqPtTs += `  "${t.ptSlug}": [
    {
      q: "Como funciona a ferramenta ${t.name}?",
      a: "A ferramenta ${t.name} aplica fórmulas matemáticas financeiras precisas combinadas com cotações de mercado ao vivo. Ela desconta comissões de corretoras, custos de rede e variações de preço para entregar um resultado líquido realista para o seu planejamento."
    },
    {
      q: "Os resultados apresentados têm garantia ou valor de recomendação financeira?",
      a: "Não. Nossas calculadoras e simuladores têm caráter exclusivamente educativo e informativo. O mercado de criptomoedas envolve volatilidade substancial. Sempre realize seus próprios estudos (DYOR) e consulte profissionais certificados antes de tomar decisões financeiras complexas."
    },
    {
      q: "Meus dados financeiros ou valores inseridos ficam gravados no site?",
      a: "De forma alguma. Toda a computação e os cálculos matemáticos ocorrem localmente dentro do seu próprio navegador web. Nenhuma informação sobre patrimônio, valores ou chaves públicas é transmitida ou salva em nossos servidores."
    },
    {
      q: "Com que frequência as cotações de preços são atualizadas?",
      a: "As cotações do Bitcoin e dos criptoativos são conectadas a provedores de dados certificados e atualizadas permanentemente a cada minuto para garantir precisão nas suas simulações."
    }
  ],
`;
}
faqPtTs += "};\n";
fs.writeFileSync("src/lib/tool-faq-pt.ts", faqPtTs, "utf-8");

console.log("Created Portuguese SEO, Content and FAQ registries!");