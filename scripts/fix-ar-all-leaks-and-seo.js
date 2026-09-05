const fs = require('fs');
const path = require('path');

const AR_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'ar', 'adawat');
const dirs = fs.readdirSync(AR_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Arabic tools...`);

const arabicDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ مخصص لأغراض المعلومات والتعليم فقط. لا يشكل نصيحة مالية أو استثمارية. ينطوي تداول العملات الرقمية المشفرة على مخاطر عالية لفقدان رأس المال.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(AR_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(AR_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Arabic disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('مخصص لأغراض المعلومات') && !pageContent.includes('نصيحة مالية')) {
      pageContent = pageContent.replace(
        /<RelatedToolsAr currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsAr currentSlug={SLUG} />\n${arabicDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="أدخل عنوان محفظة بيتكوين..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="أدخل سعر شراء البيتكوين"')
      .replace(/Live BTC Price/g, 'سعر البيتكوين المباشر')
      .replace(/Live BTC:/g, 'سعر البيتكوين المباشر:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("يرجى إدخال مبلغ استثمار صحيح.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("تعذر تحميل الأسعار الحية — قد تكون النتائج تقريبية.")')
      .replace(/>Refresh</g, '>تحديث<')
      .replace(/>🔄 Refresh</g, '>🔄 تحديث<')
      .replace(/Margin \/ Collateral \(USD\)/g, 'الهامش / الضمان (دولار)')
      .replace(/label: "Implied Leverage"/g, 'label: "الرافعة المالية الفعلية"')
      .replace(/>Results</g, '>النتائج<')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys/g, 'حاسبة متوسط التكلفة وتعديل السعر للعملات الرقمية — نقطة التعادل بدقة')
      .replace(/Liquidation Price \(\{direction\}\)/g, "سعر التصفية ({direction === 'long' ? 'شراء / Long' : 'بيع / Short'})")
      .replace(/>Pérdida</g, '>خسارة<')
      .replace(/Pérdida Máxima \(Margen Aislado\)/g, 'أقصى خسارة (الهامش المعزول)')
      .replace(/Pérdida máxima:/g, 'أقصى خسارة:')
      .replace(/Pérdida Máxima/g, 'أقصى خسارة')
      .replace(/Ganancia Potencial/g, 'الربح المحتمل')
      .replace(/Ganancia يومي/g, 'عائد يومي')
      .replace(/Ganancia شهري/g, 'عائد شهري')
      .replace(/↓ bajo la entrada/g, '↓ أسفل سعر الدخول')
      .replace(/↑ sobre la entrada/g, '↑ أعلى سعر الدخول')
      .replace(/\(\{risk\}% of account\)/g, '({risk}% من رصيد الحساب)')
      .replace(/>Publicidad</g, '>إعلان<')
      .replace(/>Publicidade</g, '>إعلان<')
      .replace(/>Publicité</g, '>إعلان<')
      .replace(/Publicidad\b/g, 'إعلان');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Arabic tools leaks and disclaimers.');
