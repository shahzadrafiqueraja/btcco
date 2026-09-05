const fs = require('fs');
const path = require('path');

const VI_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'vi', 'cong-cu');
const dirs = fs.readdirSync(VI_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing leaks and adding disclaimers across all ${dirs.length} Vietnamese tools...`);

const vietnameseDisclaimer = `        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Chỉ dành cho mục đích thông tin và giáo dục. Không cấu thành lời khuyên tài chính hoặc đầu tư. Giao dịch tiền mã hóa tiềm ẩn rủi ro mất vốn đáng kể.
        </p>`;

dirs.forEach(slug => {
  const pagePath = path.join(VI_TOOLS_DIR, slug, 'page.tsx');
  const clientPath = path.join(VI_TOOLS_DIR, slug, 'client.tsx');

  // 1. Fix page.tsx to include Vietnamese disclaimer if missing
  if (fs.existsSync(pagePath)) {
    let pageContent = fs.readFileSync(pagePath, 'utf-8');
    if (!pageContent.includes('Chỉ dành cho mục đích thông tin') && !pageContent.includes('lời khuyên tài chính')) {
      pageContent = pageContent.replace(
        /<RelatedToolsVi currentSlug=\{SLUG\} \/>\s*<\/div>/,
        `<RelatedToolsVi currentSlug={SLUG} />\n${vietnameseDisclaimer}\n      </div>`
      );
      fs.writeFileSync(pagePath, pageContent, 'utf-8');
    }
  }

  // 2. Fix client.tsx leaks
  if (fs.existsSync(clientPath)) {
    let clientContent = fs.readFileSync(clientPath, 'utf-8');

    clientContent = clientContent
      .replace(/placeholder="Enter Bitcoin address\.\.\."/g, 'placeholder="Nhập địa chỉ ví Bitcoin..."')
      .replace(/placeholder="Enter BTC price at buy"/g, 'placeholder="Nhập giá mua BTC"')
      .replace(/Live BTC Price/g, 'Giá BTC trực tiếp')
      .replace(/Live BTC:/g, 'Giá BTC trực tiếp:')
      .replace(/setError\("Enter a valid investment amount\."\)/g, 'setError("Vui lòng nhập số tiền đầu tư hợp lệ.")')
      .replace(/setError\("Could not load real prices — results may be approximate\."\)/g, 'setError("Không thể tải giá thời gian thực — kết quả có thể mang tính ước tính.")')
      .replace(/>Refresh</g, '>Làm mới<')
      .replace(/>🔄 Refresh</g, '>🔄 Làm mới<')
      .replace(/Margin \/ Collateral \(USD\)/g, 'Ký quỹ / Tài sản đảm bảo (USD)')
      .replace(/label: "Implied Leverage"/g, 'label: "Đòn bẩy thực tế"')
      .replace(/>Results</g, '>Kết quả<')
      .replace(/Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys/g, 'Máy Tính Trung Bình Giá Crypto — Giá Vốn Chính Xác & Điểm Hòa Vốn')
      .replace(/Liquidation Price \(\{direction\}\)/g, "Giá thanh lý ({direction === 'long' ? 'Long (Mua)' : 'Short (Bán)'})")
      .replace(/Pérdida Máxima \(Margen Aislado\)/g, 'Lỗ tối đa (Ký quỹ cô lập)')
      .replace(/Pérdida máxima:/g, 'Mức lỗ tối đa:')
      .replace(/Pérdida Máxima/g, 'Mức lỗ tối đa')
      .replace(/Ganancia Potencial/g, 'Lợi nhuận tiềm năng')
      .replace(/Ganancia Diaria/g, 'Lợi nhuận hàng ngày')
      .replace(/Ganancia Mensual/g, 'Lợi nhuận hàng tháng')
      .replace(/↓ bajo la entrada/g, '↓ dưới giá vào')
      .replace(/↑ sobre la entrada/g, '↑ trên giá vào')
      .replace(/\(\{risk\}% of account\)/g, '({risk}% tài khoản)')
      .replace(/>Publicidad</g, '>Quảng cáo<')
      .replace(/>Publicidade</g, '>Quảng cáo<')
      .replace(/>Publicité</g, '>Quảng cáo<')
      .replace(/Publicidad\b/g, 'Quảng cáo');

    fs.writeFileSync(clientPath, clientContent, 'utf-8');
  }
});

console.log('Finished fixing Vietnamese tools leaks and disclaimers.');
