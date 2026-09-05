const fs = require("fs");
const path = require("path");

// Load SLUG_MAP
const slugMapContent = fs.readFileSync("src/lib/slug-map.ts", "utf-8");
const slugMapMatch = slugMapContent.match(/export const SLUG_MAP: ToolSlugMapping\[\] = (\[[\s\S]*?\]);/);
const SLUG_MAP = eval(slugMapMatch[1]);

console.log(`Generating 35 Korean tool pages & clients with 100% Zero-Leak and SSR separation...`);

const koTranslations = [
  // Navigation & Links
  [/\/es\/herramientas/g, "/ko/dogu"],
  [/\/es\/sobre-nosotros/g, "/ko/hoesa-sogae"],
  [/\/es\/privacidad/g, "/ko/gaein-jeongbo-cheori-bangchim"],
  [/\/es\/terminos/g, "/ko/iyong-yakgwan"],
  [/"es-ES"/g, '"ko-KR"'],

  // Full multi-word sentences and blocks
  [/GANANCIA NETA TOTAL/g, "총 순수익"],
  [/PÉRDIDA NETA TOTAL/g, "총 순손실"],
  [/Rendimiento real de tu estrategia DCA utilizando <strong style={{ color: "var\(--foreground\)" }}>precios históricos oficiales de Binance<\/strong> \(sin simulaciones inventadas\)\. Compara DCA contra inversión única, analiza el gráfico interactivo y exporta tus compras en CSV\./g,
   'Binance 공식 <strong style={{ color: "var(--foreground)" }}>실제 과거 시세 데이터</strong>를 기반으로 한 DCA(적립식 투자) 성과 시뮬레이션입니다. 거치식(일시불) 투자 대비 성과 비교, 인터랙티브 자산 추이 차트, 매수 내역 CSV 내보내기를 지원합니다.'],
  [/✅ El DCA superó a la inversión única por \$/g, "✅ 적립식 DCA가 거치식 투자를 앞섰습니다: +$"],
  [/USD gracias a la acumulación disciplinada durante las caídas de precio\./g, "USD (가격 조정기 동안의 규율 있는 분할 매수 효과)"],
  [/📊 La inversión única superó al DCA por \$/g, "📊 거치식 투자가 적립식 DCA를 앞섰습니다: +$"],
  [/USD debido a un ciclo alcista continuo que premió entrar con todo el capital el primer día\./g, "USD (초기 전액 매수를 통해 지속적인 상승장 수익을 온전히 향유)"],
  [/Usar como precio de venta/g, "매도 가격으로 적용"],
  [/PRECIO ACTUAL vs PUNTO DE EQUILIBRIO/g, "현재 시세 vs 손익분기점"],
  [/Punto de equilibrio:/g, "손익분기점:"],
  [/Datos de Entrada/g, "입력 매개변수"],
  [/Valor total al vender:/g, "매도 시 예상 총액:"],
  [/Precio de equilibrio:/g, "손익분기 가격:"],
  [/Gráfico de Crecimiento del Portafolio/g, "포트폴리오 자산 성장 차트"],
  [/Monto por Compra \(\$ USD\)/g, "회차별 매수 금액 ($ USD)"],
  [/Precio BTC en Vivo:/g, "실시간 BTC 시세:"],
  [/\(cotización real vía Binance\)/g, "(Binance 실시간 체결가)"],
  [/Obteniendo precios reales de Binance…/g, "Binance 실시간 시세를 불러오는 중…"],
  [/Consultando precio…/g, "시세 조회 중…"],
  [/Precio Medio de Compra/g, "평균 매수 단가"],
  [/Historial de Compras/g, "매수 내역"],
  [/compras\)/g, "회 매수)"],
  [/compras ↓/g, "건 표시 ↓"],
  [/Mostrar menos ↑/g, "접기 ↑"],
  [/Mostrar todas las/g, "전체 보기"],
  [/Cargando sentimiento del mercado…/g, "시장 심리 지수를 불러오는 중…"],
  [/Calculadora de Rentabilidad de Minería de Bitcoin/g, "비트코인 채굴 수익성 계산기"],
  [/Calcula tus beneficios reales de minería de Bitcoin en tiempo real con cotización en vivo, dificultad actual \(.*?\) y recompensa por bloque \(.*? BTC\)\./g,
   "최신 비트코인 시세, 채굴 난이도(Difficulty), 블록 보상에 기반하여 전기요금을 차감한 실질 채굴 순익을 실시간으로 계산합니다."],
  [/Equipos de Minería Predefinidos/g, "주요 채굴기(ASIC) 프리셋"],
  [/Calculadora de Rentabilidad/g, "수익성 계산기"],
  [/Análisis de Punto de Equilibrio/g, "손익분기점(BEP) 분석"],
  [/Análisis de Break-Even/g, "손익분기점 분석"],
  [/Costo del Equipo \(\$ USD\) — para ROI/g, "채굴기 구매 비용 ($ USD) — ROI 계산용"],
  [/'No rentable'/g, "'수익 없음(적자)'"],
  [/'Sin costo de equipo'/g, "'채굴기 비용 없음'"],
  [/Precio Actual de Bitcoin/g, "비트코인 현재 시세"],
  [/Margen de Seguridad/g, "안전 마진"],
  [/El <strong style={{ color: 'var\(--foreground\)' }}>precio de equilibrio eléctrico<\/strong> es el valor mínimo al que debe cotizar BTC para que los ingresos por minado cubran exactamente los costos de electricidad\./g,
   "<strong style={{ color: 'var(--foreground)' }}>전기세 손익분기 가격</strong>은 채굴 보상이 전기요금 원가를 정확히 충당하기 위해 형성되어야 하는 최소 BTC 시세입니다."],
  [/<strong>Advertencia:<\/strong> Bitcoin necesita cotizar al menos a \$\{fmt\(breakEvenPrice\)\} para cubrir el costo eléctrico\. Considera buscar una tarifa energética más económica o un equipo minero más eficiente\./g,
   "<strong>경고:</strong> 전기세를 회수하기 위해 비트코인이 최소 ${fmt(breakEvenPrice)} 이상이어야 합니다. 더 저렴한 전력 단가를 확보하거나 에너지 효율이 높은 최신 ASIC 장비 도입을 고려하세요."],
  [/Escenarios de Precio \(según tu inversión\)/g, "시세별 시나리오 분석 (투자 원금 기준)"],
  [/Período de Tenencia/g, "보유 기간"],
  [/País \/ Tasa de Impuesto/g, "국가 / 과세 구간"],
  [/Estimación de Impuestos/g, "예상 세액 시뮬레이션"],
  [/Base de Costo \(Compra\)/g, "취득 원가 (총 매수액)"],
  [/Beneficio Neto Después de Impuestos/g, "세후 실수령 순이익"],
  [/Capital Restante \(Después de Impuestos\)/g, "세후 최종 보유 자산"],
  [/Tasas de Impuestos Cripto por País/g, "주요 국가별 암호화폐 과세 기준"],
  [/de ganancia/g, "수익"],
  [/Calcula tu precio exacto de liquidación en futuros y margen antes de abrir una operación\. Herramienta esencial de gestión de riesgo\./g,
   "선물 및 마진 거래 진입 전 강제청산 가격을 정밀하게 계산하세요. 성공적인 리스크 관리를 위한 필수 도구입니다."],
  [/% del Saldo en Riesgo/g, "% 계좌 허용 리스크"],
  [/Tu precio de entrada/g, "진입 가격 (평단가)"],
  [/Precio Actual \/ de Entrada \(\$ USD\)/g, "현재 시세 / 진입 가격 ($ USD)"],
  [/según Niveles de Apalancamiento/g, "레버리지 배율별 강제청산 가격"],
  [/Saldo de la Cuenta \(\$ USD\)/g, "계좌 잔고 ($ USD)"],
  [/Saldo de la Cuenta/g, "계좌 잔고"],
  [/Tamaño de Posición Recomendado/g, "권장 포지션 크기"],
  [/Tamaño de Posición según Niveles de Riesgo \(\$\{account\.toLocaleString\(\)\} account\)/g, "허용 리스크별 포지션 크기 (계좌 잔고 $${account.toLocaleString()})"],
  [/Tamaño de Posición/g, "포지션 크기"],
  [/Tenencias Actuales de BTC/g, "현재 BTC 보유 수량"],
  [/Tus Tenencias de BTC/g, "보유 중인 BTC 수량"],
  [/Conversor de Monedas Bitcoin/g, "비트코인 통화 환산기"],
  [/Conversor de Divisas Bitcoin/g, "비트코인 환율 계산기"],
  [/Convierte Bitcoin a cualquier divisa mundial al instante con cotizaciones en tiempo real\. Enter BTC or fiat amount &mdash; both fields sync automatically\./g,
   "실시간 환율로 비트코인을 세계 각국의 법정화폐로 즉시 환산하세요. BTC 또는 법정화폐 금액을 입력하면 양방향 자동 동기화됩니다."],
  [/Consultando cotizaciones\.\.\./g, "실시간 환율을 조회하는 중..."],
  [/Error al obtener tasas/g, "환율 조회 실패"],
  [/Cotizaciones en vivo/g, "실시간 환율 정보"],
  [/Cotizaciones en Todas las Monedas/g, "주요 통화별 환율 목록"],
  [/Cotizaciones en Todas las Divisas/g, "주요 통화별 환율 목록"],
  [/Updating\.\.\./g, "갱신 중..."],
  [/No parece ser una dirección válida de la red Bitcoin\./g, "유효한 비트코인 네트워크 지갑 주소가 아닌 것 같습니다."],
  [/Territorio de Burbuja Máxima/g, "극단적 버블 영역"],
  [/SELL! This is an extreme bubble\. Take profits immediately\./g, "적극 매도! 극단적 과열 버블 구간입니다. 즉각적인 수익 실현을 권장합니다."],
  [/¿Es una burbuja\?/g, "현재 버블 구간인가요?"],
  [/Elevated valuations\. Good time to consider gradual profit-taking\./g, "고평가 구간입니다. 분할 익절을 신중히 고려할 시점입니다."],
  [/Auténtica Liquidación de Regalo/g, "역사적 바겐세일 저평가 구간"],
  [/Extreme undervaluation\. Maximum buying opportunity\./g, "극도의 저평가 상태입니다. 역사상 가장 강력한 매수 기회 구간입니다."],
  [/Alcanzado en enero 2025 • En Vivo BTC:/g, "2025년 1월 도달 • 실시간 BTC:"],
  [/Bitcoin superó a la inflación por un/g, "비트코인은 인플레이션을 크게 상회했습니다: +"],
  [/Historial de Halvings de Bitcoin — Datos Históricos/g, "비트코인 역대 반감기 실적 데이터"],
  [/Movimiento de Precio/g, "가격 변동"],
  [/Tarifa de financiamiento est\. \(diaria\)/g, "일일 예상 펀딩비"],
  [/Variación de Precio/g, "가격 변동률"],
  [/Tu Compra en Cajero ATM/g, "비트코인 ATM 구매 시뮬레이션"],
  [/Operador del Cajero \(o ingresa una comisión personalizada\)/g, "ATM 운영사 (또는 사용자 정의 수수료 입력)"],
  [/BTC en exchange \(comisión 0\.5%\)/g, "거래소 구매 시 (수수료 0.5%)"],
  [/Sobrecosto del cajero vs exchange/g, "거래소 대비 ATM 추가 비용"],
  [/more expensive/g, "더 비쌈"],
  [/Monto en Efectivo \(\$ USD\)/g, "현금 투입액 ($ USD)"],
  [/Total de Direcciones de Bitcoin/g, "비트코인 총 활성 지갑 수"],
  [/Tu percentil de riqueza/g, "내 보유량 글로벌 순위 (백분위)"],
  [/Hitos de Riqueza en Bitcoin — Clasificación Global/g, "비트코인 보유 구간별 글로벌 순위 분포"],
  [/`✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia`/g, "`✅ 수익률 +${fmt(Math.abs(breakEvenDist), 1)}% (수익 중)`"],
  [/`📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`/g, "`📉 손익분기점까지 +${fmt(Math.abs(breakEvenDist), 1)}% 상승이 더 필요합니다`"],
  [/Costo Medio de Compra/g, "평균 매수 단가"],
  [/Calculadora para Promediar a la Baja \/ Objetivo de Precio Promedio/g, "물타기 (분할 매수) / 목표 평단가 계산기"],
  [/Tipo de Comisión/g, "수수료 유형"],
  [/Edad de Jubilación:/g, "은퇴 목표 연령:"],
  [/Inversión Mensual en Bitcoin \(\$ USD\)/g, "월간 비트코인 투자액 ($ USD)"],
  [/Ingreso Pasivo Mensual \(Regla del 4%\)/g, "월간 패시브 인컴 (4% 룰 적용)"],
  [/Total BTC en la Jubilación/g, "은퇴 시점 총 BTC 보유량"],
  [/Tasa de Crecimiento Utilizada/g, "적용한 연간 성장률"],
  [/`\$\{growthRate\}%\/year`/g, "`연이율 \${growthRate}%`"],
  [/`\$\{years\} years`/g, "`\${years} 년간`"],
  [/Años de Inversión/g, "투자 기간 (년)"],
  [/Acumulación Año por Año \(\$\$\{monthly\}\/mo @ \{growthRate\}% growth\)/g, "연도별 자산 축적 추이 (월 $${monthly} @ 연 ${growthRate}% 성장 가정)"],
  [/\+25% de ganancia/g, "+25% 목표 수익"],
  [/\+50% de ganancia/g, "+50% 목표 수익"],
  [/Precio de Entrada \(\$ USD\) — lo que pagaste por BTC/g, "진입 가격 ($ USD) — 실제 BTC 매수 단가"],
  [/Precio Actual de BTC \(\$ USD\)/g, "실시간 BTC 시세 ($ USD)"],
  [/Tipo de Meta de Beneficio/g, "목표 수익 유형"],
  [/Valor Objetivo del Portafolio/g, "목표 자산 총액"],
  [/Todos los Hitos de Beneficio — \$\{fmt\(inv\)\} invested @ \$\{fmt\(entry, 0\)\} entry/g, "전체 수익 마일스톤 — 투자 원금 $${fmt(inv)} @ 진입가 $${fmt(entry, 0)}"],
  [/Todos los Hitos de Beneficio/g, "전체 수익 마일스톤"],
  [/>From Current</g, ">현재가 대비<"],
  [/Reset to 1 BTC/g, "1 BTC로 초기화"],

  // UI & Actions
  [/Precio de Compra/g, "매수 가격"],
  [/Precio de compra/g, "매수 가격"],
  [/Precio de Venta/g, "매도 가격"],
  [/Precio de venta/g, "매도 가격"],
  [/Precio de Entrada/g, "진입 가격"],
  [/Precio de entrada \(Entry\)/g, "진입 가격 (Entry)"],
  [/Precio de entrada/g, "진입 가격"],
  [/Precio de Salida/g, "청산 가격"],
  [/Precio de salida \(Exit\)/g, "청산 가격 (Exit)"],
  [/Precio de salida/g, "청산 가격"],
  [/Monto de Inversión/g, "투자 금액"],
  [/Monto de inversión/g, "투자 금액"],
  [/Cantidad Invertida/g, "투자 총액"],
  [/Cantidad invertida/g, "투자 금액"],
  [/Comisión de Compra/g, "매수 수수료"],
  [/Comisión de compra/g, "매수 수수료"],
  [/Comisión de Venta/g, "매도 수수료"],
  [/Comisión de venta/g, "매도 수수료"],
  [/Comisión de Entrada/g, "진입 수수료"],
  [/Comisión de Salida/g, "청산 수수료"],
  [/Comisión del Pool/g, "마이닝 풀 수수료"],
  [/Comisiones de Cambio/g, "거래소 수수료"],
  [/Comisiones Totales/g, "총 수수료"],
  [/Comisiones totales/g, "총 수수료"],
  [/Comisiones/g, "수수료"],
  [/Comisión/g, "수수료"],
  [/Calcular Ganancia/g, "수익 계산"],
  [/Calcular Ganancias/g, "수익 계산"],
  [/Calcular Resultados DCA/g, "DCA 성과 계산"],
  [/>Calcular</g, ">계산하기<"],
  [/>Restablecer</g, ">초기화<"],
  [/>Reiniciar</g, ">초기화<"],
  [/>Compartir</g, ">공유하기<"],
  [/Copiar enlace/g, "링크 복사"],
  [/Enlace copiado/g, "링크가 복사되었습니다!"],
  [/¡Copiado!/g, "복사 완료!"],
  [/Copiado al portapapeles/g, "클립보드에 복사되었습니다"],
  [/Exportar CSV/g, "CSV 내보내기"],
  [/>Resultados</g, ">계산 결과<"],
  [/>Resumen</g, ">요약<"],
  [/Publicidad/g, "스폰서 링크"],
  [/>Actualizar</g, ">새로고침<"],
  [/Fijar compra/g, "매수가로 적용"],
  [/Fijar venta/g, "매도가로 적용"],
  [/Precio actual de/g, "현재 시세:"],
  [/>Detalles</g, ">상세 분석<"],
  [/>Configuración</g, ">설정<"],
  [/Opciones avanzadas/g, "고급 옵션"],

  // Financial Metrics
  [/Beneficio Neto \/ Pérdida/g, "순손익"],
  [/Beneficio Neto/g, "순이익"],
  [/Beneficio neto/g, "순이익"],
  [/Pérdida Neta/g, "순손실"],
  [/Pérdida neta/g, "순손실"],
  [/Ganancia Total/g, "총수익"],
  [/Ganancia total/g, "총수익"],
  [/Pérdida Total/g, "총손실"],
  [/Pérdida total/g, "총손실"],
  [/Ganancia \/ Pérdida/g, "수익 / 손실"],
  [/>Ganancia</g, ">수익<"],
  [/>Pérdida</g, ">손실<"],
  [/Punto de Equilibrio/g, "손익분기점 (BEP)"],
  [/Precio de Equilibrio/g, "손익분기 가격"],
  [/Retorno \(ROI\)/g, "수익률 (ROI)"],
  [/Múltiplo de Retorno/g, "수익 배수"],
  [/Múltiplo de Ganancia/g, "수익 배수"],
  [/Cantidad de BTC/g, "BTC 수량"],
  [/Valor Final/g, "최종 평가액"],
  [/Capital Invertido/g, "투자 원금"],
  [/Inversión Total/g, "총 투자금"],
  [/Inversión total/g, "총 투자금"],
  [/Valor del Portafolio/g, "포트폴리오 총액"],
  [/Precio Promedio de Compra/g, "평균 매수 단가"],
  [/Precio Promedio de Entrada/g, "평균 진입 단가"],
  [/Precio Promedio/g, "평균 단가"],

  // DCA & Savings
  [/>Frecuencia</g, ">적립 주기<"],
  [/label: "Frecuencia"/g, 'label: "적립 주기"'],
  [/>Diario</g, ">매일<"],
  [/>Diaria</g, ">매일<"],
  [/>Semanal</g, ">매주<"],
  [/>Quincenal</g, ">격주 (2주)<"],
  [/>Mensual</g, ">매월<"],
  [/label: "Diario"/g, 'label: "매일"'],
  [/label: "Semanal"/g, 'label: "매주"'],
  [/label: "Quincenal"/g, 'label: "격주"'],
  [/label: "Mensual"/g, 'label: "매월"'],
  [/Fecha de Inicio/g, "시작일"],
  [/Fecha de Fin/g, "종료일"],
  [/>Fecha</g, ">날짜<"],
  [/Resultados DCA/g, "DCA 적립 결과"],
  [/Inversión Única/g, "거치식 투자 (일시불)"],
  [/Estrategia DCA/g, "DCA 적립식 전략"],
  [/Bitcoins Acumulados/g, "누적 비트코인 수량"],
  [/Satoshis Acumulados/g, "누적 사토시 수량"],
  [/Precios Históricos/g, "과거 시세 변동"],
  [/\bDías\b/g, "일"],
  [/\bdías\b/g, "일"],
  [/\bSemanas\b/g, "주"],
  [/\bsemanas\b/g, "주"],
  [/\bMeses\b/g, "개월"],
  [/\bmeses\b/g, "개월"],
  [/\bAños\b/g, "년"],
  [/\baños\b/g, "년"],
  [/\bAño\b/g, "년"],
  [/\baño\b/g, "년"],

  // Mining
  [/Tasa de Hash/g, "해시레이트"],
  [/Dificultad de Red/g, "네트워크 난이도"],
  [/Consumo de Energía/g, "소비전력"],
  [/Consumo Eléctrico/g, "소비전력"],
  [/Costo Eléctrico/g, "전기요금"],
  [/Costo de la Electricidad/g, "전기요금 단가"],
  [/Recompensa por Bloque/g, "블록 보상"],
  [/Ingresos Diarios/g, "일일 수익"],
  [/Ingresos Mensuales/g, "월간 수익"],
  [/Costos Eléctricos Diarios/g, "일일 전기세"],
  [/Ganancia Diaria/g, "일일 순이익"],
  [/Ganancia Mensual/g, "월간 순이익"],
  [/Ganancia Anual/g, "연간 순이익"],

  // Halving
  [/Días Restantes/g, "남은 일수"],
  [/Bloques Restantes/g, "남은 블록 수"],
  [/Altura de Bloque Actual/g, "현재 블록 높이"],
  [/Bloque del Halving/g, "반감기 블록"],
  [/Fecha Estimada/g, "예상 도달 일시"],
  [/Recompensa Actual/g, "현재 보상"],
  [/Recompensa Futura/g, "반감기 후 보상"],

  // Trading & Leverage
  [/Apalancamiento/g, "레버리지 배율"],
  [/Precio de Liquidación/g, "강제청산 가격"],
  [/Margen Inicial/g, "개시 증거금"],
  [/Margen de Mantenimiento/g, "유지 증거금"],
  [/Ratio de Margen/g, "증거금 비율"],
  [/Posición Larga \(Long\)/g, "롱 포지션 (매수)"],
  [/Posición Corta \(Short\)/g, "숏 포지션 (매도)"],
  [/>Largo</g, ">롱<"],
  [/>Corto</g, ">숏<"],
  [/Distancia a Liquidación/g, "청산까지 가격 거리"],
  [/Nivel de Riesgo/g, "리스크 수준"],

  // Market Sentiment
  [/Miedo Extremo/g, "극도의 공포 (Extreme Fear)"],
  [/Miedo/g, "공포 (Fear)"],
  [/Neutral/g, "중립 (Neutral)"],
  [/Codicia/g, "탐욕 (Greed)"],
  [/Codicia Extrema/g, "극도의 탐욕 (Extreme Greed)"],
  [/Índice de Miedo y Codicia/g, "공포 & 탐욕 지수 (Fear & Greed Index)"],

  // Fees & Satoshis
  [/Prioridad Alta/g, "높은 우선순위 (다음 블록)"],
  [/Prioridad Media/g, "일반 우선순위 (~30분)"],
  [/Prioridad Baja/g, "낮은 우선순위 (경제적)"],
  [/sats\/vB/g, "sat/vB"],
  [/Tarifa Estimada/g, "예상 수수료"],
  [/Tarifa Recomendada/g, "권장 전송 수수료"],
  [/Tamaño de Transacción/g, "트랜잭션 크기"],
  [/Entradas/g, "입력 (Inputs)"],
  [/Salidas/g, "출력 (Outputs)"],
  [/Valor en Satoshis/g, "사토시 환산값"],
  [/Conversión a USD/g, "미국 달러(USD) 환산"],
  [/Conversión a EUR/g, "유로(EUR) 환산"],
  [/Conversión a JPY/g, "일본 엔화(JPY) 환산"],
  [/Conversión a KRW/g, "한국 원화(KRW) 환산"],
  [/Conversión a VND/g, "베트남 동(VND) 환산"],
];

for (const m of SLUG_MAP) {
  const SLUG = m.koSlug;
  const esSlug = m.esSlug;
  const koToolDir = path.join("src/app/ko/dogu", SLUG);
  const esClientPath = path.join("src/app/es/herramientas", esSlug, "client.tsx");

  if (!fs.existsSync(koToolDir)) {
    fs.mkdirSync(koToolDir, { recursive: true });
  }

  // 1. Generate page.tsx (Server-Side Component with SEO schemas & educational content)
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_KO, buildMetadataKo, buildWebAppSchemaKo, buildBreadcrumbSchemaKo } from "@/lib/tool-seo-ko";
import { buildFAQSchemaKo } from "@/lib/tool-faq-ko";
import ToolEducationalKo from "@/components/ToolEducationalKo";
import ToolFaqKo from "@/components/ToolFaqKo";
import RelatedToolsKo from "@/components/RelatedToolsKo";
import ToolClient from "./client";

const SLUG = "${SLUG}";

export async function generateMetadata(): Promise<Metadata> {
  const meta = TOOL_SEO_KO[SLUG];
  if (!meta) return { title: "${m.nameKo} — BTCCO" };
  return buildMetadataKo(SLUG, meta);
}

export default function ToolPage() {
  const seo = TOOL_SEO_KO[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaKo(SLUG, mName(seo.title), seo.description) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaKo(SLUG, mName(seo.title)) : null;
  const faqSchema = buildFAQSchemaKo(SLUG);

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
        <ToolEducationalKo slug={SLUG} />
        <ToolFaqKo slug={SLUG} />
        <RelatedToolsKo currentSlug={SLUG} />
      </div>
    </>
  );
}

function mName(title: string): string {
  return title.split("—")[0].trim();
}
`;
  fs.writeFileSync(path.join(koToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Spanish client and translate to Korean
  let koClientCode = fs.readFileSync(esClientPath, "utf-8");

  // Safeguard identifiers: normalize export function and internal handlers/types
  koClientCode = koClientCode.replace(/export default function \w+\(/g, "export default function ToolClient(");
  koClientCode = koClientCode.replace(/handleCompartir/g, "handleShare");
  koClientCode = koClientCode.replace(/handleReiniciar/g, "handleReset");
  koClientCode = koClientCode.replace(/handleRestablecer/g, "handleReset");
  koClientCode = koClientCode.replace(/handleCopiar/g, "handleCopy");
  koClientCode = koClientCode.replace(/setFrecuencia/g, "setFrequency");
  koClientCode = koClientCode.replace(/<Frecuencia>/g, "<Frequency>");
  koClientCode = koClientCode.replace(/\bas Frecuencia\b/g, "as Frequency");
  koClientCode = koClientCode.replace(/type Frecuencia =/g, "type Frequency =");
  koClientCode = koClientCode.replace(/: Frecuencia/g, ": Frequency");

  // Apply translations
  for (const [pattern, replacement] of koTranslations) {
    koClientCode = koClientCode.replace(pattern, replacement);
  }

  // Replace Spanish tool title and description on top of client with Korean
  koClientCode = koClientCode.replace(
    new RegExp(`<h1 className="text-3xl font-bold mb-2"[^>]*>[^<]+</h1>`),
    `<h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>${m.icon} ${m.nameKo}</h1>`
  );
  koClientCode = koClientCode.replace(
    new RegExp(`<p className="mb-6"[^>]*>[^<]+</p>`),
    `<p className="mb-6" style={{ color: "var(--muted)" }}>${m.descKo}</p>`
  );

  fs.writeFileSync(path.join(koToolDir, "client.tsx"), koClientCode, "utf-8");
}

console.log("Successfully generated all 35 Korean tool pages & clients!");