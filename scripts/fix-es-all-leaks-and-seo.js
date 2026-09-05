const fs = require('fs');
const path = require('path');

const ES_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'es', 'herramientas');
const dirs = fs.readdirSync(ES_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Spanish tools...`);

const spanishDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Solo con fines informativos y educativos. No constituye asesoramiento financiero ni recomendación de inversión. Operar con criptomonedas implica un riesgo significativo de pérdida de capital.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(ES_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(ES_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Spanish disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('Solo con fines informativos') && !pageContent.includes('asesoramiento financiero')) {
      // Add right after RelatedToolsEs
      pageContent = pageContent.replace(
        /<RelatedToolsEs currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsEs currentSlug={SLUG} />\n${spanishDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    // Individual targeted replacements
    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="Introduce la dirección de Bitcoin..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="Introduce el precio de compra de BTC"')
      .replace(/Today&apos;s BTC price:/g, 'Precio actual de BTC:')
      .replace(/Today's BTC price:/g, 'Precio actual de BTC:')
      .replace(/>BTC Price</g, '>Precio de BTC<')
      .replace(/>Use this price</g, '>Usar este precio<')
      .replace(/>Investment Details</g, '>Detalles de la Inversión<')
      .replace(/>Results</g, '>Resultados<')
      .replace(/>Price</g, '>Precio<')
      .replace(/Calcular your true cost basis across multiple crypto purchases\. Find your break-even price and see your real P&L\. Koinly charges \$199\/year for this — it&apos;s free here\./g, 'Calcula tu costo base real en múltiples compras de criptomonedas. Encuentra tu precio de equilibrio y conoce tu ganancia o pérdida real. Gratis y sin registro.')
      .replace(/BTC Price \(\$\)/g, 'Precio de BTC ($)')
      .replace(/Current BTC Price \(\$\)/g, 'Precio actual de BTC ($)')
      .replace(/Target average cost \(USD\)/g, 'Costo promedio objetivo (USD)')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys/g, 'Calculadora para Promediar a la Baja en Cripto — Base de Costo Exacta y Punto de Equilibrio')
      .replace(/Compare Bitcoin's purchasing power against US Dollar inflation \(CPI\)\. See exactly how much buying power the dollar has lost vs how BTC has performed\./g, 'Compara el poder adquisitivo de Bitcoin frente a la inflación del dólar estadounidense (IPC). Descubre cuánto poder de compra ha perdido el dinero fiat frente al rendimiento de BTC.')
      .replace(/Amount \(USD\)/g, 'Cantidad (USD)')
      .replace(/Lost \{inflationPct\.toFixed\(1\)\}% purchasing power/g, 'Perdió {inflationPct.toFixed(1)}% de poder adquisitivo')
      .replace(/In real terms: BTC returned \$\{btcValueNow\.toLocaleString\("en-US", \{ maximumFractionDigits: 0 \}\)\} vs USD&apos;s \$\{usdPurchasingPowerNow\.toFixed\(0\)\} purchasing power/g, 'En términos reales: BTC rindió ${btcValueNow.toLocaleString("es-ES", { maximumFractionDigits: 0 })} vs los ${usdPurchasingPowerNow.toFixed(0)} de poder adquisitivo del USD')
      .replace(/Live BTC Price/g, 'Precio de BTC en Vivo')
      .replace(/Live BTC:/g, 'BTC en Vivo:')
      .replace(/BTC still needed \(at today&apos;s price\)/g, 'BTC aún necesario (al precio de hoy)')
      .replace(/BTC still needed \(at today's price\)/g, 'BTC aún necesario (al precio de hoy)')
      .replace(/Bitcoin Millionaire Calculator — How Much BTC Do You Need at Different Price Targets\?/g, 'Calculadora de Millonario de Bitcoin — ¿Cuánto BTC necesitas según distintos objetivos?')
      .replace(/>Refresh</g, '>Actualizar<')
      .replace(/>🔄 Refresh</g, '>🔄 Actualizar<')
      .replace(/Target BTC Price \(USD\)/g, 'Precio Objetivo de BTC (USD)')
      .replace(/>Total BTC</g, '>BTC Total<')
      .replace(/Assumed BTC Price at Retirement/g, 'Precio estimado de BTC en la jubilación')
      .replace(/label: "Total Spend"/g, 'label: "Gasto Total"')
      .replace(/>Total Spend</g, '>Gasto Total<')
      .replace(/label: "Total USD spend"/g, 'label: "Gasto total en USD"')
      .replace(/label: "Total Rewards"/g, 'label: "Recompensas Totales"')
      .replace(/>Total Earned</g, '>Total Ganado<')
      .replace(/label: "Implied Leverage"/g, 'label: "Apalancamiento Implícito"')
      .replace(/Amount Invested/g, 'Monto Invertido')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("Introduce un monto de inversión válido.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("No se pudieron cargar precios reales — los resultados pueden ser aproximados.")')
      .replace(/Margin \/ Collateral \(USD\)/g, 'Margen / Garantía (USD)')
      .replace(/Initial Investment \(USD\)/g, 'Inversión Inicial (USD)')
      .replace(/Add Coin:/g, 'Añadir Criptomoneda:')
      .replace(/Purchase Amount \(USD\)/g, 'Monto de Compra (USD)')
      .replace(/BTC Price \(USD\)/g, 'Precio de BTC (USD)')
      .replace(/>Coin</g, '>Criptomoneda<')
      .replace(/Leverage: <span/g, 'Apalancamiento: <span')
      .replace(/Current BTC Price \(USD\)/g, 'Precio Actual de BTC (USD)')
      .replace(/BTC price needed for your goal/g, 'Precio de BTC necesario para tu objetivo')
      .replace(/BTC Price Needed/g, 'Precio de BTC Necesario')
      .replace(/BTC Amount/g, 'Cantidad de BTC')
      .replace(/Hashrate \(TH\/s\)/g, 'Tasa de Hash (TH/s)')
      .replace(/Enter any denomination &mdash; all others update instantly/g, 'Introduce cualquier denominación &mdash; las demás se actualizan al instante')
      .replace(/Live countdown to the next Bitcoin halving event — block 1,050,000 \(~April 2028\)\./g, 'Cuenta regresiva en vivo para el próximo halving de Bitcoin — bloque 1.050.000 (~Abril 2028).')
      .replace(/label: "Total Fee"/g, 'label: "Comisión Total"')
      .replace(/See where Bitcoin's current price sits on the Rainbow Chart price cycle model\. Updated with live prices\./g, 'Descubre en qué nivel del Gráfico Arcoíris se encuentra el precio actual de Bitcoin. Actualizado con precios en vivo.')
      .replace(/Price Spectrum Position/g, 'Posición en el Espectro de Precios')
      .replace(/label: "S2F Model Price"/g, 'label: "Precio del Modelo S2F"')
      .replace(/Your Portfolio at S2F Price/g, 'Tu Portafolio al Precio S2F')
      .replace(/S2F Model vs Actual Bitcoin Price — Historical Accuracy/g, 'Modelo S2F vs Precio Real de Bitcoin — Precisión Histórica')
      .replace(/Model Price/g, 'Precio del Modelo')
      .replace(/>Trade Details</g, '>Detalles de la Operación<')
      .replace(/>Break-even Price:/g, '>Precio de Equilibrio:<')
      .replace(/Break-Even Sell Price:/g, 'Precio de Venta de Equilibrio:')
      .replace(/>Break-even</g, '>Punto de Equilibrio<')
      .replace(/>Link copied!</g, '>¡Enlace copiado!<')
      .replace(/>🔗 Share these results</g, '>🔗 Compartir estos resultados<');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Spanish tools leaks and disclaimers.');
