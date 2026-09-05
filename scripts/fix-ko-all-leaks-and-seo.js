const fs = require('fs');
const path = require('path');

const KO_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'ko', 'dogu');
const dirs = fs.readdirSync(KO_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Korean tools...`);

const koreanDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ 본 계산기는 정보 제공 및 교육 목적으로만 제공되며, 금융 또는 투자 자문이 아닙니다. 암호화폐 거래는 높은 원금 손실 위험을 수반합니다.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(KO_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(KO_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Korean disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('정보 제공 및 교육 목적으로만') && !pageContent.includes('투자 자문이 아닙니다')) {
      pageContent = pageContent.replace(
        /<RelatedToolsKo currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsKo currentSlug={SLUG} />\n${koreanDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="비트코인 주소 입력..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="매수 당시 BTC 가격 입력"')
      .replace(/Live BTC Price/g, '실시간 BTC 시세')
      .replace(/Live BTC:/g, '실시간 BTC 시세:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("유효한 투자 금액을 입력하세요.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("실시간 가격을 불러올 수 없습니다 — 결과는 추정치일 수 있습니다.")')
      .replace(/>Refresh</g, '>새로고침<')
      .replace(/>🔄 Refresh</g, '>🔄 새로고침<')
      .replace(/Margin \/ Collateral \(USD\)/g, '증거금 / 담보 (USD)')
      .replace(/label: "Implied Leverage"/g, 'label: "실효 레버리지"')
      .replace(/>Results</g, '>계산 결과<')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys/g, '암호화폐 물타기 평단가 계산기 — 정확한 원가 및 손익분기점')
      .replace(/Liquidation Price \(\{direction\}\)/g, "청산 가격 ({direction === 'long' ? '롱 (매수)' : '숏 (매도)'})")
      .replace(/Pérdida Máxima \(Margen Aislado\)/g, '최대 손실액 (격리 마진)')
      .replace(/Pérdida máxima:/g, '최대 손실액:')
      .replace(/Pérdida Máxima/g, '최대 손실액')
      .replace(/Ganancia Potencial/g, '잠재적 수익')
      .replace(/↓ bajo la entrada/g, '↓ 진입가 아래')
      .replace(/↑ sobre la entrada/g, '↑ 진입가 위')
      .replace(/\(\{risk\}% of account\)/g, '(계좌 자산의 {risk}%)')
      .replace(/>Publicidad</g, '>광고<')
      .replace(/>Publicidade</g, '>광고<')
      .replace(/>Publicité</g, '>광고<')
      .replace(/Publicidad\b/g, '광고');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Korean tools leaks and disclaimers.');
