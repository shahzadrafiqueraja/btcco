import type { Metadata } from "next";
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
  const enUrl = mapping ? `${SITE}/tools/${mapping.enSlug}` : `${SITE}/tools`;
  const esUrl = mapping ? `${SITE}/es/herramientas/${mapping.esSlug}` : `${SITE}/es/herramientas`;
  const deUrl = mapping ? `${SITE}/de/werkzeuge/${mapping.deSlug}` : `${SITE}/de/werkzeuge`;
  const frUrl = mapping ? `${SITE}/fr/outils/${mapping.frSlug}` : `${SITE}/fr/outils`;
  const ptUrl = `${SITE}/pt/ferramentas/${ptSlug}`;
  const itUrl = mapping ? `${SITE}/it/strumenti/${mapping.itSlug}` : `${SITE}/it/strumenti`;
  const nlUrl = mapping ? `${SITE}/nl/tools/${mapping.nlSlug}` : `${SITE}/nl/tools`;
  const plUrl = mapping ? `${SITE}/pl/narzedzia/${mapping.plSlug}` : `${SITE}/pl/narzedzia`;
  const trUrl = mapping ? `${SITE}/tr/araclar/${mapping.trSlug}` : `${SITE}/tr/araclar`;
  const svUrl = mapping ? `${SITE}/sv/verktyg/${mapping.svSlug}` : `${SITE}/sv/verktyg`;
  const roUrl = mapping ? `${SITE}/ro/instrumente/${mapping.roSlug}` : `${SITE}/ro/instrumente`;
  const idUrl = mapping ? `${SITE}/id/alat/${mapping.idSlug}` : `${SITE}/id/alat`;
  const ruUrl = mapping ? `${SITE}/ru/instrumenty/${mapping.ruSlug}` : `${SITE}/ru/instrumenty`;
  const ukUrl = mapping ? `${SITE}/uk/instrumenty/${mapping.ukSlug}` : `${SITE}/uk/instrumenty`;
  const viUrl = mapping ? `${SITE}/vi/cong-cu/${mapping.viSlug}` : `${SITE}/vi/cong-cu`;
  const jaUrl = mapping ? `${SITE}/ja/tsuru/${mapping.jaSlug}` : `${SITE}/ja/tsuru`;
  const koUrl = mapping ? `${SITE}/ko/dogu/${mapping.koSlug}` : `${SITE}/ko/dogu`;
  const zhUrl = mapping ? `${SITE}/zh/gongju/${mapping.zhSlug}` : `${SITE}/zh/gongju`;
  const arUrl = mapping ? `${SITE}/ar/adawat/${mapping.arSlug}` : `${SITE}/ar/adawat`;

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
        it: itUrl,
        nl: nlUrl,
        pl: plUrl,
        tr: trUrl,
        sv: svUrl,
        ro: roUrl,
        id: idUrl,
        ru: ruUrl,
        uk: ukUrl,
        vi: viUrl,
        ja: jaUrl,
        ko: koUrl,
        zh: zhUrl,
        ar: arUrl,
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
    url: `${SITE}/pt/ferramentas/${ptSlug}`,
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
      url: `${SITE}/pt/sobre-nos`,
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
        item: `${SITE}/pt`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Ferramentas",
        item: `${SITE}/pt/ferramentas`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/pt/ferramentas/${ptSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_PT: Record<string, ToolSEOMetaPt> = {
  "calculadora-lucro-bitcoin": {
    title: "Calculadora de Lucro Bitcoin — Simule Ganhos e PnL Líquido de Taxas | BTCCO",
    description: "Calcule seu lucro ou prejuízo real com Bitcoin em reais e dólares com dedução exata de taxas de corretoras. Ferramenta gratuita para investidores cripto.",
    keywords: ["calculadora lucro bitcoin","calcular lucro crypto","bitcoin pnl calculadora","calculadora rendimento bitcoin real","lucro liquido bitcoin brasil"],
  },
  "simulador-dca-bitcoin": {
    title: "Simulador DCA Bitcoin — Retornos Históricos e Juros Compostos | BTCCO",
    description: "Simule compras programadas (DCA) de Bitcoin com cotações históricas oficiais da Binance. Compare DCA vs investimento único (Lump Sum).",
    keywords: ["simulador dca bitcoin","calculadora dca criptomoedas","comprar bitcoin todo mes","estrategia dca bitcoin brasil","dca vs lump sum"],
  },
  "conversor-satoshi-real": {
    title: "Conversor Satoshi em Real — Satoshis, BTC e BRL em Tempo Real | BTCCO",
    description: "Converta Satoshis em Reais (BRL), Dólares (USD) e Euros (EUR) ao vivo. Cotação do Bitcoin em tempo real e tabela completa de frações e unidades.",
    keywords: ["conversor satoshi real","quanto vale 1 satoshi em real","satoshi para btc","calcular satoshis em reais","conversor bitcoin real"],
  },
  "indice-medo-ganancia-bitcoin": {
    title: "Índice de Medo e Ganância Bitcoin — Sentimento de Mercado em Tempo Real | BTCCO",
    description: "Acompanhe o Fear & Greed Index do Bitcoin hoje com histórico de 30 dias, análise psicológica e zonas estratégicas de acumulação para investidores.",
    keywords: ["indice medo e ganancia bitcoin","fear and greed index portugues","sentimento mercado criptomoedas","fear and greed hoje","indicador sentimento bitcoin"],
  },
  "contagem-regressiva-halving-bitcoin": {
    title: "Contagem Regressiva Halving Bitcoin — Próximo Halving 2028 | BTCCO",
    description: "Contagem regressiva ao vivo para o 5º halving do Bitcoin em abril de 2028. Blocos restantes, redução da recompensa por bloco e histórico dos ciclos.",
    keywords: ["contagem regressiva halving bitcoin","data proximo halving btc","bitcoin halving 2028","recompensa de bloco btc","ciclos halving bitcoin"],
  },
  "calculadora-rentabilidade-mineracao-bitcoin": {
    title: "Calculadora de Mineração Bitcoin — Custo de Energia e Lucro ASIC | BTCCO",
    description: "Calcule a rentabilidade diária e mensal da mineração de Bitcoin com dificuldade de rede atualizada, custo de kWh e presets dos principais mineradores ASIC.",
    keywords: ["calculadora mineracao bitcoin","rentabilidade mineracao btc brasil","quanto rende minerar bitcoin","custo energia minerar btc","ponto de equilibrio mineracao"],
  },
  "calculadora-roi-criptomoedas": {
    title: "Calculadora ROI Criptomoedas — Retorno sobre Investimento e Múltiplos | BTCCO",
    description: "Calcule o Retorno sobre Investimento (ROI), múltiplo de capital (ex: 5x, 10x) e rendimento anualizado de qualquer operação ou investimento em cripto.",
    keywords: ["calculadora roi criptomoedas","calcular retorno cripto","multiplo lucro bitcoin","calculadora rentabilidade trade","porcentagem lucro bitcoin"],
  },
  "calculadora-imposto-criptomoedas-brasil": {
    title: "Calculadora de Imposto de Renda Criptomoedas Brasil — Ganho de Capital | BTCCO",
    description: "Estime seu imposto de renda sobre criptomoedas no Brasil (isenção R$ 35k/mês, alíquotas progressivas de 15% a 22,5% e GCAP).",
    keywords: ["calculadora imposto criptomoedas","imposto de renda bitcoin brasil","declarar bitcoin irrf","gcap criptomoedas calcular","isencao 35 mil cripto"],
  },
  "e-se-eu-tivesse-comprado-bitcoin": {
    title: "E Se Eu Tivesse Comprado Bitcoin? — Simulador Histórico de Compras | BTCCO",
    description: "Descubra quanto valeria hoje se você tivesse investido R$ 500 ou R$ 1.000 em Bitcoin entre 2011 e 2024. Simulação histórica com dados reais.",
    keywords: ["e se eu tivesse comprado bitcoin","simulador historico bitcoin","quanto valeria meu bitcoin hoje","investir no passado bitcoin"],
  },
  "calculadora-liquidacao-cripto": {
    title: "Calculadora de Liquidação Cripto — Preço Exato Long e Short | BTCCO",
    description: "Calcule o preço de liquidação exato das suas operações com alavancagem na Binance, Bybit e exchanges de futuros. Proteja seu capital de trading.",
    keywords: ["calculadora liquidacao cripto","preco liquidacao binance futuros","margem isolada calculadora","distancia liquidacao alavancagem","evitar liquidacao crypto"],
  },
  "calculadora-staking-criptomoedas": {
    title: "Calculadora de Staking Cripto — Rendimentos APY e Juros Compostos | BTCCO",
    description: "Estime seus rendimentos passivos de staking para ETH, SOL, ADA, DOT e stablecoins com cálculo automático de juros compostos (APY / APR).",
    keywords: ["calculadora staking criptomoedas","rendimento staking crypto","calcular apy staking","renda passiva bitcoin ethereum","simulador staking solana"],
  },
  "calculadora-cagr-bitcoin": {
    title: "Calculadora CAGR Bitcoin — Taxa de Crescimento Anual Composta | BTCCO",
    description: "Calcule o CAGR histórico do Bitcoin em qualquer período e compare seu retorno composto contra o Ibovespa, S&P 500 e ouro.",
    keywords: ["calculadora cagr bitcoin","taxa crescimento anual bitcoin","retorno composto btc","cagr bitcoin vs ibovespa","rentabilidade historica crypto"],
  },
  "calculadora-tamanho-posicao-cripto": {
    title: "Calculadora de Tamanho de Posição Cripto — Gestão de Risco e Stop Loss | BTCCO",
    description: "Determine o tamanho de lote matematicamente ideal para suas operações com base no capital da conta, risco máximo de 1% a 2% e stop loss.",
    keywords: ["calculadora tamanho posicao cripto","gestao de risco trading criptomoedas","tamanho do lote stop loss btc","money management crypto","risco retorno trade"],
  },
  "calculadora-valor-futuro-bitcoin": {
    title: "Calculadora de Valor Futuro do Bitcoin — Projeções de Patrimônio | BTCCO",
    description: "Projete quanto valerá sua reserva de Bitcoins se a cotação atingir US$ 250k, 500k ou 1 milhão, considerando compras regulares de acumulação.",
    keywords: ["calculadora valor futuro bitcoin","projecao preco bitcoin","patrimonio futuro bitcoin","quanto vai valer meu bitcoin","bitcoin 1 milhao de dolares"],
  },
  "calculadora-carteira-criptomoedas": {
    title: "Calculadora de Carteira Cripto — Alocação, Saldo e PnL Consolidado | BTCCO",
    description: "Acompanhe o valor total da sua carteira, percentuais de diversificação de ativos e lucros não realizados sem precisar conectar sua wallet.",
    keywords: ["calculadora carteira criptomoedas","gerenciador portfolio crypto","alocacao carteira btc eth","calcular lucro portfolio cripto","tracker carteira bitcoin"],
  },
  "conversor-bitcoin-real": {
    title: "Conversor Bitcoin em Real — Cotação em Tempo Real BRL, USD, EUR | BTCCO",
    description: "Converta Bitcoin para Real brasileiro (BRL), Dólar americano (USD), Euro e moedas globais com cotação atualizada minuto a minuto.",
    keywords: ["conversor bitcoin real","btc em real hoje","cotacao bitcoin real live","1 bitcoin em reais","calculadora preco bitcoin brl"],
  },
  "conversor-unidades-bitcoin": {
    title: "Conversor de Unidades Bitcoin — BTC, mBTC, µBTC, Bits e Satoshis | BTCCO",
    description: "Sincronize todas as denominações do Bitcoin em tempo real: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshis. Tabela de conversão.",
    keywords: ["conversor unidades bitcoin","fracoes do bitcoin","mbtc em btc","quantos satoshis tem um bitcoin","tabela unidades satoshi"],
  },
  "conversor-hashrate-bitcoin": {
    title: "Conversor de Hashrate Bitcoin — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO",
    description: "Converta potências computacionais de mineração entre Kilohash, Megahash, Gigahash, Terahash e Exahash por segundo. Ferramenta para mineradores.",
    keywords: ["conversor hashrate bitcoin","hashrate th s para eh s","calculadora potencia mineracao","unidades hashrate btc","gigahash em terahash"],
  },
  "estimador-taxas-bitcoin": {
    title: "Estimador de Taxas Bitcoin — Taxas da Mempool em Tempo Real (sat/vB) | BTCCO",
    description: "Consulte as taxas recomendadas da rede para confirmação no próximo bloco. Economize em transferências com dados da mempool ao vivo.",
    keywords: ["estimador taxas bitcoin","taxa mempool bitcoin agora","recomendacao sat vb btc","economizar taxa transferencia bitcoin","tempo confirmacao transacao btc"],
  },
  "validador-endereco-bitcoin": {
    title: "Validador de Endereço Bitcoin — Legacy, SegWit, Bech32 e Taproot | BTCCO",
    description: "Verifique a validade de qualquer endereço Bitcoin e identifique o tipo de carteira (Legacy 1..., SegWit 3..., Bech32 bc1q... ou Taproot bc1p...).",
    keywords: ["validador endereco bitcoin","verificar endereco btc","testar endereco taproot","endereco bech32 valido","verificar carteira bitcoin"],
  },
  "grafico-arco-iris-bitcoin": {
    title: "Gráfico Arco-Íris do Bitcoin — Rainbow Price Chart Logarítmico | BTCCO",
    description: "O famoso gráfico Rainbow Chart do Bitcoin em português. Identifique se o BTC está em zona de acumulação barata, HODL ou bolha eufórica.",
    keywords: ["grafico arco iris bitcoin","bitcoin rainbow chart portugues","modelo logaritmico bitcoin","bitcoin sobrecomprado rainbow","indicador fundo de ciclo bitcoin"],
  },
  "calculadora-maxima-historica-bitcoin": {
    title: "Calculadora Máxima Histórica (ATH) Bitcoin — Distância e Alta Necessária | BTCCO",
    description: "Meça a queda desde o topo histórico do Bitcoin e calcule o percentual de valorização necessário para retornar à máxima histórica (ATH).",
    keywords: ["calculadora ath bitcoin","distancia topo historico btc","alta necessaria maxima historica","recorde historico bitcoin","drawdown bitcoin ath"],
  },
  "calculadora-inflacao-bitcoin": {
    title: "Calculadora de Inflação do Bitcoin — Emissão Fixa vs Desvalorização Fiat | BTCCO",
    description: "Compare a taxa de emissão matematicamente decrescente do Bitcoin com a perda contínua de poder de compra do Real e do Dólar.",
    keywords: ["calculadora inflacao bitcoin","taxa emissao halving btc","bitcoin protecao contra inflacao","perda poder compra real bitcoin","moeda mais forte do mundo"],
  },
  "calculadora-milionario-bitcoin": {
    title: "Calculadora Milionário com Bitcoin — Quantos BTC para 1 Milhão? | BTCCO",
    description: "Descubra quantos Satoshis ou frações de Bitcoin você precisa acumular para atingir R$ 1 milhão ou US$ 1 milhão nas cotações futuras.",
    keywords: ["calculadora milionario bitcoin","quantos bitcoin para ficar milionario","quantos satoshis para 1 milhao","liberdade financeira btc","acumular bitcoin patrimonio"],
  },
  "calculadora-meta-satoshis": {
    title: "Calculadora de Meta de Satoshis — Planejamento para 1M, 10M ou 21M | BTCCO",
    description: "Monte seu plano de aportes diários ou mensais para ingressar no clube do milhão de satoshis (0,01 BTC) ou atingir a meta dos 21 milhões.",
    keywords: ["calculadora meta satoshis","acumulando satoshis","clube 1 milhao de satoshis","quanto tempo para 1 btc","stacking sats brasil"],
  },
  "calculadora-preco-pos-halving-bitcoin": {
    title: "Calculadora Preço Pós-Halving Bitcoin — Ciclos Históricos e Projeções | BTCCO",
    description: "Projete as cotações potenciais do Bitcoin após o halving baseadas nos multiplicadores dos ciclos de 2012, 2016, 2020 e 2024.",
    keywords: ["calculadora preco pos halving","projecao preco halving btc","multiplicador halving bitcoin","ciclo 4 anos bitcoin calculadora","alvo bull market halving"],
  },
  "calculadora-alavancagem-cripto": {
    title: "Calculadora de Alavancagem Cripto — Margem, Funding e Lucro Líquido | BTCCO",
    description: "Simule operações alavancadas de 2x a 100x em futuros cripto. Calcule seu Return on Equity (ROE), custos de financiamento e lucro líquido.",
    keywords: ["calculadora alavancagem cripto","calcular lucro trade alavancado","taxa funding futuros binance","calculadora roe crypto","margem alavancagem formula"],
  },
  "calculadora-taxas-caixa-eletronico-bitcoin": {
    title: "Calculadora Taxas Caixa Eletrônico Bitcoin — ATM vs Corretoras | BTCCO",
    description: "Revele as comissões e spreads ocultos dos caixas eletrônicos de Bitcoin (ATM) comparados à compra em corretoras digitais.",
    keywords: ["calculadora taxas atm bitcoin","taxa caixa eletronico bitcoin","spread caixa bitcoin","comprar bitcoin em dinheiro custo","atm vs exchange crypto"],
  },
  "calculadora-percentil-riqueza-bitcoin": {
    title: "Calculadora de Percentil de Riqueza Bitcoin — Ranking Global On-Chain | BTCCO",
    description: "Descubra em qual percentil global de detentores de Bitcoin sua carteira se posiciona de acordo com os dados públicos da blockchain.",
    keywords: ["calculadora percentil bitcoin","ranking riqueza bitcoin","top 1 por cento bitcoin","distribuicao carteiras on chain btc","posicao detentor bitcoin"],
  },
  "calculadora-preco-medio-cripto": {
    title: "Calculadora de Preço Médio Cripto — Ponto de Equilíbrio em Quedas | BTCCO",
    description: "Calcule seu novo preço médio ponderado (Cost Basis) após recompras na baixa e descubra o preço exato de saída para atingir o ponto de equilíbrio.",
    keywords: ["calculadora preco medio cripto","average down crypto calculadora","preco medio ponderado bitcoin","baixar preco medio bitcoin","ponto de equilibrio recompra"],
  },
  "calculadora-mercado-baixa-bitcoin": {
    title: "Calculadora de Fundo do Bear Market Bitcoin — Quedas e Acumulação | BTCCO",
    description: "Analise as correções históricas dos invernos cripto anteriores (-84% a -77%) e modele as zonas ideais de compra e acumulação cíclica.",
    keywords: ["calculadora bear market bitcoin","fundo do mercado de baixa bitcoin","ate onde o bitcoin cai","drawdown historico bitcoin","zona acumulacao crypto"],
  },
  "comparador-taxas-corretoras-cripto": {
    title: "Comparador de Taxas Corretoras Cripto — Binance, Mercado Bitcoin, Kraken | BTCCO",
    description: "Compare taxas de execução spot, ordens maker e taker das principais corretoras brasileiras e internacionais. Economize ao comprar criptomoedas.",
    keywords: ["comparador taxas corretoras cripto","exchange mais barata brasil","taxas maker taker btc","binance vs mercado bitcoin taxas","economizar taxas bitcoin"],
  },
  "modelo-stock-to-flow-bitcoin": {
    title: "Modelo Stock-to-Flow Bitcoin (S2F) — Escassez e Preço Teórico ao Vivo | BTCCO",
    description: "Calculadora interativa do modelo Stock-to-Flow (S2F) de PlanB. Compare a cotação teórica baseada em escassez com o preço de mercado atual.",
    keywords: ["modelo stock to flow bitcoin","calculadora s2f btc brasil","planb stock to flow btc","preco teorico modelo bitcoin","modelo escassez bitcoin"],
  },
  "calculadora-aposentadoria-bitcoin": {
    title: "Calculadora de Aposentadoria com Bitcoin — Planeje sua Liberdade FIRE | BTCCO",
    description: "Planeje sua independência financeira e aposentadoria antecipada (FIRE) acumulando Bitcoin com simulação de taxas de saque seguras (SWR).",
    keywords: ["calculadora aposentadoria bitcoin","aposentar com bitcoin","movimento fire cripto","taxa de saque seguro btc","planejamento aposentadoria bitcoin"],
  },
  "calculadora-alvo-lucro-cripto": {
    title: "Calculadora de Alvo de Lucro Cripto — Alvos Escalonados de Saída | BTCCO",
    description: "Defina metas fracionadas de realização de lucro (Scale-Out Take Profit) e calcule sua relação risco/retorno antes de abrir qualquer posição.",
    keywords: ["calculadora alvo lucro cripto","calcular take profit trading","saida escalonada trade crypto","relacao risco retorno trading","estrategia saida bitcoin"],
  },
};
