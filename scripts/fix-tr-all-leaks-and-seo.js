const fs = require('fs');
const path = require('path');

const TR_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'tr', 'araclar');
const dirs = fs.readdirSync(TR_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Turkish tools...`);

const turkishDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Yalnızca bilgilendirme ve eğitim amaçlıdır. Finansal veya yatırım tavsiyesi niteliği taşımaz. Kripto para ticareti yüksek sermaye kaybı riski içerir.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(TR_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(TR_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Turkish disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('Yalnızca bilgilendirme') && !pageContent.includes('Finansal veya yatırım tavsiyesi')) {
      pageContent = pageContent.replace(
        /<RelatedToolsTr currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsTr currentSlug={SLUG} />\n${turkishDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="Bitcoin adresini girin..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="Alış anındaki BTC fiyatını girin"')
      .replace(/Compare Bitcoin's purchasing power against US Dollar inflation \(CPI\)\. See exactly how much buying power the dollar has lost vs how BTC has performed\./g, "Bitcoin'in satın alma gücünü ABD Doları enflasyonu (TÜFE/CPI) ile karşılaştırın. Doların ne kadar satın alma gücü kaybettiğini ve BTC'nin performansını görün.")
      .replace(/Live BTC Price/g, 'Canlı BTC Fiyatı')
      .replace(/Live BTC:/g, 'Canlı BTC Fiyatı:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("Geçerli bir yatırım tutarı girin.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("Canlı fiyatlar yüklenemedi — sonuçlar yaklaşık olabilir.")')
      .replace(/>Refresh</g, '>Yenile<')
      .replace(/>🔄 Refresh</g, '>🔄 Yenile<')
      .replace(/Margin \/ Collateral \(USD\)/g, 'Teminat / Marjin (USD)')
      .replace(/label: "Implied Leverage"/g, 'label: "Efektif Kaldıraç"')
      .replace(/>Results</g, '>Sonuçlar<')
      .replace(/Hesapla your true cost basis across multiple crypto purchases\. Find your break-even price and see your real P&L\. Koinly charges \$199\/year for this — it&apos;s free here\./g, 'Birden fazla kripto alımındaki gerçek maliyet tabanınızı hesaplayın. Başa baş fiyatınızı bulun ve net kâr/zararınızı görün. %100 ücretsiz ve kayıtsız.')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys/g, 'Kripto Maliyet Düşürme Hesaplama — Kademeli Alım Sonrası Gerçek Maliyet ve Başa Baş Fiyatı')
      .replace(/Liquidation Price \(\{direction\}\)/g, "Tasfiye (Likidasyon) Fiyatı ({direction === 'long' ? 'Long (Alış)' : 'Short (Satış)'})")
      .replace(/\+25% de ganancia/g, '+%25 kâr')
      .replace(/\+50% de ganancia/g, '+%50 kâr')
      .replace(/GANANCIA NETA TOTAL/g, 'TOPLAM NET KÂR')
      .replace(/PÉRDIDA NETA TOTAL/g, 'TOPLAM NET ZARAR')
      .replace(/\{isProfitable \? `✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia` : `📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`\}/g, "{isProfitable ? `✅ +%${fmt(Math.abs(breakEvenDist), 1)} kârdasınız` : `📉 Başa baş için %${fmt(Math.abs(breakEvenDist), 1)} daha gerekli`}")
      .replace(/↓ bajo la entrada/g, '↓ girişin altında')
      .replace(/↑ sobre la entrada/g, '↑ girişin üstünde')
      .replace(/\+\{fmtUsd\(profit\)\} de ganancia/g, '+{fmtUsd(profit)} kâr')
      .replace(/>Publicidad</g, '>Reklam<')
      .replace(/>Publicidade</g, '>Reklam<')
      .replace(/>Publicité</g, '>Reklam<')
      .replace(/>Reklama</g, '>Reklam<')
      .replace(/Publicidad\b/g, 'Reklam');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Turkish tools leaks and disclaimers.');
