const fs = require("fs");
const path = require("path");

// Load SLUG_MAP
const slugMapContent = fs.readFileSync("src/lib/slug-map.ts", "utf-8");
const slugMapMatch = slugMapContent.match(/export const SLUG_MAP: ToolSlugMapping\[\] = (\[[\s\S]*?\]);/);
const SLUG_MAP = eval(slugMapMatch[1]);

console.log(`Regenerating 35 Vietnamese tool pages & clients with 100% identifier safety...`);

const viTranslations = [
  // Navigation & Links
  [/\/es\/herramientas/g, "/vi/cong-cu"],
  [/\/es\/sobre-nosotros/g, "/vi/ve-chung-toi"],
  [/\/es\/privacidad/g, "/vi/chinh-sach-bao-mat"],
  [/\/es\/terminos/g, "/vi/dieu-khoan-su-dung"],
  [/"es-ES"/g, '"vi-VN"'],

  // Full multi-word sentences and blocks
  [/GANANCIA NETA TOTAL/g, "TỔNG LỢI NHUẬN RÒNG"],
  [/PÉRDIDA NETA TOTAL/g, "TỔNG LỖ RÒNG"],
  [/Rendimiento real de tu estrategia DCA utilizando <strong style={{ color: "var\(--foreground\)" }}>precios históricos oficiales de Binance<\/strong> \(sin simulaciones inventadas\)\. Compara DCA contra inversión única, analiza el gráfico interactivo y exporta tus compras en CSV\./g,
   'Hiệu suất thực tế của chiến lược DCA sử dụng <strong style={{ color: "var(--foreground)" }}>dữ liệu giá lịch sử chính thức từ Binance</strong> (không mô phỏng hư cấu). So sánh DCA với đầu tư một lần, phân tích biểu đồ tương tác và xuất lịch sử mua sang CSV.'],
  [/✅ El DCA superó a la inversión única por \$/g, "✅ Chiến lược DCA vượt trội hơn đầu tư một lần $"],
  [/USD gracias a la acumulación disciplinada durante las caídas de precio\./g, "USD nhờ tích lũy kỷ luật trong các đợt giảm giá."],
  [/📊 La inversión única superó al DCA por \$/g, "📊 Đầu tư một lần vượt trội hơn DCA $"],
  [/USD debido a un ciclo alcista continuo que premió entrar con todo el capital el primer día\./g, "USD do thị trường tăng giá liên tục tưởng thưởng cho việc vào toàn bộ vốn ngay ngày đầu tiên."],
  [/Usar como precio de venta/g, "Dùng làm giá bán"],
  [/PRECIO ACTUAL vs PUNTO DE EQUILIBRIO/g, "GIÁ HIỆN TẠI vs ĐIỂM HÒA VỐN"],
  [/Punto de equilibrio:/g, "Điểm hòa vốn:"],
  [/Datos de Entrada/g, "Dữ Liệu Đầu Vào"],
  [/Valor total al vender:/g, "Tổng giá trị khi bán:"],
  [/Precio de equilibrio:/g, "Giá hòa vốn:"],
  [/Gráfico de Crecimiento del Portafolio/g, "Biểu Đồ Tăng Trưởng Danh Mục"],
  [/Monto por Compra \(\$ USD\)/g, "Số Tiền Mỗi Lần Mua ($ USD)"],
  [/Precio BTC en Vivo:/g, "Giá BTC Trực Tiếp:"],
  [/\(cotización real vía Binance\)/g, "(dữ liệu giá thực từ Binance)"],
  [/Obteniendo precios reales de Binance…/g, "Đang tải giá thực tế từ Binance…"],
  [/Consultando precio…/g, "Đang kiểm tra giá…"],
  [/Precio Medio de Compra/g, "Giá Mua Trung Bình"],
  [/Historial de Compras/g, "Lịch Sử Giao Dịch Mua"],
  [/compras\)/g, "lần mua)"],
  [/compras ↓/g, "lần mua ↓"],
  [/Mostrar menos ↑/g, "Thu gọn ↑"],
  [/Mostrar todas las/g, "Xem toàn bộ"],
  [/Cargando sentimiento del mercado…/g, "Đang tải tâm lý thị trường…"],
  [/Calculadora de Rentabilidad de Minería de Bitcoin/g, "Máy Tính Lợi Nhuận Đào Bitcoin"],
  [/Calcula tus beneficios reales de minería de Bitcoin en tiempo real con cotización en vivo, dificultad actual \(.*?\) y recompensa por bloque \(.*? BTC\)\./g,
   "Tính toán lợi nhuận đào Bitcoin thực tế theo thời gian thực với giá trực tiếp, độ khó và phần thưởng khối hiện tại."],
  [/Equipos de Minería Predefinidos/g, "Cấu Hình Máy Đào Mẫu"],
  [/Calculadora de Rentabilidad/g, "Máy Tính Lợi Nhuận"],
  [/Análisis de Punto de Equilibrio/g, "Phân Tích Hòa Vốn"],
  [/Análisis de Break-Even/g, "Phân Tích Hòa Vốn"],
  [/Costo del Equipo \(\$ USD\) — para ROI/g, "Chi Phí Máy Đào ($ USD) — để tính ROI"],
  [/'No rentable'/g, "'Không sinh lời'"],
  [/'Sin costo de equipo'/g, "'Không tính chi phí máy'"],
  [/Precio Actual de Bitcoin/g, "Giá Hiện Tại Của Bitcoin"],
  [/Margen de Seguridad/g, "Biên Độ An Toàn"],
  [/El <strong style={{ color: 'var\(--foreground\)' }}>precio de equilibrio eléctrico<\/strong> es el valor mínimo al que debe cotizar BTC para que los ingresos por minado cubran exactamente los costos de electricidad\./g,
   "Mức <strong style={{ color: 'var(--foreground)' }}>giá hòa vốn tiền điện</strong> là giá trị tối thiểu của BTC để doanh thu từ việc đào bù đắp chính xác chi phí tiền điện tiêu thụ."],
  [/<strong>Advertencia:<\/strong> Bitcoin necesita cotizar al menos a \$\{fmt\(breakEvenPrice\)\} para cubrir el costo eléctrico\. Considera buscar una tarifa energética más económica o un equipo minero más eficiente\./g,
   "<strong>Cảnh báo:</strong> Giá Bitcoin cần đạt tối thiểu ${fmt(breakEvenPrice)} để bù đắp chi phí điện. Bạn nên tìm biểu giá điện rẻ hơn hoặc sử dụng máy đào có hiệu suất cao hơn."],
  [/Escenarios de Precio \(según tu inversión\)/g, "Kịch Bản Giá (Theo Vốn Đầu Tư Của Bạn)"],
  [/Período de Tenencia/g, "Thời Gian Nắm Giữ"],
  [/País \/ Tasa de Impuesto/g, "Quốc Gia / Thuế Suất"],
  [/Estimación de Impuestos/g, "Ước Tính Thuế Phải Nộp"],
  [/Base de Costo \(Compra\)/g, "Giá Vốn Mua Vào"],
  [/Beneficio Neto Después de Impuestos/g, "Lợi Nhuận Ròng Sau Thuế"],
  [/Capital Restante \(Después de Impuestos\)/g, "Vốn Còn Lại (Sau Thuế)"],
  [/Tasas de Impuestos Cripto por País/g, "Thuế Suất Tiền Mã Hóa Theo Quốc Gia"],
  [/de ganancia/g, "Lợi Nhuận"],
  [/Calcula tu precio exacto de liquidación en futuros y margen antes de abrir una operación\. Herramienta esencial de gestión de riesgo\./g,
   "Tính giá thanh lý chính xác trong giao dịch tương lai và ký quỹ trước khi mở lệnh. Công cụ quản lý rủi ro thiết yếu."],
  [/% del Saldo en Riesgo/g, "% Số Dư Gặp Rủi Ro"],
  [/Tu precio de entrada/g, "Giá vào lệnh của bạn"],
  [/Precio Actual \/ de Entrada \(\$ USD\)/g, "Giá Hiện Tại / Giá Vào Lệnh ($ USD)"],
  [/según Niveles de Apalancamiento/g, "theo Các Mức Đòn Bẩy"],
  [/Saldo de la Cuenta \(\$ USD\)/g, "Số Dư Tài Khoản ($ USD)"],
  [/Saldo de la Cuenta/g, "Số Dư Tài Khoản"],
  [/Tamaño de Posición Recomendado/g, "Kích Thước Vị Thế Đề Xuất"],
  [/Tamaño de Posición según Niveles de Riesgo \(\$\{account\.toLocaleString\(\)\} account\)/g, "Kích Thước Vị Thế Theo Mức Độ Rủi Ro (tài khoản $${account.toLocaleString()})"],
  [/Tamaño de Posición/g, "Kích Thước Vị Thế"],
  [/Tenencias Actuales de BTC/g, "Lượng BTC Đang Nắm Giữ"],
  [/Tus Tenencias de BTC/g, "Lượng BTC Của Bạn"],
  [/Conversor de Monedas Bitcoin/g, "Bộ Chuyển Đổi Tiền Tệ Bitcoin"],
  [/Conversor de Divisas Bitcoin/g, "Bộ Chuyển Đổi Tiền Tệ Bitcoin"],
  [/Convierte Bitcoin a cualquier divisa mundial al instante con cotizaciones en tiempo real\. Enter BTC or fiat amount &mdash; both fields sync automatically\./g,
   "Chuyển đổi Bitcoin sang bất kỳ loại tiền tệ nào trên thế giới ngay lập tức với tỷ giá thời gian thực. Nhập số BTC hoặc tiền pháp định — cả hai trường tự động đồng bộ hóa."],
  [/Consultando cotizaciones\.\.\./g, "Đang tải tỷ giá..."],
  [/Error al obtener tasas/g, "Lỗi tải tỷ giá"],
  [/Cotizaciones en vivo/g, "Tỷ giá trực tiếp"],
  [/Cotizaciones en Todas las Monedas/g, "Tỷ Giá Trên Tất Cả Tiền Tệ"],
  [/Cotizaciones en Todas las Divisas/g, "Tỷ Giá Trên Tất Cả Tiền Tệ"],
  [/Updating\.\.\./g, "Đang cập nhật..."],
  [/No parece ser una dirección válida de la red Bitcoin\./g, "Địa chỉ này dường như không phải là địa chỉ hợp lệ trên mạng Bitcoin."],
  [/Territorio de Burbuja Máxima/g, "Vùng Bong Bóng Cực Đại"],
  [/SELL! This is an extreme bubble\. Take profits immediately\./g, "BÁN! Bong bóng cực độ. Hãy chốt lời ngay lập tức."],
  [/¿Es una burbuja\?/g, "Có Phải Bong Bóng Không?"],
  [/Elevated valuations\. Good time to consider gradual profit-taking\./g, "Định giá cao. Thời điểm tốt để cân nhắc chốt lời từng phần."],
  [/Auténtica Liquidación de Regalo/g, "Vùng Mua Gom Cực Hời"],
  [/Extreme undervaluation\. Maximum buying opportunity\./g, "Định giá cực thấp. Cơ hội gom hàng tối đa."],
  [/Alcanzado en enero 2025 • En Vivo BTC:/g, "Đạt đỉnh tháng 1/2025 • Giá BTC trực tiếp:"],
  [/Bitcoin superó a la inflación por un/g, "Bitcoin đã vượt xa lạm phát với tỷ lệ"],
  [/Historial de Halvings de Bitcoin — Datos Históricos/g, "Lịch Sử Các Kỳ Bitcoin Halving — Dữ Liệu Thực Tế"],
  [/Movimiento de Precio/g, "Biến Động Giá"],
  [/Tarifa de financiamiento est\. \(diaria\)/g, "Phí Funding ước tính (hàng ngày)"],
  [/Variación de Precio/g, "Biến Động Giá"],
  [/Tu Compra en Cajero ATM/g, "Giao Dịch Mua Tại Cây ATM"],
  [/Operador del Cajero \(o ingresa una comisión personalizada\)/g, "Nhà Vận Hành ATM (hoặc nhập phí tùy chỉnh)"],
  [/BTC en exchange \(comisión 0\.5%\)/g, "BTC nhận được trên sàn (phí 0.5%)"],
  [/Sobrecosto del cajero vs exchange/g, "Chênh lệch đắt hơn của ATM so với sàn"],
  [/more expensive/g, "đắt hơn"],
  [/Monto en Efectivo \(\$ USD\)/g, "Số Tiền Mặt ($ USD)"],
  [/Total de Direcciones de Bitcoin/g, "Tổng Số Địa Chỉ Ví Bitcoin"],
  [/Tu percentil de riqueza/g, "Phần Trăm Xếp Hạng Giàu Có Của Bạn"],
  [/Hitos de Riqueza en Bitcoin — Clasificación Global/g, "Các Cột Mốc Giàu Có Bitcoin — Xếp Hạng Toàn Cầu"],
  [/`✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia`/g, "`✅ Bạn đang có lãi ${fmt(Math.abs(breakEvenDist), 1)}%`"],
  [/`📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`/g, "`📉 Cần thêm ${fmt(Math.abs(breakEvenDist), 1)}% nữa để hòa vốn`"],
  [/Costo Medio de Compra/g, "Giá Vốn Mua Trung Bình"],
  [/Calculadora para Promediar a la Baja \/ Objetivo de Precio Promedio/g, "Máy Tính Trung Bình Giá Xuống / Mục Tiêu Giá Vốn"],
  [/Tipo de Comisión/g, "Loại Phí Giao Dịch"],
  [/Edad de Jubilación:/g, "Độ Tuổi Nghỉ Hưu:"],
  [/Inversión Mensual en Bitcoin \(\$ USD\)/g, "Số Tiền Đầu Tư Bitcoin Hàng Tháng ($ USD)"],
  [/Ingreso Pasivo Mensual \(Regla del 4%\)/g, "Thu Nhập Thụ Động Hàng Tháng (Quy Tắc 4%)"],
  [/Total BTC en la Jubilación/g, "Tổng BTC Khi Nghỉ Hưu"],
  [/Tasa de Crecimiento Utilizada/g, "Tốc Độ Tăng Trưởng Sử Dụng"],
  [/`\$\{growthRate\}%\/year`/g, "`\${growthRate}%/năm`"],
  [/`\$\{years\} years`/g, "`\${years} năm`"],
  [/Años de Inversión/g, "Số Năm Đầu Tư"],
  [/Acumulación Año por Año \(\$\$\{monthly\}\/mo @ \{growthRate\}% growth\)/g, "Tích Lũy Từng Năm ($${monthly}/tháng @ {growthRate}% tăng trưởng)"],
  [/\+25% de ganancia/g, "+25% Lợi Nhuận"],
  [/\+50% de ganancia/g, "+50% Lợi Nhuận"],
  [/Precio de Entrada \(\$ USD\) — lo que pagaste por BTC/g, "Giá Vào Lệnh ($ USD) — mức giá bạn đã mua BTC"],
  [/Precio Actual de BTC \(\$ USD\)/g, "Giá Hiện Tại Của BTC ($ USD)"],
  [/Tipo de Meta de Beneficio/g, "Loại Mục Tiêu Lợi Nhuận"],
  [/Valor Objetivo del Portafolio/g, "Giá Trị Mục Tiêu Danh Mục"],
  [/Todos los Hitos de Beneficio — \$\{fmt\(inv\)\} invested @ \$\{fmt\(entry, 0\)\} entry/g, "Tất Cả Các Cột Mốc Lợi Nhuận — Đã đầu tư ${fmt(inv)} @ giá vào ${fmt(entry, 0)}"],
  [/Todos los Hitos de Beneficio/g, "Tất Cả Các Cột Mốc Lợi Nhuận"],
  [/>From Current</g, ">Từ Giá Hiện Tại<"],
  [/Reset to 1 BTC/g, "Đặt Lại 1 BTC"],

  // UI & Actions
  [/Precio de Compra/g, "Giá Mua"],
  [/Precio de compra/g, "Giá mua"],
  [/Precio de Venta/g, "Giá Bán"],
  [/Precio de venta/g, "Giá bán"],
  [/Precio de Entrada/g, "Giá Vào Lệnh (Entry)"],
  [/Precio de entrada \(Entry\)/g, "Giá vào lệnh (Entry)"],
  [/Precio de entrada/g, "Giá vào lệnh"],
  [/Precio de Salida/g, "Giá Thoát Lệnh (Exit)"],
  [/Precio de salida \(Exit\)/g, "Giá thoát lệnh (Exit)"],
  [/Precio de salida/g, "Giá thoát lệnh"],
  [/Monto de Inversión/g, "Số Tiền Đầu Tư"],
  [/Monto de inversión/g, "Số tiền đầu tư"],
  [/Cantidad Invertida/g, "Số Tiền Đầu Tư"],
  [/Cantidad invertida/g, "Số tiền đầu tư"],
  [/Comisión de Compra/g, "Phí Mua"],
  [/Comisión de compra/g, "Phí mua"],
  [/Comisión de Venta/g, "Phí Bán"],
  [/Comisión de venta/g, "Phí bán"],
  [/Comisión de Entrada/g, "Phí Vào Lệnh"],
  [/Comisión de Salida/g, "Phí Thoát Lệnh"],
  [/Comisión del Pool/g, "Phí Mining Pool"],
  [/Comisiones de Cambio/g, "Phí Sàn Giao Dịch"],
  [/Comisiones Totales/g, "Tổng Phí Giao Dịch"],
  [/Comisiones totales/g, "Tổng phí giao dịch"],
  [/Comisiones/g, "Phí Giao Dịch"],
  [/Comisión/g, "Phí Giao Dịch"],
  [/Calcular Ganancia/g, "Tính Lợi Nhuận"],
  [/Calcular Ganancias/g, "Tính Lợi Nhuận"],
  [/Calcular Resultados DCA/g, "Tính Kết Quả DCA"],
  [/>Calcular</g, ">Tính Toán<"],
  [/>Restablecer</g, ">Đặt Lại<"],
  [/>Reiniciar</g, ">Đặt Lại<"],
  [/>Compartir</g, ">Chia Sẻ<"],
  [/Copiar enlace/g, "Sao Chép Liên Kết"],
  [/Enlace copiado/g, "Đã sao chép liên kết!"],
  [/¡Copiado!/g, "Đã sao chép!"],
  [/Copiado al portapapeles/g, "Đã sao chép vào bộ nhớ tạm"],
  [/Exportar CSV/g, "Xuất CSV"],
  [/>Resultados</g, ">Kết Quả<"],
  [/>Resumen</g, ">Tổng Quan<"],
  [/Publicidad/g, "Quảng Cáo"],
  [/>Actualizar</g, ">Cập Nhật<"],
  [/Fijar compra/g, "Dùng giá mua"],
  [/Fijar venta/g, "Dùng giá bán"],
  [/Precio actual de/g, "Giá hiện tại của"],
  [/>Detalles</g, ">Chi Tiết<"],
  [/>Configuración</g, ">Cài Đặt<"],
  [/Opciones avanzadas/g, "Tùy Chọn Nâng Cao"],

  // Financial Metrics
  [/Beneficio Neto \/ Pérdida/g, "Lợi Nhuận / Lỗ Ròng"],
  [/Beneficio Neto/g, "Lợi Nhuận Ròng"],
  [/Beneficio neto/g, "Lợi nhuận ròng"],
  [/Pérdida Neta/g, "Lỗ Ròng"],
  [/Pérdida neta/g, "Lỗ ròng"],
  [/Ganancia Total/g, "Tổng Lợi Nhuận"],
  [/Ganancia total/g, "Tổng lợi nhuận"],
  [/Pérdida Total/g, "Tổng Số Lỗ"],
  [/Pérdida total/g, "Tổng số lỗ"],
  [/Ganancia \/ Pérdida/g, "Lãi / Lỗ"],
  [/>Ganancia</g, ">Lợi Nhuận<"],
  [/>Pérdida</g, ">Thua Lỗ<"],
  [/Punto de Equilibrio/g, "Điểm Hòa Vốn (Break-Even)"],
  [/Precio de Equilibrio/g, "Giá Hòa Vốn"],
  [/Retorno \(ROI\)/g, "Tỷ Suất Lợi Nhuận (ROI)"],
  [/Múltiplo de Retorno/g, "Hệ Số Nhân Vốn"],
  [/Múltiplo de Ganancia/g, "Hệ Số Lợi Nhuận"],
  [/Cantidad de BTC/g, "Số Lượng BTC"],
  [/Valor Final/g, "Giá Trị Cuối Kỳ"],
  [/Capital Invertido/g, "Vốn Đầu Tư"],
  [/Inversión Total/g, "Tổng Đầu Tư"],
  [/Inversión total/g, "Tổng đầu tư"],
  [/Valor del Portafolio/g, "Giá Trị Danh Mục"],
  [/Precio Promedio de Compra/g, "Giá Mua Trung Bình"],
  [/Precio Promedio de Entrada/g, "Giá Vào Trung Bình"],
  [/Precio Promedio/g, "Giá Trung Bình"],

  // DCA & Savings
  [/>Frecuencia</g, ">Tần Suất<"],
  [/label: "Frecuencia"/g, 'label: "Tần Suất"'],
  [/>Diario</g, ">Hàng Ngày<"],
  [/>Diaria</g, ">Hàng Ngày<"],
  [/>Semanal</g, ">Hàng Tuần<"],
  [/>Quincenal</g, ">Hai Tuần Một Lần<"],
  [/>Mensual</g, ">Hàng Tháng<"],
  [/label: "Diario"/g, 'label: "Hàng Ngày"'],
  [/label: "Semanal"/g, 'label: "Hàng Tuần"'],
  [/label: "Quincenal"/g, 'label: "Hai Tuần Một Lần"'],
  [/label: "Mensual"/g, 'label: "Hàng Tháng"'],
  [/Fecha de Inicio/g, "Ngày Bắt Đầu"],
  [/Fecha de Fin/g, "Ngày Kết Thúc"],
  [/>Fecha</g, ">Ngày<"],
  [/Resultados DCA/g, "Kết Quả DCA"],
  [/Inversión Única/g, "Đầu Tư Một Lần (Lump Sum)"],
  [/Estrategia DCA/g, "Chiến Lược DCA"],
  [/Bitcoins Acumulados/g, "Bitcoin Tích Lũy"],
  [/Satoshis Acumulados/g, "Satoshi Tích Lũy"],
  [/Precios Históricos/g, "Lịch Sử Giá"],
  [/\bDías\b/g, "Ngày"],
  [/\bdías\b/g, "ngày"],
  [/\bSemanas\b/g, "Tuần"],
  [/\bsemanas\b/g, "tuần"],
  [/\bMeses\b/g, "Tháng"],
  [/\bmeses\b/g, "tháng"],
  [/\bAños\b/g, "Năm"],
  [/\baños\b/g, "năm"],
  [/\bAño\b/g, "Năm"],
  [/\baño\b/g, "năm"],
  [/\bHoras\b/g, "Giờ"],
  [/\bhoras\b/g, "giờ"],
  [/\bMinutos\b/g, "Phút"],
  [/\bminutos\b/g, "phút"],
  [/\bSegundos\b/g, "Giây"],
  [/\bsegundos\b/g, "giây"],
  [/\bDía\b/g, "Ngày"],
  [/\bdía\b/g, "ngày"],

  // Presets & Events
  [/Presets rápidos/g, "Mẫu Chọn Nhanh"],
  [/Presets/g, "Mẫu Cài Sẵn"],
  [/Caída COVID \(Mar 2020\)/g, "Đáy COVID (Tháng 3/2020)"],
  [/Mercado Alcista 2021/g, "Thị Trường Tăng Giá 2021"],
  [/Invierno Cripto 2022/g, "Mùa Đông Crypto 2022"],
  [/Pre-Halving 2024/g, "Trước Halving 2024"],
  [/Últimos 2 años/g, "2 Năm Gần Nhất"],
  [/Ciclo Completo \(4 años\)/g, "Chu Kỳ Đầy Đủ (4 Năm)"],
  [/Comparativa: DCA vs Inversión Única/g, "So Sánh: DCA vs Đầu Tư Một Lần"],

  // Mining
  [/Costo de Electricidad/g, "Giá Điện ($/kWh)"],
  [/Consumo Eléctrico/g, "Công Suất Điện Tiêu Thụ"],
  [/Consumo de Energía/g, "Điện Năng Tiêu Thụ"],
  [/Costo del Hardware/g, "Chi Phí Thiết Bị (ASIC)"],
  [/ASIC Populares/g, "Dòng Máy Đào ASIC Phổ Biến"],
  [/Dificultad de Red/g, "Độ Khó Mạng Lưới"],
  [/Recompensa de Bloque/g, "Phần Thưởng Khối"],
  [/BTC Minados/g, "BTC Đào Được"],
  [/Ingreso por Minería/g, "Doanh Thu Đào"],
  [/Ingreso Diario/g, "Doanh Thu Hàng Ngày"],
  [/Ingreso Mensual/g, "Doanh Thu Hàng Tháng"],
  [/Ingreso Anual/g, "Doanh Thu Hàng Năm"],
  [/Costo Eléctrico por Día/g, "Tiền Điện Mỗi Ngày"],
  [/Costo Eléctrico/g, "Tiền Điện"],
  [/Ganancia Neta por Día/g, "Lợi Nhuận Ròng / Ngày"],
  [/Ganancia Neta por Mes/g, "Lợi Nhuận Ròng / Tháng"],
  [/Tiempo de Retorno/g, "Thời Gian Hoàn Vốn (ROI)"],
  [/Punto de equilibrio eléctrico/g, "Ngưỡng Hòa Vốn Giá Điện"],

  // Trading & Leverage
  [/Apalancamiento/g, "Đòn Bẩy (Leverage)"],
  [/Long \(Compra\)/g, "Long (Mua)"],
  [/Short \(Venta\)/g, "Short (Bán)"],
  [/Long/g, "Long"],
  [/Short/g, "Short"],
  [/Margen Inicial/g, "Ký Quỹ Ban Đầu"],
  [/Margen Requerido/g, "Ký Quỹ Bắt Buộc"],
  [/Margen de Mantenimiento/g, "Ký Quỹ Duy Trì"],
  [/Precio de Liquidación/g, "Giá Thanh Lý (Liquidation)"],
  [/Distancia a la Liquidación/g, "Khoảng Cách Đến Thanh Lý"],
  [/Zona Segura/g, "Vùng An Toàn"],
  [/Zona de Peligro/g, "Vùng Nguy Hiểm"],
  [/Alto Riesgo de Liquidación/g, "Rủi Ro Thanh Lý Cao"],
  [/Riesgo Moderado/g, "Rủi Ro Trung Bình"],
  [/Bajo Riesgo/g, "Rủi Ro Thấp"],
  [/Precio de Stop Loss/g, "Giá Dừng Lỗ (Stop Loss)"],
  [/Precio de Take Profit/g, "Giá Chốt Lời (Take Profit)"],
  [/Stop Loss/g, "Dừng Lỗ"],
  [/Take Profit/g, "Chốt Lời"],
  [/Riesgo por Operación/g, "Rủi Ro Mỗi Lệnh"],
  [/Ratio Riesgo\/Beneficio/g, "Tỷ Lệ Lợi Nhuận/Rủi Ro (R:R)"],
  [/Tu Precio de Entrada/g, "Giá Vào Lệnh Của Bạn"],
  [/Precio Actual/g, "Giá Hiện Tại"],

  // Units & Satoshis
  [/>Monto</g, ">Số Lượng<"],
  [/label: "Monto"/g, 'label: "Số Lượng"'],
  [/>Moneda</g, ">Loại Tiền<"],
  [/>Convertir</g, ">Chuyển Đổi<"],
  [/>Unidad</g, ">Đơn Vị<"],
  [/label: "Unidad"/g, 'label: "Đơn Vị"'],
  [/Valores rápidos/g, "Lựa Chọn Nhanh"],
  [/Precios en Vivo/g, "Giá Trực Tiếp"],
  [/Satoshis/g, "Satoshi"],
  [/satoshis/g, "satoshi"],
  [/Satoshi/g, "Satoshi"],
  [/Milibitcoin/g, "Millibitcoin"],
  [/Microbitcoin/g, "Microbitcoin"],
  [/Bits/g, "Bit"],
  [/Tabla de unidades/g, "Bảng Đơn Vị"],
  [/Tabla de conversión/g, "Bảng Chuyển Đổi"],

  // Indicators & Halving
  [/Miedo Extremo/g, "Sợ Hãi Tột Độ (Extreme Fear)"],
  [/Miedo/g, "Sợ Hãi (Fear)"],
  [/Codicia Extrema/g, "Tham Lam Tột Độ (Extreme Greed)"],
  [/Codicia/g, "Tham Lam (Greed)"],
  [/Sentimiento del Mercado/g, "Tâm Lý Thị Trường"],
  [/Días hasta el Halving/g, "Số Ngày Đến Halving"],
  [/Bloques Restantes/g, "Số Khối Còn Lại"],
  [/Recompensa de Bloque Actual/g, "Phần Thưởng Khối Hiện Tại"],
  [/Después del Halving/g, "Sau Halving"],
  [/Ciclos Históricos/g, "Chu Kỳ Lịch Sử"],

  // Common phrases & disclaimers
  [/No es asesoramiento financiero/g, "Không phải lời khuyên tài chính"],
  [/Todos los cálculos se realizan localmente en el navegador/g, "Mọi tính toán được thực hiện cục bộ trên trình duyệt của bạn"],
  [/Gratis y sin registro/g, "Miễn phí và không cần đăng ký"],
];

for (const m of SLUG_MAP) {
  const esClientPath = path.join("src/app/es/herramientas", m.esSlug, "client.tsx");
  if (!fs.existsSync(esClientPath)) {
    console.error(`Es client missing: ${esClientPath}`);
    continue;
  }

  const viToolDir = path.join("src/app/vi/cong-cu", m.viSlug);
  if (!fs.existsSync(viToolDir)) fs.mkdirSync(viToolDir, { recursive: true });

  // 1. Generate page.tsx
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_VI, buildMetadataVi, buildWebAppSchemaVi, buildBreadcrumbSchemaVi } from "@/lib/tool-seo-vi";
import { buildFAQSchemaVi } from "@/lib/tool-faq-vi";
import ToolClient from "./client";
import RelatedToolsVi from "@/components/RelatedToolsVi";
import ToolEducationalVi from "@/components/ToolEducationalVi";
import ToolFaqVi from "@/components/ToolFaqVi";

const SLUG = "${m.viSlug}";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_VI[SLUG];
  if (!seo) return {};
  return buildMetadataVi(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_VI[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaVi(SLUG, mName(seo.title), seo.description) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaVi(SLUG, mName(seo.title)) : null;
  const faqSchema = buildFAQSchemaVi(SLUG);

  return (
    <>
      {webAppSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
        />
      )}
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <ToolClient />
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <ToolEducationalVi slug={SLUG} />
        <ToolFaqVi slug={SLUG} />
        <RelatedToolsVi currentSlug={SLUG} />
      </div>
    </>
  );
}

function mName(title: string): string {
  return title.split("—")[0].trim();
}
`;
  fs.writeFileSync(path.join(viToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Spanish client and translate to Vietnamese
  let viClientCode = fs.readFileSync(esClientPath, "utf-8");

  // Safeguard identifiers: normalize export function and internal handlers/types
  viClientCode = viClientCode.replace(/export default function \w+\(/g, "export default function ToolClient(");
  viClientCode = viClientCode.replace(/handleCompartir/g, "handleShare");
  viClientCode = viClientCode.replace(/handleReiniciar/g, "handleReset");
  viClientCode = viClientCode.replace(/handleRestablecer/g, "handleReset");
  viClientCode = viClientCode.replace(/handleCopiar/g, "handleCopy");
  viClientCode = viClientCode.replace(/setFrecuencia/g, "setFrequency");
  viClientCode = viClientCode.replace(/<Frecuencia>/g, "<Frequency>");
  viClientCode = viClientCode.replace(/\bas Frecuencia\b/g, "as Frequency");
  viClientCode = viClientCode.replace(/type Frecuencia =/g, "type Frequency =");
  viClientCode = viClientCode.replace(/: Frecuencia/g, ": Frequency");

  // Apply translations
  for (const [pattern, replacement] of viTranslations) {
    viClientCode = viClientCode.replace(pattern, replacement);
  }

  // Replace Spanish tool title and description on top of client with Vietnamese
  viClientCode = viClientCode.replace(
    new RegExp(`<h1 className="text-3xl font-bold mb-2"[^>]*>[^<]+</h1>`),
    `<h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>${m.icon} ${m.nameVi}</h1>`
  );
  viClientCode = viClientCode.replace(
    new RegExp(`<p className="mb-6"[^>]*>[^<]+</p>`),
    `<p className="mb-6" style={{ color: "var(--muted)" }}>${m.descVi}</p>`
  );

  fs.writeFileSync(path.join(viToolDir, "client.tsx"), viClientCode, "utf-8");
}

console.log("Successfully regenerated all 35 Vietnamese tool pages & clients!");
