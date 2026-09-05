import type { Metadata } from "next";
import { getMappingByEsSlug } from "@/lib/slug-map";

export type ToolSEOMetaEs = {
  title: string;
  description: string;
  keywords: string[];
};

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataEs(esSlug: string, meta: ToolSEOMetaEs): Metadata {
  const mapping = getMappingByEsSlug(esSlug);
  const enUrl = mapping ? `${SITE}/tools/${mapping.enSlug}` : `${SITE}/tools`;
  const esUrl = `${SITE}/es/herramientas/${esSlug}`;
  const deUrl = mapping ? `${SITE}/de/werkzeuge/${mapping.deSlug}` : `${SITE}/de/werkzeuge`;
  const frUrl = mapping ? `${SITE}/fr/outils/${mapping.frSlug}` : `${SITE}/fr/outils`;
  const ptUrl = mapping ? `${SITE}/pt/ferramentas/${mapping.ptSlug}` : `${SITE}/pt/ferramentas`;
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
      canonical: esUrl,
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
      url: esUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "es_ES",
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

export function buildWebAppSchemaEs(esSlug: string, meta: ToolSEOMetaEs) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: meta.title.split("—")[0].trim(),
    description: meta.description,
    url: `${SITE}/es/herramientas/${esSlug}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web Browser",
    offers: { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    provider: { "@type": "Organization", name: SITE_NAME, url: `${SITE}/es` },
    isAccessibleForFree: true,
    browserRequirements: "Requiere JavaScript",
    inLanguage: "es",
  };
}

export function buildBreadcrumbSchemaEs(esSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE}/es` },
      { "@type": "ListItem", position: 2, name: "Herramientas", item: `${SITE}/es/herramientas` },
      { "@type": "ListItem", position: 3, name: toolName, item: `${SITE}/es/herramientas/${esSlug}` },
    ],
  };
}

export const TOOL_SEO_ES: Record<string, ToolSEOMetaEs> = {
  "calculadora-ganancias-bitcoin": {
    title: "Calculadora de Ganancias Bitcoin — Calcular P&L Cripto Gratis | BTCCO",
    description: "Calcula tus ganancias o pérdidas netas en Bitcoin y criptomonedas. Incluye comisiones de compra, venta, ROI porcentual y precio de equilibrio. 100% gratis.",
    keywords: ["calculadora de ganancias bitcoin", "calcular beneficio bitcoin", "calculadora crypto profit", "ganancias y perdidas btc", "retorno inversion bitcoin"],
  },
  "calculadora-dca-bitcoin": {
    title: "Calculadora DCA Bitcoin — Inversión Periódica con Precios Históricos | BTCCO",
    description: "Simula tu estrategia Dollar Cost Averaging (DCA) con precios históricos reales de Bitcoin. Compara DCA vs inversión única (lump sum) y exporta tus datos en CSV.",
    keywords: ["calculadora dca bitcoin", "dollar cost averaging bitcoin espanol", "inversion recurrente btc", "calcular dca cripto", "comprar bitcoin cada mes"],
  },
  "convertidor-satoshi": {
    title: "Convertidor de Satoshi a Dólar, Euro y BTC en Vivo | BTCCO",
    description: "Convierte Satoshis a Bitcoin, USD, EUR y más divisas en tiempo real. Tabla de equivalencias, valores por unidad y calculadora de satoshis instantánea.",
    keywords: ["convertidor satoshi a dolar", "calcular satoshis a btc", "cuanto vale un satoshi", "conversor satoshi euro", "satoshis a usd"],
  },
  "indice-miedo-codicia-bitcoin": {
    title: "Índice de Miedo y Codicia Bitcoin (Fear & Greed Index) en Español | BTCCO",
    description: "Consulta el índice de miedo y codicia de Bitcoin actualizado a diario. Aprende a interpretar el sentimiento del mercado cripto para tomar mejores decisiones.",
    keywords: ["indice de miedo y codicia bitcoin", "fear and greed index espanol", "sentimiento mercado crypto", "indicador miedo codicia btc"],
  },
  "cuenta-regresiva-halving-bitcoin": {
    title: "Cuenta Regresiva Halving Bitcoin — Fecha y Reloj en Vivo | BTCCO",
    description: "Contador en tiempo real del próximo halving de Bitcoin (2028). Historial completo de halvings, reducción de recompensas por bloque e impacto en el precio.",
    keywords: ["halving bitcoin cuenta regresiva", "cuando es el proximo halving de bitcoin", "reloj halving btc", "recompensa bloque bitcoin 2028"],
  },
  "calculadora-rentabilidad-mineria-bitcoin": {
    title: "Calculadora de Minería Bitcoin — Rentabilidad de Mineros ASIC | BTCCO",
    description: "Calcula la rentabilidad real de minar Bitcoin según tu hashrate (TH/s), consumo eléctrico (Watts) y costo por kWh. Presets para Antminer S21 y Whatsminer.",
    keywords: ["calculadora mineria bitcoin", "rentabilidad minar bitcoin 2026", "ganancias asic bitcoin", "minar bitcoin calculadora costo luz"],
  },
  "calculadora-roi-criptomonedas": {
    title: "Calculadora ROI Criptomonedas — Retorno sobre Inversión Real | BTCCO",
    description: "Calcula el retorno de inversión (ROI) neto y multiplicador de tus operaciones en criptomonedas tras descontar tarifas. Compara con la bolsa y activos tradicionales.",
    keywords: ["calculadora roi criptomonedas", "retorno de inversion crypto", "calcular roi trading bitcoin", "multiplicador ganancias cripto"],
  },
  "calculadora-impuestos-criptomonedas": {
    title: "Calculadora de Impuestos Criptomonedas — Ganancias de Capital | BTCCO",
    description: "Estima tus impuestos por ganancias de capital en criptomonedas a corto y largo plazo. Conoce cómo declarar permutas y ventas en España y Latinoamérica.",
    keywords: ["calculadora impuestos criptomonedas", "declarar bitcoin hacienda", "impuestos cripto espana", "ganancias de capital criptomonedas"],
  },
  "que-hubiera-pasado-si-compraba-bitcoin": {
    title: "¿Qué Hubiera Pasado Si Compraba Bitcoin? — Simulador Histórico | BTCCO",
    description: "Descubre cuánto dinero tendrías hoy si hubieras invertido en Bitcoin en 2011, 2015, 2020 o el crash del COVID. Simulador con precios históricos reales.",
    keywords: ["que hubiera pasado si compraba bitcoin", "si hubiera invertido 1000 en bitcoin", "simulador historico bitcoin", "precio pasado bitcoin inversion"],
  },
  "calculadora-liquidacion-cripto": {
    title: "Calculadora de Liquidación Cripto — Precio Exacto en Largos y Cortos | BTCCO",
    description: "Calcula el precio exacto de liquidación para posiciones apalancadas en Binance, Bybit u OKX. Fórmulas para posiciones Long y Short con gestión de riesgo.",
    keywords: ["calculadora liquidacion crypto", "precio de liquidacion futuros", "calcular liquidacion binance", "apalancamiento crypto riesgo"],
  },
  "calculadora-staking-criptomonedas": {
    title: "Calculadora de Staking Cripto — Interés Compuesto y Rendimiento APY | BTCCO",
    description: "Calcula tus rendimientos de staking diario, mensual y anual con interés compuesto. Proyecta tus recompensas pasivas en ETH, SOL, ADA y más.",
    keywords: ["calculadora staking criptomonedas", "rendimiento staking apy", "calcular intereses crypto", "ganancias pasivas staking"],
  },
  "calculadora-cagr-bitcoin": {
    title: "Calculadora CAGR Bitcoin — Tasa de Crecimiento Anual Compuesto | BTCCO",
    description: "Mide la tasa de crecimiento anual compuesto (CAGR) de Bitcoin en cualquier ventana temporal. Compara el rendimiento histórico de BTC frente al S&P 500 y Oro.",
    keywords: ["calculadora cagr bitcoin", "tasa de crecimiento anual compuesto btc", "rendimiento anualizado bitcoin", "cagr vs sp500"],
  },
  "calculadora-tamano-posicion-cripto": {
    title: "Calculadora de Tamaño de Posición Cripto — Gestión de Riesgo | BTCCO",
    description: "Calcula el tamaño óptimo de tu orden según el porcentaje de capital a arriesgar (1-2%) y la distancia a tu Stop Loss. Evita liquidaciones innecesarias.",
    keywords: ["calculadora tamano de posicion crypto", "gestion de riesgo trading", "calcular tamano orden futuros", "stop loss porcentaje riesgo"],
  },
  "calculadora-valor-futuro-bitcoin": {
    title: "Calculadora de Valor Futuro de Bitcoin — Proyecciones de Precio | BTCCO",
    description: "Proyecta cuánto valdrá tu inversión en Bitcoin a 5, 10 o 20 años bajo diferentes tasas de crecimiento anual. Basado en el interés compuesto.",
    keywords: ["calculadora valor futuro bitcoin", "cuanto valdra bitcoin en 2030", "proyeccion precio bitcoin", "interes compuesto btc"],
  },
  "calculadora-cartera-criptomonedas": {
    title: "Calculadora de Cartera Criptomonedas — Asignación y Saldo Total | BTCCO",
    description: "Calcula el saldo total de tu portafolio cripto, porcentaje de asignación por activo y ganancias no realizadas con cotizaciones en vivo.",
    keywords: ["calculadora cartera criptomonedas", "control portafolio crypto", "calcular porcentaje activos bitcoin", "balance cartera cripto"],
  },
  "conversor-bitcoin": {
    title: "Conversor de Bitcoin a Dólar, Euro, MXN, ARS y COP en Vivo | BTCCO",
    description: "Convierte Bitcoin a divisas fiduciarias al instante con tasas en tiempo real: USD, EUR, GBP, Peso Mexicano (MXN), Peso Argentino (ARS) y más.",
    keywords: ["conversor bitcoin", "convertidor bitcoin a dolar", "convertir btc a euro", "precio bitcoin peso mexicano", "bitcoin a pesos argentinos"],
  },
  "conversor-unidades-bitcoin": {
    title: "Conversor de Unidades Bitcoin — BTC, mBTC, Bits y Satoshis | BTCCO",
    description: "Convierte entre todas las denominaciones de Bitcoin: BTC, millibitcoins (mBTC), microbitcoins (bits) y satoshis con sincronización inmediata.",
    keywords: ["conversor unidades bitcoin", "cuantos satoshis tiene un bitcoin", "mbtc a btc", "bits a satoshis convertidor"],
  },
  "conversor-hashrate-bitcoin": {
    title: "Conversor de Hashrate Bitcoin — TH/s, GH/s, PH/s y EH/s | BTCCO",
    description: "Convierte potencia de minería entre Hashes por segundo (H/s), Kilohash, Megahash, Gigahash, Terahash, Petahash y Exahash al instante.",
    keywords: ["conversor hashrate bitcoin", "convertidor hashrate mineria", "ths a phs", "equivalencias hashrate crypto"],
  },
  "estimador-comisiones-bitcoin": {
    title: "Estimador de Comisiones Bitcoin — Mempool y Sat/vB en Vivo | BTCCO",
    description: "Consulta las comisiones recomendadas de la red Bitcoin en tiempo real (mempool.space). Tasas para inclusión en el siguiente bloque o transacciones económicas.",
    keywords: ["estimador comisiones bitcoin", "comision transaccion bitcoin sat vb", "mempool tarifas en vivo", "cuanto cuesta transferir bitcoin"],
  },
  "validador-direcciones-bitcoin": {
    title: "Validador de Direcciones Bitcoin — Comprobar Formato BTC | BTCCO",
    description: "Verifica si una dirección Bitcoin es válida antes de enviar fondos. Compatible con formatos Legacy (1...), SegWit P2SH (3...), Native SegWit (bc1q) y Taproot (bc1p).",
    keywords: ["validador direcciones bitcoin", "verificar direccion btc", "validar formato billetera bitcoin", "bech32 taproot checker"],
  },
  "grafico-arcoiris-bitcoin": {
    title: "Gráfico Arcoíris de Bitcoin (Rainbow Chart) en Vivo | BTCCO",
    description: "Herramienta interactiva del gráfico arcoíris de Bitcoin con bandas de valoración logarítmica. Identifica zonas históricas de compra, acumulación y venta.",
    keywords: ["grafico arcoiris bitcoin", "rainbow chart btc espanol", "bandas logaritmicas bitcoin", "cuando comprar bitcoin arcoiris"],
  },
  "calculadora-maximo-historico-bitcoin": {
    title: "Calculadora de Máximo Histórico (ATH) Bitcoin — Drawdown y Brecha | BTCCO",
    description: "Mide cuánto ha caído Bitcoin desde su All-Time High (ATH), los días transcurridos y el porcentaje de subida exacto necesario para marcar un nuevo récord.",
    keywords: ["calculadora ath bitcoin", "maximo historico bitcoin distancia", "cuanto falta para nuevo ath btc", "caida desde el maximo bitcoin"],
  },
  "calculadora-inflacion-bitcoin": {
    title: "Calculadora de Inflación de Bitcoin — Tasa de Emisión vs Fiat | BTCCO",
    description: "Compara la tasa de inflación monetaria predecible y decreciente de Bitcoin contra la pérdida de poder adquisitivo del dólar y monedas latinoamericanas.",
    keywords: ["calculadora inflacion bitcoin", "tasa de inflacion btc", "bitcoin reserva de valor inflacion", "emision monetaria bitcoin"],
  },
  "calculadora-millonario-bitcoin": {
    title: "Calculadora de Millonario en Bitcoin — ¿Cuánto BTC Necesitas? | BTCCO",
    description: "Calcula cuántas fracciones de Bitcoin necesitas acumular hoy para alcanzar $1,000,000 USD si BTC llega a $250k, $500k o $1M en el futuro.",
    keywords: ["calculadora millonario bitcoin", "cuanto bitcoin para ser millonario", "cuantos satoshis para un millon de dolares", "riqueza bitcoin"],
  },
  "calculadora-meta-satoshis": {
    title: "Calculadora de Meta en Satoshis — Stacking Sats Planificado | BTCCO",
    description: "Define tu objetivo de acumulación de satoshis (1 millón, 10 millones o 1 BTC) y calcula la inversión periódica requerida para conseguirlo.",
    keywords: ["calculadora meta satoshis", "stacking sats calculadora", "como llegar a 1 millon de satoshis", "plan acumular satoshis"],
  },
  "calculadora-precio-halving-bitcoin": {
    title: "Calculadora de Precios Post-Halving de Bitcoin — Modelos de Ciclos | BTCCO",
    description: "Analiza los multiplicadores de precio alcanzados 12 y 18 meses después de cada halving de Bitcoin para evaluar escenarios alcistas del ciclo actual.",
    keywords: ["calculadora precio halving bitcoin", "cuanto sube bitcoin tras el halving", "multiplicador precio ciclo btc", "prediccion post halving"],
  },
  "calculadora-apalancamiento-cripto": {
    title: "Calculadora de Apalancamiento Cripto — PnL y Margen en Futuros | BTCCO",
    description: "Calcula tus ganancias, pérdidas, ROE porcentual y margen requerido en posiciones de futuros cripto con apalancamiento desde 2x hasta 100x.",
    keywords: ["calculadora apalancamiento cripto", "calcular pnl futuros binance", "ganancia apalancada bitcoin", "riesgo apalancamiento trading"],
  },
  "calculadora-comisiones-cajeros-bitcoin": {
    title: "Calculadora de Comisiones de Cajeros Bitcoin (ATM) | BTCCO",
    description: "Calcula el costo oculto y sobreprecio (spread) al comprar o vender Bitcoin en cajeros automáticos (ATM). Compara frente a tarifas de exchanges.",
    keywords: ["calculadora comisiones cajeros bitcoin", "comisiones bitcoin atm", "cuanto cobra un cajero btc", "sobreprecio cajero bitcoin"],
  },
  "calculadora-percentil-riqueza-bitcoin": {
    title: "Calculadora de Percentil de Riqueza Bitcoin — Distribución Global | BTCCO",
    description: "Descubre en qué percentil de tenencia mundial de Bitcoin te encuentras según la cantidad de BTC o satoshis que guardas en tu billetera.",
    keywords: ["calculadora percentil riqueza bitcoin", "cuanto bitcoin tiene la gente", "distribucion carteras bitcoin", "percentil tenedores btc"],
  },
  "calculadora-promediar-a-la-baja-cripto": {
    title: "Calculadora para Promediar a la Baja (Average Down) en Cripto | BTCCO",
    description: "Calcula tu nuevo precio medio de entrada cuando compras caídas de una criptomoneda en pérdidas. Optimiza tu costo base para salir en equilibrio antes.",
    keywords: ["calculadora promediar a la baja cripto", "average down crypto", "reducir precio medio de compra bitcoin", "calcular precio medio dca"],
  },
  "calculadora-mercado-bajista-bitcoin": {
    title: "Calculadora de Caída en Mercado Bajista Bitcoin — Comparador Histórico | BTCCO",
    description: "Compara el retroceso actual de Bitcoin con los mercados bajistas de 2011, 2014, 2018 y 2022 (-85%). Evalúa zonas históricas de suelo de ciclo.",
    keywords: ["calculadora mercado bajista bitcoin", "caida drawdown bitcoin", "suelo de mercado cripto historico", "cuanto cae bitcoin en bear market"],
  },
  "calculadora-comisiones-exchanges-cripto": {
    title: "Calculadora de Comisiones de Exchanges Cripto — Maker y Taker | BTCCO",
    description: "Compara las comisiones reales de compra y venta entre Binance, Kraken, Coinbase y Bybit según tu volumen mensual de trading. Ahorra en tarifas.",
    keywords: ["calculadora comisiones exchanges cripto", "comisiones binance vs coinbase", "tarifas maker taker exchanges", "exchange con comisiones mas bajas"],
  },
  "modelo-stock-to-flow-bitcoin": {
    title: "Modelo Stock-to-Flow de Bitcoin (S2F) — Escasez y Precio | BTCCO",
    description: "Calcula y visualiza la proyección de precio de Bitcoin basada en la relación Stock-to-Flow y la reducción de emisión tras cada halving.",
    keywords: ["modelo stock to flow bitcoin", "plan b s2f espanol", "escasez bitcoin valoracion", "prediccion precio stock to flow"],
  },
  "calculadora-jubilacion-bitcoin": {
    title: "Calculadora de Jubilación con Bitcoin — Retiro Financiero (FIRE) | BTCCO",
    description: "Calcula cuánto Bitcoin necesitas acumular para retirarte financieramente viviendo de tus monedas según tu presupuesto anual y la regla del 4%.",
    keywords: ["calculadora jubilacion bitcoin", "retirarse con bitcoin fire", "vivir de las criptomonedas jubilacion", "tasa de retiro segura bitcoin"],
  },
  "calculadora-objetivo-ganancia-cripto": {
    title: "Calculadora de Objetivo de Ganancia Cripto — Puntos de Salida (TP) | BTCCO",
    description: "Calcula tus órdenes escalonadas de toma de ganancias (Take Profit) y planifica salidas parciales para asegurar beneficios sin vender antes de tiempo.",
    keywords: ["calculadora objetivo ganancia cripto", "donde tomar ganancias bitcoin", "take profit escalonado crypto", "plan de salida trading"],
  },
};