export interface ToolSlugMapping {
  enSlug: string;
  esSlug: string;
  deSlug: string;
  frSlug: string;
  ptSlug: string;
  itSlug: string;
  nlSlug: string;
  plSlug: string;
  trSlug: string;
  svSlug: string;
  roSlug: string;
  idSlug: string;
  ruSlug: string;
  ukSlug: string;
  viSlug: string;
  jaSlug: string;
  koSlug: string;
  zhSlug: string;
  arSlug: string;
  nameEn: string;
  nameEs: string;
  nameDe: string;
  nameFr: string;
  namePt: string;
  nameIt: string;
  nameNl: string;
  namePl: string;
  nameTr: string;
  nameSv: string;
  nameRo: string;
  nameId: string;
  nameRu: string;
  nameUk: string;
  nameVi: string;
  nameJa: string;
  nameKo: string;
  nameZh: string;
  nameAr: string;
  descEn: string;
  descEs: string;
  descDe: string;
  descFr: string;
  descPt: string;
  descIt: string;
  descNl: string;
  descPl: string;
  descTr: string;
  descSv: string;
  descRo: string;
  descId: string;
  descRu: string;
  descUk: string;
  descVi: string;
  descJa: string;
  descKo: string;
  descZh: string;
  descAr: string;
  icon: string;
  category: "calculators" | "market" | "converters" | "technical";
  categoryEs: "Calculadoras" | "Mercado" | "Conversores" | "Técnico";
  categoryDe: "Rechner" | "Markt" | "Umrechner" | "Technisch";
  categoryFr: "Calculateurs" | "Marché" | "Convertisseurs" | "Technique";
  categoryPt: "Calculadoras" | "Mercado" | "Conversores" | "Técnico";
  categoryIt: "Calcolatori" | "Mercato" | "Convertitori" | "Tecnico";
  categoryNl: "Calculators" | "Markt" | "Converters" | "Technisch";
  categoryPl: "Kalkulatory" | "Rynek" | "Konwertery" | "Techniczne";
  categoryTr: "Hesaplayıcılar" | "Piyasa" | "Dönüştürücüler" | "Teknik";
  categorySv: "Kalkylatorer" | "Marknad" | "Omvandlare" | "Teknisk";
  categoryRo: "Calculatoare" | "Piață" | "Convertoare" | "Tehnic";
  categoryId: "Kalkulator" | "Pasar" | "Konverter" | "Teknis";
  categoryRu: "Калькуляторы" | "Рынок" | "Конвертеры" | "Технический";
  categoryUk: "Калькулятори" | "Ринок" | "Конвертери" | "Технічні";
  categoryVi: "Máy tính" | "Thị trường" | "Bộ chuyển đổi" | "Kỹ thuật";
  categoryJa: "計算ツール" | "市場指標" | "換算ツール" | "テクニカル";
  categoryKo: "계산기" | "시장 & 시세" | "단위 변환" | "기술 분석";
  categoryZh: "计算器" | "市场行情" | "换算工具" | "技术分析";
  categoryAr: "حاسبات" | "السوق والأسعار" | "محولات العملات" | "التحليل الفني";
}

export const SLUG_MAP: ToolSlugMapping[] = [
  {
    enSlug: "bitcoin-profit-calculator",
    esSlug: "calculadora-ganancias-bitcoin",
    deSlug: "bitcoin-gewinn-rechner",
    frSlug: "calculateur-gain-bitcoin",
    ptSlug: "calculadora-lucro-bitcoin",
    itSlug: "calcolatore-guadagno-bitcoin",
    nlSlug: "bitcoin-winst-calculator",
    plSlug: "kalkulator-zysku-bitcoin",
    trSlug: "bitcoin-kar-hesaplama",
    svSlug: "bitcoin-vinst-kalkylator",
    roSlug: "calculator-profit-bitcoin",
    idSlug: "kalkulator-keuntungan-bitcoin",
    ruSlug: "kalkulyator-pribyli-bitcoin",
    ukSlug: "kalkulyator-prybutku-bitcoin",
    viSlug: "may-tinh-loi-nhuan-bitcoin",
    jaSlug: "bitcoin-rieki-keisanki",
    nameEn: "Bitcoin Profit Calculator",
    nameEs: "Calculadora de Ganancias Bitcoin",
    nameDe: "Bitcoin-Gewinnrechner",
    nameFr: "Calculateur de Gain Bitcoin",
    namePt: "Calculadora de Lucro Bitcoin",
    nameIt: "Calcolatore Guadagno Bitcoin",
    nameNl: "Bitcoin Winst Calculator",
    namePl: "Kalkulator Zysku Bitcoin",
    nameTr: "Bitcoin Kâr Hesaplama",
    nameSv: "Bitcoin Vinst Kalkylator",
    nameRo: "Calculator Profit Bitcoin",
    nameId: "Kalkulator Keuntungan Bitcoin",
    nameRu: "Калькулятор Прибыли Bitcoin",
    nameUk: "Калькулятор Прибутку Bitcoin",
    nameVi: "Máy Tính Lợi Nhuận Bitcoin",
    nameJa: "ビットコイン利益計算機",
    descEn: "Calculate your Bitcoin profit or loss after fees instantly.",
    descEs: "Calcula tus ganancias o pérdidas en Bitcoin tras comisiones al instante.",
    descDe: "Berechne deinen Bitcoin-Gewinn oder -Verlust nach Gebühren in Echtzeit.",
    descFr: "Calculez vos gains ou pertes Bitcoin nets de frais instantanément.",
    descPt: "Calcule seus lucros ou perdas com Bitcoin com dedução de taxas instantaneamente.",
    descIt: "Calcola i tuoi profitti o perdite nette con Bitcoin deducendo istantaneamente le commissioni di trading.",
    descNl: "Bereken direct je nettowinst of verlies op Bitcoin met aftrek van handelskosten en beurscommissies.",
    descPl: "Oblicz natychmiast swój zysk lub stratę netto na Bitcoinie z dokładnym potrąceniem prowizji giełdowych.",
    descTr: "Borsa komisyonları ve işlem ücretleri düşülmüş net Bitcoin kâr veya zararınızı (PnL) anında hesaplayın.",
    descSv: "Beräkna din nettovinst eller förlust (PnL) på Bitcoin med fullt avdrag för handels- och växlingsavgifter.",
    descRo: "Calculează profitul sau pierderea netă (PnL) pentru Bitcoin cu deducerea completă a comisioanelor de schimb.",
    descId: "Hitung laba bersih atau rugi (PnL) Bitcoin dengan pengurangan biaya perdagangan dan komisi exchange.",
    descRu: "Рассчитайте чистую прибыль или убыток (PnL) от торговли Bitcoin с полным вычетом биржевых комиссий.",
    descUk: "Розрахуйте чистий прибуток або збиток (PnL) від торгівлі Bitcoin з урахуванням біржових комісій та ROI.",
    descVi: "Tính toán lợi nhuận ròng, lỗ lãi (PnL) và tỷ suất hoàn vốn (ROI) giao dịch Bitcoin sau khi trừ toàn bộ phí sàn.",
    descJa: "取引所手数料、スプレッド、購入・売却価格を考慮したビットコインの純利益、損益（PnL）、投資収益率（ROI）を正確に計算。",
    icon: "💰",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "bitcoin-suik-gyesangi",
    nameKo: "비트코인 수익 계산기",
    descKo: "거래소 수수료(지정가/시장가), 매수가 및 매도가를 반영한 비트코인 순수익, 투자수익률(ROI), 손익(PnL)을 실시간으로 정밀 계산.",
    categoryKo: "계산기",
    zhSlug: "bitcoin-shouyi-jisuanqi",
    nameZh: "比特币收益计算器",
    descZh: "实时精确计算比特币交易净收益、投资回报率(ROI)及盈亏(PnL)，全额扣除交易所挂单/吃单手续费。",
    categoryZh: "计算器",
    arSlug: "hasibat-arbaha-bitcoin",
    nameAr: "حاسبة أرباح البيتكوين",
    descAr: "احسب صافي أرباح وخسائر تداول البيتكوين والعائد على الاستثمار بدقة بعد خصم عمولات ورسوم المنصات بالكامل.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "bitcoin-dca-calculator",
    esSlug: "calculadora-dca-bitcoin",
    deSlug: "bitcoin-sparplan-rechner",
    frSlug: "simulateur-dca-bitcoin",
    ptSlug: "simulador-dca-bitcoin",
    itSlug: "simulatore-dca-bitcoin",
    nlSlug: "bitcoin-dca-calculator",
    plSlug: "kalkulator-dca-bitcoin",
    trSlug: "bitcoin-dca-hesaplama",
    svSlug: "bitcoin-dca-kalkylator",
    roSlug: "calculator-dca-bitcoin",
    idSlug: "kalkulator-dca-bitcoin",
    ruSlug: "kalkulyator-dca-bitcoin",
    ukSlug: "kalkulyator-dca-bitcoin",
    viSlug: "may-tinh-dca-bitcoin",
    jaSlug: "bitcoin-dca-tsumitate-keisanki",
    nameEn: "Bitcoin DCA Calculator",
    nameEs: "Calculadora DCA Bitcoin",
    nameDe: "Bitcoin-Sparplan-Rechner (DCA)",
    nameFr: "Simulateur DCA Bitcoin",
    namePt: "Simulador DCA Bitcoin",
    nameIt: "Simulatore DCA Bitcoin",
    nameNl: "Bitcoin DCA Calculator",
    namePl: "Kalkulator DCA Bitcoin",
    nameTr: "Bitcoin DCA Hesaplama",
    nameSv: "Bitcoin DCA Kalkylator",
    nameRo: "Calculator DCA Bitcoin",
    nameId: "Kalkulator DCA Bitcoin",
    nameRu: "Калькулятор DCA Bitcoin",
    nameUk: "Калькулятор DCA Bitcoin",
    nameVi: "Máy Tính DCA Bitcoin",
    nameJa: "ビットコインDCA積立計算機",
    descEn: "Calculate DCA returns using real historical Bitcoin prices.",
    descEs: "Calcula el retorno de tu estrategia DCA con precios históricos reales de Bitcoin.",
    descDe: "Berechne deine Sparplan-Rendite mit echten historischen Bitcoin-Kursen.",
    descFr: "Simulez les rendements de votre stratégie DCA avec les cours historiques réels.",
    descPt: "Simule os retornos da sua estratégia DCA usando cotações históricas oficiais da Binance.",
    descIt: "Simula i rendimenti del piano di accumulo del capitale (PAC/DCA) in Bitcoin con dati storici ufficiali Binance.",
    descNl: "Simuleer periodieke Bitcoin-aankopen (Dollar Cost Averaging) met officiële historische koersdata.",
    descPl: "Symuluj regularne zakupy Bitcoina (Dollar Cost Averaging) z oficjalnymi danymi historycznymi Binance.",
    descTr: "Düzenli Bitcoin birikimi (Dolar Maliyet Ortalaması - DCA) stratejinizi geçmiş piyasa verileriyle simüle edin.",
    descSv: "Simulera en regelbunden sparstrategi (Dollar Cost Averaging - DCA) i Bitcoin med historisk kursdata.",
    descRo: "Simulează o strategie de acumulare recurentă (Dollar Cost Averaging - DCA) în Bitcoin folosind date istorice reale.",
    descId: "Simulasikan strategi nabung rutin (Dollar Cost Averaging - DCA) Bitcoin menggunakan data harga historis riil.",
    descRu: "Симуляция стратегии регулярных накоплений (Dollar Cost Averaging - DCA) в Bitcoin на основе реальных исторических цен.",
    descUk: "Симуляція стратегії регулярного інвестування (DCA) у Bitcoin на основі офіційних історичних цін.",
    descVi: "Mô phỏng chiến lược tích lũy định kỳ (Dollar Cost Averaging - DCA) Bitcoin dựa trên dữ liệu giá lịch sử thực tế.",
    descJa: "過去の公式価格データに基づき、ビットコインの定期定額積立（ドルコスト平均法）の実績と一括投資との比較をシミュレーション。",
    icon: "📅",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "bitcoin-dca-jeoknip-gyesangi",
    nameKo: "비트코인 DCA 적립식 투자 계산기",
    descKo: "바이낸스 공식 과거 실적 데이터를 기반으로 정기 적립식 투자(DCA)의 성과와 일시불 거치식 투자의 수익률을 실시간 비교 시뮬레이션.",
    categoryKo: "계산기",
    zhSlug: "bitcoin-dca-dingtou-jisuanqi",
    nameZh: "比特币DCA定投收益计算器",
    descZh: "基于历史真实行情，模拟定期定额投资(DCA)与一次性梭哈买入的收益率对比，制定最优建仓策略。",
    categoryZh: "计算器",
    arSlug: "hasibat-dca-bitcoin",
    nameAr: "حاسبة الاستثمار الدوري DCA في البيتكوين",
    descAr: "حاكي استراتيجية الاستثمار بمبالغ دورية ثابتة (DCA) وقارنها بالاستثمار دفعة واحدة بناءً على بيانات بينانس التاريخية.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "satoshi-converter",
    esSlug: "convertidor-satoshi",
    deSlug: "satoshi-in-euro-rechner",
    frSlug: "convertisseur-satoshi-euro",
    ptSlug: "conversor-satoshi-real",
    itSlug: "convertitore-satoshi-euro",
    nlSlug: "satoshi-naar-euro-converter",
    plSlug: "przelicznik-satoshi-na-pln",
    trSlug: "satoshi-tl-cevirici",
    svSlug: "satoshi-sek-omvandlare",
    roSlug: "convertor-satoshi-ron",
    idSlug: "konverter-satoshi-rupiah",
    ruSlug: "konverter-satoshi-v-rubli",
    ukSlug: "konverter-satoshi-u-gryvni",
    viSlug: "bo-chuyen-doi-satoshi-sang-vnd",
    jaSlug: "satoshi-jpy-hankan-keisanki",
    nameEn: "Satoshi Converter",
    nameEs: "Convertidor de Satoshi",
    nameDe: "Satoshi in Euro Rechner",
    nameFr: "Convertisseur Satoshi en Euro",
    namePt: "Conversor Satoshi em Real e Dólar",
    nameIt: "Convertitore Satoshi in Euro e Dollari",
    nameNl: "Satoshi naar Euro Converter",
    namePl: "Przelicznik Satoshi na PLN i USD",
    nameTr: "Satoshi TL ve Dolar Çevirici",
    nameSv: "Satoshi till SEK Omvandlare",
    nameRo: "Convertor Satoshi în RON",
    nameId: "Konverter Satoshi ke Rupiah",
    nameRu: "Конвертер Сатоши в Рубли",
    nameUk: "Конвертер Сатоші в Гривні",
    nameVi: "Bộ Chuyển Đổi Satoshi sang VND",
    nameJa: "Satoshi・日本円（JPY）換算機",
    descEn: "Convert Satoshis to BTC, USD, EUR, and other currencies in real time.",
    descEs: "Convierte Satoshis a BTC, USD, EUR y otras monedas en tiempo real.",
    descDe: "Rechne Satoshis in BTC, EUR, USD und andere Währungen live um.",
    descFr: "Convertissez instantanément vos Satoshis en BTC, EUR, USD et devises mondiales.",
    descPt: "Converta Satoshis em Real (BRL), Dólar (USD), Euro (EUR) e BTC em tempo real.",
    descIt: "Converti Satoshi in Euro (EUR), Dollari (USD) e Bitcoin (BTC) con quotazioni di mercato in tempo reale.",
    descNl: "Reken direct Satoshi om naar Euro (EUR), Dollar (USD) en Bitcoin (BTC) met actuele live wisselkoersen.",
    descPl: "Przeliczaj Satoshi na Złote (PLN), Dolary (USD) i Bitcoin (BTC) po kursach rynkowych w czasie rzeczywistym.",
    descTr: "Satoshi birimini Türk Lirası (TRY), Dolar (USD) ve Bitcoin'e (BTC) anlık piyasa kurlarıyla çevirin.",
    descSv: "Omvandla Satoshi till Svenska kronor (SEK), USD och Bitcoin (BTC) med realtidskurser och enhetstabell.",
    descRo: "Convertește instantaneu Satoshi în Lei românești (RON), USD și Bitcoin (BTC) cu rate de schimb în timp real.",
    descId: "Konversi Satoshi ke Rupiah (IDR), USD, dan Bitcoin (BTC) secara instan dengan kurs live dan tabel unit.",
    descRu: "Мгновенный конвертер Сатоши в Рубли (RUB), Доллары (USD) и Bitcoin (BTC) с живыми курсами и таблицей единиц.",
    descUk: "Миттєвий конвертер Сатоші в Гривні (UAH), Долари (USD) та Bitcoin (BTC) з курсами у реальному часі.",
    descVi: "Chuyển đổi tức thì giữa Satoshi, Bitcoin, USD và Việt Nam Đồng (VND) theo tỷ giá thời gian thực.",
    descJa: "Satoshi（サトシ）、BTC、米ドル（USD）、日本円（JPY）をリアルタイムの市場レートで瞬時に相互換算。",
    icon: "₿",
    category: "converters",
    categoryEs: "Conversores",
    categoryDe: "Umrechner",
    categoryFr: "Convertisseurs",
    categoryPt: "Conversores",
    categoryIt: "Convertitori",
    categoryNl: "Converters",
    categoryPl: "Konwertery",
    categoryTr: "Dönüştürücüler",
    categorySv: "Omvandlare",
    categoryRo: "Convertoare",
    categoryId: "Konverter",
    categoryRu: "Конвертеры",
    categoryUk: "Конвертери",
    categoryVi: "Bộ chuyển đổi",
    categoryJa: "換算ツール",
    koSlug: "satoshi-krw-byeonhwan-gyesangi",
    nameKo: "사토시·원화(KRW) 변환기",
    descKo: "사토시(Satoshi), 비트코인(BTC), 원화(KRW), 미국 달러(USD)를 실시간 시장 환율로 상호 즉시 변환.",
    categoryKo: "단위 변환",
    zhSlug: "satoshi-huansuanqi",
    nameZh: "聪(Satoshi)换算器",
    descZh: "聪(Satoshi)、比特币(BTC)、人民币(CNY)、港币(HKD)与美元(USD)实时市场汇率双向即时换算。",
    categoryZh: "换算工具",
    arSlug: "muhawwil-satoshi",
    nameAr: "محول الساتوشي إلى عملات",
    descAr: "تحويل فوري ودقيق بين الساتوشي (Satoshi) والبيتكوين (BTC) والدولار والدرهم الإماراتي والريال السعودي والعملات العالمية.",
    categoryAr: "محولات العملات",
  },
  {
    enSlug: "fear-greed-index",
    esSlug: "indice-miedo-codicia-bitcoin",
    deSlug: "bitcoin-fear-and-greed-index",
    frSlug: "indice-peur-avidite-bitcoin",
    ptSlug: "indice-medo-ganancia-bitcoin",
    itSlug: "indice-paura-avidita-bitcoin",
    nlSlug: "bitcoin-fear-greed-index",
    plSlug: "indeks-strachu-i-chciwosci-bitcoin",
    trSlug: "bitcoin-korku-ve-acgozluluk-endeksi",
    svSlug: "bitcoin-fear-greed-index",
    roSlug: "indice-frica-lacomie-bitcoin",
    idSlug: "indeks-fear-greed-bitcoin",
    ruSlug: "indeks-straha-i-zhadnosti-bitcoin",
    ukSlug: "indeks-strakhu-ta-zhadibnosti-bitcoin",
    viSlug: "chi-so-so-hai-va-tham-lam-bitcoin",
    jaSlug: "bitcoin-kyoufu-gouyoku-shisuu",
    nameEn: "Fear & Greed Index",
    nameEs: "Índice de Miedo y Codicia Bitcoin",
    nameDe: "Bitcoin Fear & Greed Index",
    nameFr: "Indice de Peur et Avidité Bitcoin",
    namePt: "Índice de Medo e Ganância Bitcoin",
    nameIt: "Indice Paura e Avidità Bitcoin",
    nameNl: "Bitcoin Fear & Greed Index",
    namePl: "Indeks Strachu i Chciwości Bitcoin",
    nameTr: "Bitcoin Korku ve Açgözlülük Endeksi",
    nameSv: "Bitcoin Fear & Greed Index",
    nameRo: "Indice Frică și Lăcomie Bitcoin",
    nameId: "Indeks Fear & Greed Bitcoin",
    nameRu: "Индекс Страха и Жадности Bitcoin",
    nameUk: "Індекс Страху та Жадібності Bitcoin",
    nameVi: "Chỉ Số Sợ Hãi & Tham Lam Bitcoin",
    nameJa: "ビットコイン恐怖・強欲指数",
    descEn: "Live Bitcoin market sentiment gauge with 30-day historical data.",
    descEs: "Medidor en vivo del sentimiento del mercado de Bitcoin con historial de 30 días.",
    descDe: "Live-Stimmungsbarometer für den Bitcoin-Markt mit 30-Tage-Historie.",
    descFr: "Baromètre en direct du sentiment du marché Bitcoin avec historique sur 30 jours.",
    descPt: "Medidor em tempo real do sentimento de mercado com histórico completo de 30 dias.",
    descIt: "Misuratore in tempo reale del sentiment di mercato crypto con grafico storico completo a 30 giorni.",
    descNl: "Bekijk het huidige marktsentiment voor Bitcoin met 30-daagse historische grafiek en koopzones.",
    descPl: "Sprawdź aktualny sentyment rynku Bitcoina z 30-dniowym wykresem historycznym i strefami akumulacji.",
    descTr: "Bitcoin piyasa duyarlılığını ve yatırımcı psikolojisini 30 günlük geçmiş grafik ve alım bölgeleriyle inceleyin.",
    descSv: "Följ kryptomarknadens psykologi och sentiment med ett uppdaterat 30-dagars historiskt diagram och köpnivåer.",
    descRo: "Urmărește psihologia pieței crypto cu date istorice pe 30 de zile și niveluri optime de cumpărare.",
    descId: "Pantau psikologi dan sentimen pasar kripto hari ini dengan grafik riwayat 30 hari dan level beli strategis.",
    descRu: "Отслеживайте настроения крипторынка сегодня с 30-дневным историческим графиком и уровнями для покупки.",
    descUk: "Відстежуйте щоденний індекс страху та жадібності крипторинку з історичним графіком та сигналами купівлі.",
    descVi: "Theo dõi tâm lý thị trường tiền mã hóa hàng ngày với biểu đồ lịch sử 30 ngày và tín hiệu gom hàng khi cực kỳ sợ hãi.",
    descJa: "暗号資産市場の心理状態（センチメント）を0〜100で測定。30日間の推移履歴と歴史的な買い場シグナルを表示。",
    icon: "😱",
    category: "market",
    categoryEs: "Mercado",
    categoryDe: "Markt",
    categoryFr: "Marché",
    categoryPt: "Mercado",
    categoryIt: "Mercato",
    categoryNl: "Markt",
    categoryPl: "Rynek",
    categoryTr: "Piyasa",
    categorySv: "Marknad",
    categoryRo: "Piață",
    categoryId: "Pasar",
    categoryRu: "Рынок",
    categoryUk: "Ринок",
    categoryVi: "Thị trường",
    categoryJa: "市場指標",
    koSlug: "bitcoin-gongpo-tamyok-jisu",
    nameKo: "비트코인 공포·탐욕 지수",
    descKo: "변동성, 시장 거래량, SNS 심리를 반영한 암호화폐 시장 감정 지수(0-100)와 30일간의 추세 및 과거 저점 매수 신호 제공.",
    categoryKo: "시장 & 시세",
    zhSlug: "konghuang-tanlan-zhishu",
    nameZh: "比特币恐慌与贪婪指数",
    descZh: "基于波动率、市场成交量及社交情绪的多维度加密市场情绪指数(0-100)，提供历史底部反弹信号。",
    categoryZh: "市场行情",
    arSlug: "muashir-al-khawf-wal-tamaa-bitcoin",
    nameAr: "مؤشر الخوف والجشع للبيتكوين",
    descAr: "تحليل مباشر لمشاعر ونفسية سوق العملات المشفرة مع بيانات تاريخية وتحديد مناطق الشراء عند الخوف الشديد.",
    categoryAr: "السوق والأسعار",
  },
  {
    enSlug: "bitcoin-halving-countdown",
    esSlug: "cuenta-regresiva-halving-bitcoin",
    deSlug: "bitcoin-halving-countdown",
    frSlug: "compte-a-rebours-halving-bitcoin",
    ptSlug: "contagem-regressiva-halving-bitcoin",
    itSlug: "conto-alla-rovescia-halving-bitcoin",
    nlSlug: "bitcoin-halving-countdown",
    plSlug: "odliczanie-do-halvingu-bitcoin",
    trSlug: "bitcoin-halving-geri-sayim",
    svSlug: "bitcoin-halvering-nedrakning",
    roSlug: "numaratoare-inversa-halving-bitcoin",
    idSlug: "hitung-mundur-halving-bitcoin",
    ruSlug: "obratnyj-otschet-halving-bitcoin",
    ukSlug: "vidlik-do-khalvingu-bitcoin",
    viSlug: "dem-nguoc-bitcoin-halving",
    jaSlug: "bitcoin-hangenki-kauntodaun",
    nameEn: "Bitcoin Halving Countdown",
    nameEs: "Cuenta Regresiva Halving Bitcoin",
    nameDe: "Bitcoin-Halving-Countdown",
    nameFr: "Compte à Rebours Halving Bitcoin",
    namePt: "Contagem Regressiva Halving Bitcoin",
    nameIt: "Conto alla Rovescia Halving Bitcoin",
    nameNl: "Bitcoin Halving Countdown",
    namePl: "Odliczanie do Halvingu Bitcoin",
    nameTr: "Bitcoin Halving Geri Sayım",
    nameSv: "Bitcoin Halvering Nedräkning",
    nameRo: "Numărătoare Inversă Halving Bitcoin",
    nameId: "Hitung Mundur Halving Bitcoin",
    nameRu: "Обратный Отсчет до Халвинга Bitcoin",
    nameUk: "Зворотний Відлік до Халвінгу Bitcoin",
    nameVi: "Đếm Ngược Bitcoin Halving",
    nameJa: "ビットコイン半減期カウントダウン",
    descEn: "Live countdown timer to the 5th Bitcoin halving with cycle statistics.",
    descEs: "Contador en tiempo real para el 5º halving de Bitcoin con estadísticas históricas.",
    descDe: "Live-Countdown bis zum 5. Bitcoin-Halving mit historischen Zyklusdaten.",
    descFr: "Compte à rebours en temps réel vers le 5ème halving Bitcoin avec statistiques de cycles.",
    descPt: "Contagem regressiva ao vivo para o 5º halving do Bitcoin em 2028 com estatísticas de ciclos.",
    descIt: "Conto alla rovescia in diretta per il 5º halving di Bitcoin del 2028 con statistiche di ciclo.",
    descNl: "Live aftelklok naar de 5e Bitcoin halving in 2028 met historische blokbeloningen en cyclusstatistieken.",
    descPl: "Zegar na żywo odliczający czas do 5. halvingu Bitcoina w 2028 roku ze statystykami bloków.",
    descTr: "2028 yılındaki 5. Bitcoin blok ödülü yarılanmasına (halving) kalan süreyi canlı blok verileriyle takip edin.",
    descSv: "Följ nedräkningen till Bitcoins 5:e blockhalvering 2028 i realtid via live blockchain-data.",
    descRo: "Urmărește în direct numărătoarea inversă până la a 5-a înjumătățire a recompenselor Bitcoin din 2028.",
    descId: "Pantau hitung mundur live menuju Bitcoin halving ke-5 tahun 2028 berdasarkan data blockchain waktu nyata.",
    descRu: "Таймер обратного отсчета в реальном времени до 5-го халвинга Bitcoin в 2028 году на основе данных блокчейна.",
    descUk: "Таймер зворотного відліку в реальному часі до 5-го халвінгу Bitcoin у 2028 році з оцінкою блоку та нагороди.",
    descVi: "Đồng hồ đếm ngược trực tiếp đến đợt Bitcoin Halving lần thứ 5 vào năm 2028 với số khối còn lại và phần thưởng khối.",
    descJa: "2028年の第5回ビットコイン半減期までの残り日数、推定ブロック高、マイニング報酬減少のリアルタイムカウントダウン。",
    icon: "⏰",
    category: "market",
    categoryEs: "Mercado",
    categoryDe: "Markt",
    categoryFr: "Marché",
    categoryPt: "Mercado",
    categoryIt: "Mercato",
    categoryNl: "Markt",
    categoryPl: "Rynek",
    categoryTr: "Piyasa",
    categorySv: "Marknad",
    categoryRo: "Piață",
    categoryId: "Pasar",
    categoryRu: "Рынок",
    categoryUk: "Ринок",
    categoryVi: "Thị trường",
    categoryJa: "市場指標",
    koSlug: "bitcoin-ban-gamgi-kaunteudaun",
    nameKo: "비트코인 반감기 카운트다운",
    descKo: "2028년 제5차 비트코인 반감기까지의 잔여 일수, 실시간 블록 높이, 채굴 보상 감소(3.125→1.5625 BTC) 실시간 타이머.",
    categoryKo: "시장 & 시세",
    zhSlug: "bitcoin-jianban-daojishi",
    nameZh: "比特币减半倒计时",
    descZh: "2028年第5次比特币减半实时倒计时、当前区块高度及区块奖励下调(3.125降至1.5625 BTC)全景监控。",
    categoryZh: "市场行情",
    arSlug: "al-add-al-tanazuli-li-tansif-bitcoin",
    nameAr: "العد التنازلي لتنصيف البيتكوين",
    descAr: "عداد تنازلي مباشر لحدث تنصيف البيتكوين القادم في 2028 ومتابعة ارتفاع البلوك ومكافأة التعدين المنخفضة.",
    categoryAr: "السوق والأسعار",
  },
  {
    enSlug: "mining-profitability-calculator",
    esSlug: "calculadora-rentabilidad-mineria-bitcoin",
    deSlug: "bitcoin-mining-rechner",
    frSlug: "calculateur-rentabilite-minage-bitcoin",
    ptSlug: "calculadora-rentabilidade-mineracao-bitcoin",
    itSlug: "calcolatore-redditivita-mining-bitcoin",
    nlSlug: "bitcoin-mining-calculator",
    plSlug: "kalkulator-oplacalnosci-kopania-bitcoin",
    trSlug: "bitcoin-madencilik-gelir-hesaplama",
    svSlug: "bitcoin-mining-lonsamhet-kalkylator",
    roSlug: "calculator-profitabilitate-mining-bitcoin",
    idSlug: "kalkulator-profit-mining-bitcoin",
    ruSlug: "kalkulyator-dohodnosti-majninga-bitcoin",
    ukSlug: "kalkulyator-prybutkovosti-mayningu-bitcoin",
    viSlug: "may-tinh-loi-nhuan-dao-bitcoin",
    jaSlug: "bitcoin-mainingu-shuueki-keisanki",
    nameEn: "Mining Profitability Calculator",
    nameEs: "Calculadora de Minería Bitcoin",
    nameDe: "Bitcoin-Mining-Rechner",
    nameFr: "Calculateur de Rentabilité Minage Bitcoin",
    namePt: "Calculadora de Mineração Bitcoin",
    nameIt: "Calcolatore Mining Bitcoin",
    nameNl: "Bitcoin Mining Winstgevendheid",
    namePl: "Kalkulator Kopania Bitcoin (Mining)",
    nameTr: "Bitcoin Madencilik Kârlılık Hesaplama",
    nameSv: "Bitcoin Mining Lönsamhet Kalkylator",
    nameRo: "Calculator Profitabilitate Mining Bitcoin",
    nameId: "Kalkulator Profitabilitas Mining Bitcoin",
    nameRu: "Калькулятор Доходности Майнинга Bitcoin",
    nameUk: "Калькулятор Прибутковості Майнінгу Bitcoin",
    nameVi: "Máy Tính Lợi Nhuận Đào Bitcoin",
    nameJa: "ビットコインマイニング収益性計算機",
    descEn: "Estimate Bitcoin mining profits based on hashrate, power, and ASIC cost.",
    descEs: "Calcula la rentabilidad de minar Bitcoin según tu hashrate, consumo y costo eléctrico.",
    descDe: "Ermittle deinen Mining-Gewinn anhand von Hashrate, Stromkosten und Hardware.",
    descFr: "Estimez vos gains de minage Bitcoin selon votre hashrate, électricité et matériel ASIC.",
    descPt: "Estime seus lucros de mineração de Bitcoin com hashrate, consumo elétrico e hardware ASIC.",
    descIt: "Stima i tuoi guadagni dal mining di Bitcoin in base all'hashrate, al costo elettrico in kWh e all'hardware ASIC.",
    descNl: "Bereken je mining-opbrengsten op basis van hashrate, stroomkosten per kWh en ASIC-hardware.",
    descPl: "Oblicz opłacalność wydobycia Bitcoina na podstawie hashrate'u, ceny prądu w kWh i sprzętu ASIC.",
    descTr: "ASIC cihazı, hashrate ve elektrik maliyetine (kWh) göre günlük ve aylık net madencilik kazancınızı hesaplayın.",
    descSv: "Beräkna daglig och månatlig nettovinst från ASIC-mining baserat på hashrate och elkostnad (kr/kWh).",
    descRo: "Calculează veniturile și profitul net din mineritul ASIC în funcție de hashrate și costul energiei electrice (RON/kWh).",
    descId: "Hitung pendapatan dan laba bersih harian dari mining ASIC berdasarkan hashrate dan tarif listrik (Rp/kWh).",
    descRu: "Рассчитайте доход и чистую прибыль майнинга на ASIC с учетом хешрейта, мощности и тарифа на электроэнергию (руб/кВт⋅ч).",
    descUk: "Розрахуйте дохід та чистий прибуток майнінгу на ASIC з урахуванням хешрейту, потужності та тарифу на електроенергію.",
    descVi: "Tính toán doanh thu và lợi nhuận ròng của máy đào ASIC dựa trên hashrate, điện năng tiêu thụ và giá điện.",
    descJa: "ハッシュレート、消費電力、電気料金（円/kWh）、ASIC機器費用から採掘収益と損益分岐点を正確に試算。",
    icon: "⛏️",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "bitcoin-chaegul-suikseong-gyesangi",
    nameKo: "비트코인 채굴 수익성 계산기",
    descKo: "해시레이트, 소비 전력(W), 전기요금(kWh당 원화/달러), ASIC 장비 비용을 바탕으로 채굴 순이익과 손익분기점을 정밀 계산.",
    categoryKo: "계산기",
    zhSlug: "bitcoin-wakuang-shouyi-jisuanqi",
    nameZh: "比特币挖矿收益计算器",
    descZh: "输入算力、功耗(W)、电价(kWh)与ASIC矿机成本，实时测算每日挖矿净利润、回本周期及关机币价。",
    categoryZh: "计算器",
    arSlug: "hasibat-ribhiyat-tadeen-bitcoin",
    nameAr: "حاسبة ربحية تعدين البيتكوين",
    descAr: "احسب صافي أرباح تعدين البيتكوين اليومية وفترة استرداد رأس المال وفقاً لقوة الهاش واستهلاك الكهرباء وتكلفة الكيلوواط.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "crypto-roi-calculator",
    esSlug: "calculadora-roi-criptomonedas",
    deSlug: "krypto-rendite-rechner",
    frSlug: "calculateur-roi-crypto",
    ptSlug: "calculadora-roi-criptomoedas",
    itSlug: "calcolatore-roi-criptovalute",
    nlSlug: "crypto-roi-calculator",
    plSlug: "kalkulator-roi-kryptowaluty",
    trSlug: "kripto-roi-hesaplama",
    svSlug: "krypto-roi-kalkylator",
    roSlug: "calculator-roi-crypto",
    idSlug: "kalkulator-roi-kripto",
    ruSlug: "kalkulyator-roi-kriptovalyut",
    ukSlug: "kalkulyator-roi-kryptovalyut",
    viSlug: "may-tinh-roi-crypto",
    jaSlug: "angoushisan-roi-keisanki",
    nameEn: "Crypto ROI Calculator",
    nameEs: "Calculadora ROI Criptomonedas",
    nameDe: "Krypto-Rendite-Rechner (ROI)",
    nameFr: "Calculateur ROI Crypto",
    namePt: "Calculadora ROI Criptomoedas",
    nameIt: "Calcolatore ROI Criptovalute",
    nameNl: "Crypto ROI Calculator",
    namePl: "Kalkulator ROI Kryptowalut",
    nameTr: "Kripto Para ROI Hesaplama",
    nameSv: "Krypto ROI Kalkylator",
    nameRo: "Calculator ROI Crypto",
    nameId: "Kalkulator ROI Kripto",
    nameRu: "Калькулятор ROI Криптовалют",
    nameUk: "Калькулятор ROI Криптовалют",
    nameVi: "Máy Tính ROI Crypto",
    nameJa: "暗号資産ROI（投資収益率）計算機",
    descEn: "Calculate your Return on Investment and multiple for any crypto trade.",
    descEs: "Calcula tu retorno sobre la inversión (ROI) y múltiplo en cualquier operación cripto.",
    descDe: "Berechne deinen Return on Investment (ROI) und Multiplikator für jeden Trade.",
    descFr: "Calculez votre retour sur investissement (ROI) et multiple sur n'importe quel trade.",
    descPt: "Calcule seu retorno sobre investimento (ROI) e múltiplo de lucro para qualquer trade cripto.",
    descIt: "Calcola il ritorno sull'investimento (ROI), il moltiplicatore di profitto (es. 5x, 10x) e il rendimento netto.",
    descNl: "Bereken je Return on Investment (ROI), winstmultiplier (bijv. 5x, 10x) en nettorendement op crypto.",
    descPl: "Oblicz procentowy zwrot z inwestycji (ROI), mnożnik zysku (np. 5x, 10x) oraz zysk netto z tradingu.",
    descTr: "Yatırım getiri oranınızı (ROI), kâr çarpanınızı (ör. 5x, 10x) ve komisyonlar sonrası net kazancınızı hesaplayın.",
    descSv: "Beräkna din avkastning på investeringen (ROI), vinstmultipel (t.ex. 2x, 5x, 10x) och nettovinst efter avgifter.",
    descRo: "Calculează randamentul investiției (ROI), profitul net și multiplicatorul de capital pentru tranzacțiile tale crypto.",
    descId: "Hitung return on investment (ROI), laba bersih setelah biaya, dan kelipatan modal untuk transaksi kripto Anda.",
    descRu: "Рассчитайте окупаемость инвестиций (ROI), чистую прибыль после комиссий и мультипликатор капитала ваших сделок.",
    descUk: "Розрахуйте рентабельність інвестицій (ROI), чистий прибуток після комісій та мультиплікатор капіталу.",
    descVi: "Tính toán tỷ suất lợi nhuận đầu tư (ROI), lợi nhuận ròng sau phí và hệ số nhân vốn cho các giao dịch crypto.",
    descJa: "売買手数料を差し引いた実質投資収益率（ROI）、資本倍率、純利益を瞬時に算出するトレーダー向け計算ツール。",
    icon: "📈",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "crypto-roi-suikryul-gyesangi",
    nameKo: "암호화폐 ROI(투자수익률) 계산기",
    descKo: "매수·매도 거래 수수료를 차감한 실질 투자수익률(ROI), 자본 배수, 순이익을 한눈에 산출하는 투자자 필수 도구.",
    categoryKo: "계산기",
    zhSlug: "crypto-roi-touzi-huibaolv-jisuanqi",
    nameZh: "加密货币ROI投资回报率计算器",
    descZh: "扣除买卖双向交易手续费，一键测算真实投资净收益率(ROI)、资本倍数及净利润。",
    categoryZh: "计算器",
    arSlug: "hasibat-al-aid-ala-al-istithmar-roi",
    nameAr: "حاسبة العائد على الاستثمار في العملات الرقمية",
    descAr: "احسب النسبة المئوية للعائد على الاستثمار ومضاعف رأس المال والأرباح الصافية بعد خصم عمولات البيع والشراء.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "crypto-tax-estimator",
    esSlug: "calculadora-impuestos-criptomonedas",
    deSlug: "krypto-steuerrechner",
    frSlug: "calculateur-impot-crypto",
    ptSlug: "calculadora-imposto-criptomoedas-brasil",
    itSlug: "calcolatore-tasse-criptovalute-italia",
    nlSlug: "crypto-belasting-calculator-nederland",
    plSlug: "kalkulator-podatku-od-kryptowalut-polska",
    trSlug: "kripto-para-vergi-hesaplama-turkiye",
    svSlug: "krypto-skatt-kalkylator-sverige",
    roSlug: "calculator-impozit-crypto-romania",
    idSlug: "kalkulator-pajak-kripto-indonesia",
    ruSlug: "kalkulyator-naloga-na-kriptovalyutu-ndfl",
    ukSlug: "kalkulyator-podatkiv-na-kryptovalyutu",
    viSlug: "may-tinh-thue-crypto",
    jaSlug: "angoushisan-zeikin-keisanki",
    nameEn: "Crypto Tax Estimator",
    nameEs: "Calculadora de Impuestos Criptomonedas",
    nameDe: "Krypto-Steuerrechner Deutschland",
    nameFr: "Calculateur Impôt Crypto (Flat Tax)",
    namePt: "Calculadora de Imposto Cripto (IRRF)",
    nameIt: "Calcolatore Tasse Criptovalute (Italia)",
    nameNl: "Crypto Belasting Calculator (Box 3)",
    namePl: "Kalkulator Podatku od Kryptowalut (PIT-38)",
    nameTr: "Kripto Para Vergi Hesaplama (Türkiye)",
    nameSv: "Krypto Skatt Kalkylator (Sverige)",
    nameRo: "Calculator Impozit Crypto România",
    nameId: "Kalkulator Pajak Kripto Indonesia",
    nameRu: "Калькулятор Налога на Криптовалюту (НДФЛ)",
    nameUk: "Калькулятор Податків на Криптовалюту",
    nameVi: "Máy Tính Thuế Crypto",
    nameJa: "暗号資産・仮想通貨税金計算機",
    descEn: "Estimate capital gains tax liabilities on short and long-term crypto trades.",
    descEs: "Estima tus impuestos sobre ganancias de capital en operaciones cripto a corto y largo plazo.",
    descDe: "Schätze deine Kapitalertragsteuer und Haltefristen (§ 23 EStG) für Krypto-Gewinne.",
    descFr: "Estimez vos impôts sur les plus-values crypto (Flat Tax 30%, court et long terme).",
    descPt: "Estime o imposto de renda sobre ganhos de capital em criptomoedas no Brasil (isenção R$ 35k e alíquotas).",
    descIt: "Stima l'imposta sulle plusvalenze da criptovalute in Italia (imposta sostitutiva 26% e franchigia 2.000€).",
    descNl: "Schat je crypto vermogensrendementsheffing in Nederland (Box 3 heffingvrij vermogen en peildatum 1 januari).",
    descPl: "Oszacuj podatek dochodowy od zysków kapitałowych z kryptowalut w Polsce (stawka 19% PIT-38 i koszty uzyskania przychodu).",
    descTr: "Türkiye kripto varlık düzenlemeleri kapsamında alım-satım ve kazançlar için vergi yükümlülüklerinizi öngörün.",
    descSv: "Uppskatta din kapitalvinstskatt för kryptovalutor enligt Skatteverkets 30 % schablonregler.",
    descRo: "Estimează impozitul pe venit (10%) și contribuția CASS pentru câștigurile din criptomonede conform Codului Fiscal.",
    descId: "Estimasi PPh final (0,1% atau 0,2%) dan PPN transaksi kripto sesuai peraturan Bappebti dan Ditjen Pajak.",
    descRu: "Оценка НДФЛ (13% / 15%) от дохода с операций с криптовалютой в соответствии с налоговым законодательством.",
    descUk: "Оцінка податкових зобов'язань на доходи від операцій з криптовалютою згідно з актуальним законодавством.",
    descVi: "Ước tính nghĩa vụ thuế thu nhập từ các giao dịch mua bán và chuyển nhượng tài sản tiền mã hóa.",
    descJa: "暗号資産の売買、交換で発生する確定申告用の雑所得および譲渡益税の概算額をシミュレーション。",
    icon: "🧾",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "crypto-segeum-gyesangi",
    nameKo: "가상자산 세금 계산기",
    descKo: "가상자산 양도차익, 소득세율, 기본공제액을 반영한 예상 납부 세액 및 절세 전략 시뮬레이터.",
    categoryKo: "계산기",
    zhSlug: "crypto-ziben-lide-shui-jisuanqi",
    nameZh: "加密货币资本利得税估算器",
    descZh: "测算加密资产交易收益、资本利得税率与合理节税策略模拟，支持主流司法管辖区税费估算。",
    categoryZh: "计算器",
    arSlug: "hasibat-daraib-al-umlat-al-raqamiyah",
    nameAr: "حاسبة ضرائب العملات الرقمية",
    descAr: "تقدير الأرباح الرأسمالية والالتزامات الضريبية لتداولات العملات المشفرة وفق القوانين الإقليمية واستراتيجيات تخفيض الضريبة.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "what-if-i-bought-bitcoin",
    esSlug: "que-hubiera-pasado-si-compraba-bitcoin",
    deSlug: "was-waere-wenn-bitcoin-rechner",
    frSlug: "si-javais-achete-du-bitcoin",
    ptSlug: "e-se-eu-tivesse-comprado-bitcoin",
    itSlug: "e-se-avessi-comprato-bitcoin",
    nlSlug: "wat-als-ik-bitcoin-had-gekocht",
    plSlug: "co-gdybym-kupil-bitcoin",
    trSlug: "gecmiste-bitcoin-alsaydim",
    svSlug: "om-jag-hade-kopt-bitcoin",
    roSlug: "daca-as-fi-cumparat-bitcoin",
    idSlug: "bagaimana-jika-beli-bitcoin-dulu",
    ruSlug: "chto-esli-by-ya-kupil-bitcoin-ranshe",
    ukSlug: "shcho-yakby-ya-kupyv-bitcoin-ranishe",
    viSlug: "neu-toi-mua-bitcoin-som-hon",
    jaSlug: "moshimo-ano-toki-bitcoin-o-kattara",
    nameEn: "What If I Bought Bitcoin",
    nameEs: "¿Qué Hubiera Pasado Si Compraba Bitcoin?",
    nameDe: "Was wäre wenn ich Bitcoin gekauft hätte",
    nameFr: "Et si j'avais acheté du Bitcoin ?",
    namePt: "E Se Eu Tivesse Comprado Bitcoin?",
    nameIt: "E Se Avessi Comprato Bitcoin?",
    nameNl: "Wat Als Ik Eerder Bitcoin Had Gekocht?",
    namePl: "Co Gdybym Kupił Bitcoin Wcześniej?",
    nameTr: "Geçmişte Bitcoin Alsaydım Ne Kadar Ederdi?",
    nameSv: "Om Jag Hade Köpt Bitcoin Då?",
    nameRo: "Dacă aș fi Cumpărat Bitcoin",
    nameId: "Bagaimana Jika Beli Bitcoin Dulu?",
    nameRu: "Что Если бы я Купил Bitcoin Раньше?",
    nameUk: "Що Якби я Купив Bitcoin Раніше?",
    nameVi: "Nếu Tôi Đã Mua Bitcoin Sớm Hơn?",
    nameJa: "もしも過去にビットコインを買っていたら？",
    descEn: "See how much a past Bitcoin purchase would be worth today.",
    descEs: "Descubre cuánto valdría hoy una compra pasada de Bitcoin.",
    descDe: "Sieh, was eine historische Investition in Bitcoin heute in Euro wert wäre.",
    descFr: "Découvrez combien vaudrait aujourd'hui un achat historique de Bitcoin en euros.",
    descPt: "Descubra quanto valeria hoje um investimento no passado em Bitcoin.",
    descIt: "Scopri quanto varrebbe oggi un investimento passato in Bitcoin tra il 2011 e il 2024 con dati storici reali.",
    descNl: "Ontdek wat een investering van €100 of €1.000 in Bitcoin tussen 2011 en 2024 vandaag waard zou zijn.",
    descPl: "Sprawdź, ile warta byłaby dziś inwestycja 500 zł lub 1000 zł w Bitcoin dokonana w latach 2011–2024.",
    descTr: "2011–2024 yılları arasında Bitcoin'e 1.000 TL veya 100 $ yatırmış olsaydınız bugünkü değerini görün.",
    descSv: "Se hur mycket 1 000 kr eller 10 000 kr investerat i Bitcoin mellan 2011 och 2024 skulle vara värt idag.",
    descRo: "Vezi ce valoare ar avea astăzi o investiție istorică de 100 $ sau 1.000 $ în Bitcoin din 2010 până în prezent.",
    descId: "Lihat berapa nilai investasi Rp 1 juta atau Vezi ce valoare ar avea astăzi o investiție istorică de 100 $ sau 1.000 $ în Bitcoin din 2010 până în prezent.00 pada Bitcoin jika dibeli antara tahun 2011 hingga 2024.",
    descRu: "Узнайте, сколько стоили бы сегодня 10 000 рублей или Lihat berapa nilai investasi Rp 1 juta atau Vezi ce valoare ar avea astăzi o investiție istorică de 100 $ sau 1.000 $ în Bitcoin din 2010 până în prezent.00 pada Bitcoin jika dibeli antara tahun 2011 hingga 2024.00, вложенные в Bitcoin в период с 2011 по 2024 год.",
    descUk: "Дізнайтеся, скільки коштували б сьогодні 1 000 гривень або $100, інвестовані в Bitcoin у минулі роки.",
    descVi: "Khám phá số tiền của bạn sẽ trị giá bao nhiêu hôm nay nếu bạn đầu tư vào Bitcoin trong quá khứ từ 2011 đến 2024.",
    descJa: "2011年〜2024年の過去の任意の時期にビットコインを購入していた場合の現在の保有資産価値と驚異的なリターンを検証。",
    icon: "🔮",
    category: "market",
    categoryEs: "Mercado",
    categoryDe: "Markt",
    categoryFr: "Marché",
    categoryPt: "Mercado",
    categoryIt: "Mercato",
    categoryNl: "Markt",
    categoryPl: "Rynek",
    categoryTr: "Piyasa",
    categorySv: "Marknad",
    categoryRo: "Piață",
    categoryId: "Pasar",
    categoryRu: "Рынок",
    categoryUk: "Ринок",
    categoryVi: "Thị trường",
    categoryJa: "市場指標",
    koSlug: "gwageo-bitcoin-sasseumyeon",
    nameKo: "과거에 비트코인을 샀더라면?",
    descKo: "2010년부터 2024년까지 과거 특정 시점에 비트코인을 매수했을 경우 현재 보유 자산 가치와 누적 수익률을 시뮬레이션.",
    categoryKo: "시장 & 시세",
    zhSlug: "ruguo-dangchu-maile-bitcoin",
    nameZh: "如果当初买了比特币历史收益测算",
    descZh: "模拟从2010年至今任何历史时间点买入比特币至今的投资回报率、累计增值倍数与当前资产价值。",
    categoryZh: "市场行情",
    arSlug: "madha-law-ishtaraytu-bitcoin",
    nameAr: "ماذا لو اشتريت البيتكوين في الماضي؟",
    descAr: "اكتشف القيمة الحالية لاستثمارك وأرباحك التاريخية إذا كنت قد اشتريت البيتكوين في أي تاريخ منذ عام 2010.",
    categoryAr: "السوق والأسعار",
  },
  {
    enSlug: "crypto-liquidation-calculator",
    esSlug: "calculadora-liquidacion-cripto",
    deSlug: "krypto-liquidations-rechner",
    frSlug: "calculateur-liquidation-crypto",
    ptSlug: "calculadora-liquidacao-cripto",
    itSlug: "calcolatore-liquidazione-crypto",
    nlSlug: "crypto-liquidatie-calculator",
    plSlug: "kalkulator-likwidacji-krypto",
    trSlug: "kripto-tasfiye-fiyati-hesaplama",
    svSlug: "krypto-likvidering-kalkylator",
    roSlug: "calculator-lichidare-crypto",
    idSlug: "kalkulator-likuidasi-kripto",
    ruSlug: "kalkulyator-ceny-likvidacii-kripto",
    ukSlug: "kalkulyator-tsiny-likvidatsiyi-krypto",
    viSlug: "may-tinh-gia-thanh-ly-crypto",
    jaSlug: "angoushisan-rosukatto-seisan-kakaku-keisanki",
    nameEn: "Crypto Liquidation Calculator",
    nameEs: "Calculadora de Liquidación Cripto",
    nameDe: "Krypto-Liquidationsrechner",
    nameFr: "Calculateur de Liquidation Crypto",
    namePt: "Calculadora de Liquidação Cripto",
    nameIt: "Calcolatore di Liquidazione Crypto",
    nameNl: "Crypto Liquidatie Calculator",
    namePl: "Kalkulator Ceny Likwidacji Crypto",
    nameTr: "Kripto Tasfiye (Likidasyon) Fiyatı Hesaplama",
    nameSv: "Krypto Likvideringspris Kalkylator",
    nameRo: "Calculator Preț Lichidare Crypto",
    nameId: "Kalkulator Harga Likuidasi Kripto",
    nameRu: "Калькулятор Цены Ликвидации Криптовалюты",
    nameUk: "Калькулятор Ціни Ліквідації Криптовалют",
    nameVi: "Máy Tính Giá Thanh Lý Crypto",
    nameJa: "暗号資産ロスカット・清算価格計算機",
    descEn: "Find your exact liquidation price for long and short leverage positions.",
    descEs: "Encuentra tu precio exacto de liquidación para posiciones apalancadas largas y cortas.",
    descDe: "Berechne deinen genauen Liquidationspreis für Long- und Short-Positionen.",
    descFr: "Déterminez votre prix exact de liquidation pour vos positions à effet de levier.",
    descPt: "Determine o preço exato de liquidação de posições alavancadas em Long e Short.",
    descIt: "Calcola il prezzo esatto di liquidazione per posizioni a leva Long e Short sui contratti futures crypto.",
    descNl: "Bereken je exacte liquidatieprijs voor hefboomposities (Long en Short) op Binance, Bybit en Bitvavo.",
    descPl: "Oblicz dokładną cenę likwidacji dla pozycji z dźwignią Long i Short na Binance, Bybit i Bitget.",
    descTr: "Binance, Bybit ve Türk borsalarında kaldıraçlı Long ve Short vadeli işlemleriniz için tam likidasyon fiyatını bulun.",
    descSv: "Hitta ditt exakta likvideringspris för hävstångspositioner (Long och Short) på Binance, Bybit och derivatbörser.",
    descRo: "Află prețul exact de lichidare și distanța de siguranță pentru pozițiile tale de tranzacționare în levier (long/short).",
    descId: "Ketahui harga likuidasi pasti dan jarak aman untuk posisi trading leverage long dan short Anda di bursa futures.",
    descRu: "Узнайте точную цену ликвидации и безопасное расстояние для лонг и шорт позиций с кредитным плечом на фьючерсах.",
    descUk: "Дізнайтеся точну ціну ліквідації та безпечну відстань для лонг і шорт позицій з кредитним плечем на ф'ючерсах.",
    descVi: "Tính toán chính xác mức giá thanh lý và khoảng cách an toàn cho các lệnh Long và Short đòn bẩy trên sàn phái sinh.",
    descJa: "レバレッジ取引におけるロング・ショートポジションの強制清算価格（ロスカットライン）と安全マージンを計算。",
    icon: "💥",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "crypto-cheongsan-gagyeok-gyesangi",
    nameKo: "가상자산 강제청산가 계산기",
    descKo: "선물 및 마진 거래에서 레버리지 배율, 진입가, 유지증거금을 고려한 롱·숏 강제청산(로스컷) 가격 정밀 산출.",
    categoryKo: "계산기",
    zhSlug: "crypto-qiangping-baocang-jisuanqi",
    nameZh: "加密货币强平爆仓价格计算器",
    descZh: "合约与杠杆交易必备工具，精确计算多单与空单在不同杠杆倍数下的强制平仓(爆仓)触发价格。",
    categoryZh: "计算器",
    arSlug: "hasibat-sier-al-tasfiyah-crypto",
    nameAr: "حاسبة سعر التصفية في العقود الآجلة",
    descAr: "احسب سعر التصفية الإجبارية لصفقات الشراء (Long) والبيع (Short) بدقة لتجنب خسارة الهامش في التداول بالرافعة المالية.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "crypto-staking-calculator",
    esSlug: "calculadora-staking-criptomonedas",
    deSlug: "krypto-staking-rechner",
    frSlug: "calculateur-staking-crypto",
    ptSlug: "calculadora-staking-criptomoedas",
    itSlug: "calcolatore-staking-criptovalute",
    nlSlug: "crypto-staking-calculator",
    plSlug: "kalkulator-stakingu-kryptowalut",
    trSlug: "kripto-staking-gelir-hesaplama",
    svSlug: "krypto-staking-avkastning-kalkylator",
    roSlug: "calculator-randament-staking-crypto",
    idSlug: "kalkulator-imbal-hasil-staking-kripto",
    ruSlug: "kalkulyator-dohodnosti-stejkinga-kripto",
    ukSlug: "kalkulyator-dokhidnosti-steykingu-krypto",
    viSlug: "may-tinh-lai-suat-staking-crypto",
    jaSlug: "angoushisan-suteekingu-rimawari-keisanki",
    nameEn: "Crypto Staking Calculator",
    nameEs: "Calculadora de Staking Cripto",
    nameDe: "Krypto-Staking-Rechner",
    nameFr: "Calculateur de Staking Crypto",
    namePt: "Calculadora de Staking Cripto",
    nameIt: "Calcolatore Staking Crypto",
    nameNl: "Crypto Staking Calculator",
    namePl: "Kalkulator Stakingu Kryptowalut",
    nameTr: "Kripto Staking Gelir Hesaplama",
    nameSv: "Krypto Staking Kalkylator",
    nameRo: "Calculator Randament Staking Crypto",
    nameId: "Kalkulator Imbal Hasil Staking Kripto",
    nameRu: "Калькулятор Доходности Стейкинга Криптовалют",
    nameUk: "Калькулятор Дохідності Стейкінгу Криптовалют",
    nameVi: "Máy Tính Lãi Suất Staking Crypto (APY/APR)",
    nameJa: "暗号資産ステーキング利回り（APY/APR）計算機",
    descEn: "Calculate your annual and compound staking rewards across crypto assets.",
    descEs: "Calcula tus recompensas de staking anuales y compuestas en criptoactivos.",
    descDe: "Berechne deine jährlichen und monatlichen Staking-Erträge inklusive Zinseszins.",
    descFr: "Calculez vos rendements de staking annuels et composés sur vos actifs crypto.",
    descPt: "Calcule seus rendimentos anuais e mensais com juros compostos em staking de criptoativos.",
    descIt: "Calcola i tuoi rendimenti da staking su ETH, SOL, ADA e stablecoin con interesse composto annuale (APY).",
    descNl: "Bereken passieve inkomsten uit staking voor Ethereum, Solana en Cardano met samengesteld rendement (APY).",
    descPl: "Oblicz pasywny dochód ze stakingu Ethereum, Solany i Cardano z uwzględnieniem procentu składanego (APY).",
    descTr: "Ethereum, Solana ve popüler kripto paralar için yıllık getiri (APY) ve bileşik faiz ile pasif gelir tahmini yapın.",
    descSv: "Beräkna passiv inkomst och sammansatt ränta (APY) för staking av Ethereum, Solana och andra kryptovalutor.",
    descRo: "Calculează dobânda compusă din staking pentru Ethereum, Solana, Cardano și alte protocoale Proof-of-Stake.",
    descId: "Hitung bunga majemuk tahunan (APY) dan passive income dari staking Ethereum, Solana, Cardano, dll.",
    descRu: "Рассчитайте сложный процент (APY) и пассивный доход от стейкинга Ethereum, Solana, Cardano и других PoS-монет.",
    descUk: "Розрахуйте складний відсоток (APY) та пасивний дохід від стейкінгу Ethereum, Solana та інших PoS-монет.",
    descVi: "Tính toán phần thưởng staking tiền mã hóa với lãi kép (APY), tần suất tái đầu tư và phí của validator.",
    descJa: "単利（APR）と複利（APY）、再投資頻度、バリデータ手数料を反映した実質ステーキング報酬を試算。",
    icon: "🥩",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "crypto-staking-suikryul-gyesangi",
    nameKo: "가상자산 스테이킹 이자율(APY/APR) 계산기",
    descKo: "단리(APR) 및 복리(APY), 재투자 주기, 검증인 수수료를 반영한 실질 스테이킹 보상 산출.",
    categoryKo: "계산기",
    zhSlug: "crypto-zhiya-shouyi-jisuanqi",
    nameZh: "加密货币质押(Staking)收益计算器",
    descZh: "精确测算单利(APR)与复利(APY)、复投周期及验证节点佣金扣除后的真实质押被动收益。",
    categoryZh: "计算器",
    arSlug: "hasibat-mukafaat-al-takhzeen-staking",
    nameAr: "حاسبة عوائد التخزين المؤقت Staking",
    descAr: "احسب العائد السنوي البسيط (APR) والمركب (APY) ومكافآت تخزين وتجميد العملات الرقمية بدقة.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "bitcoin-cagr-calculator",
    esSlug: "calculadora-cagr-bitcoin",
    deSlug: "bitcoin-cagr-rechner",
    frSlug: "calculateur-cagr-bitcoin",
    ptSlug: "calculadora-cagr-bitcoin",
    itSlug: "calcolatore-cagr-bitcoin",
    nlSlug: "bitcoin-cagr-calculator",
    plSlug: "kalkulator-cagr-bitcoin",
    trSlug: "bitcoin-cagr-hesaplama",
    svSlug: "bitcoin-cagr-kalkylator",
    roSlug: "calculator-cagr-bitcoin",
    idSlug: "kalkulator-cagr-bitcoin",
    ruSlug: "kalkulyator-cagr-bitcoin",
    ukSlug: "kalkulyator-cagr-bitcoin",
    viSlug: "may-tinh-cagr-bitcoin",
    jaSlug: "bitcoin-cagr-nenkan-fukuri-keisanki",
    nameEn: "Bitcoin CAGR Calculator",
    nameEs: "Calculadora CAGR Bitcoin",
    nameDe: "Bitcoin CAGR-Rechner",
    nameFr: "Calculateur CAGR Bitcoin",
    namePt: "Calculadora CAGR Bitcoin",
    nameIt: "Calcolatore CAGR Bitcoin",
    nameNl: "Bitcoin CAGR Calculator",
    namePl: "Kalkulator CAGR Bitcoin",
    nameTr: "Bitcoin CAGR (Bileşik Yıllık Büyüme) Hesaplama",
    nameSv: "Bitcoin CAGR Kalkylator",
    nameRo: "Calculator CAGR Bitcoin",
    nameId: "Kalkulator CAGR Bitcoin",
    nameRu: "Калькулятор CAGR Bitcoin",
    nameUk: "Калькулятор CAGR Bitcoin",
    nameVi: "Máy Tính CAGR Bitcoin",
    nameJa: "ビットコインCAGR（年平均成長率）計算機",
    descEn: "Calculate Bitcoin compound annual growth rate across any time period.",
    descEs: "Calcula la tasa de crecimiento anual compuesto (CAGR) de Bitcoin en cualquier período.",
    descDe: "Berechne die durchschnittliche jährliche Wachstumsrate (CAGR) von Bitcoin.",
    descFr: "Calculez le taux de croissance annuel composé (CAGR) historique de Bitcoin.",
    descPt: "Calcule a taxa de crescimento anual composta (CAGR) do Bitcoin em qualquer período histórico.",
    descIt: "Calcola il tasso di crescita annuo composto (CAGR) di Bitcoin su qualsiasi periodo storico.",
    descNl: "Bereken het samengestelde jaarlijkse groeipercentage (CAGR) van Bitcoin over elke periode en vergelijk met de AEX en S&P 500.",
    descPl: "Oblicz średnioroczną złożoną stopę wzrostu (CAGR) Bitcoina i porównaj z indeksem WIG20, S&P 500 i złotem.",
    descTr: "Bitcoin'in tarihsel bileşik yıllık büyüme oranını hesaplayın ve BIST 100, S&P 500 ve altın getirileriyle kıyaslayın.",
    descSv: "Mät Bitcoins historiska årliga sammansatta tillväxttakt (CAGR) och jämför med OMXS30, S&P 500 och guld.",
    descRo: "Măsoară rata anuală compusă de creștere (CAGR) a Bitcoinului și compară performanța sa cu aurul și S&P 500.",
    descId: "Ukur tingkat pertumbuhan tahunan majemuk (CAGR) Bitcoin dan bandingkan kinerjanya dengan emas dan IHSG.",
    descRu: "Измерьте среднегодовой темп роста (CAGR) Bitcoin и сравните его доходность с золотом, акциями и недвижимостью.",
    descUk: "Виміряйте середньорічний темп зростання (CAGR) Bitcoin та порівняйте його прибутковість з іншими активами.",
    descVi: "Đo lường tốc độ tăng trưởng kép hàng năm (CAGR) của Bitcoin và so sánh với vàng, S&P 500 và bất động sản.",
    descJa: "ビットコインの保有期間に応じた年平均複利成長率（CAGR）を算出し、金（ゴールド）やS&P 500と比較。",
    icon: "📊",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "bitcoin-cagr-yeonpyeonggyun-seongjangryul-gyesangi",
    nameKo: "비트코인 CAGR(연평균 복리 성장률) 계산기",
    descKo: "보유 기간별 비트코인의 연평균 복리 성장률(CAGR)을 산출하고 금(Gold), S&P 500 지수와 비교 분석.",
    categoryKo: "계산기",
    zhSlug: "bitcoin-cagr-fuhe-nianhuashouyilv-jisuanqi",
    nameZh: "比特币CAGR复合年化增长率计算器",
    descZh: "计算不同持有周期内比特币的复合年化增长率(CAGR)，并与黄金、标普500等传统资产收益深度对比。",
    categoryZh: "计算器",
    arSlug: "hasibat-cagr-muaddal-al-numuw-al-sanawi-bitcoin",
    nameAr: "حاسبة معدل النمو السنوي المركب CAGR للبيتكوين",
    descAr: "احسب معدل النمو السنوي المركب للبيتكوين عبر فترات زمنية مختلفة وقارنه بأداء الذهب ومؤشر S&P 500.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "crypto-position-size-calculator",
    esSlug: "calculadora-tamano-posicion-cripto",
    deSlug: "krypto-positionsgroessen-rechner",
    frSlug: "calculateur-taille-position-crypto",
    ptSlug: "calculadora-tamanho-posicao-cripto",
    itSlug: "calcolatore-dimensione-posizione-crypto",
    nlSlug: "crypto-positiegrootte-calculator",
    plSlug: "kalkulator-wielkosci-pozycji-krypto",
    trSlug: "kripto-pozisyon-buyuklugu-hesaplama",
    svSlug: "krypto-positionsstorlek-kalkylator",
    roSlug: "calculator-marime-pozitie-crypto",
    idSlug: "kalkulator-ukuran-posisi-kripto",
    ruSlug: "kalkulyator-razmera-pozicii-i-riska",
    ukSlug: "kalkulyator-rozmiru-pozytsiyi-ta-ryzyku",
    viSlug: "may-tinh-kich-thuoc-vi-the-va-rui-ro",
    jaSlug: "angoushisan-pojishon-saizu-kigyo-keisanki",
    nameEn: "Crypto Position Size Calculator",
    nameEs: "Calculadora de Tamaño de Posición Cripto",
    nameDe: "Krypto-Positionsgrößen-Rechner",
    nameFr: "Calculateur de Taille de Position Crypto",
    namePt: "Calculadora de Tamanho de Posição Cripto",
    nameIt: "Calcolatore Dimensione Posizione Crypto",
    nameNl: "Crypto Positiegrootte Calculator",
    namePl: "Kalkulator Wielkości Pozycji Crypto",
    nameTr: "Kripto Pozisyon Büyüklüğü Hesaplama",
    nameSv: "Krypto Positionsstorlek Kalkylator",
    nameRo: "Calculator Mărime Poziție & Risc Crypto",
    nameId: "Kalkulator Ukuran Posisi & Risiko Kripto",
    nameRu: "Калькулятор Размера Позиции и Риска",
    nameUk: "Калькулятор Розміру Позиції та Ризику",
    nameVi: "Máy Tính Kích Thước Vị Thế & Quản Trị Rủi Ro",
    nameJa: "暗号資産ポジションサイズ＆リスク管理計算機",
    descEn: "Calculate optimal trade position size based on account risk and stop loss.",
    descEs: "Calcula el tamaño óptimo de posición según tu riesgo de cuenta y stop loss.",
    descDe: "Berechne die optimale Positionsgröße basierend auf deinem Kontorisiko und Stop-Loss.",
    descFr: "Calculez la taille optimale de vos positions selon votre capital et niveau de stop loss.",
    descPt: "Calcule o tamanho de posição ideal com base no risco da sua conta e distância do stop loss.",
    descIt: "Determina la grandezza ideale dell'ordine in base al capitale disponibile, rischio massimo dell'1-2% e stop loss.",
    descNl: "Bepaal je ideale ordergrootte op basis van accountgrootte, maximaal risico (1-2%) en stop loss.",
    descPl: "Wyznacz optymalny wolumen zlecenia na podstawie kapitału konta, ryzyka 1-2% i poziomu stop loss.",
    descTr: "Hesap bakiyeniz, %1-2 risk toleransınız ve stop-loss seviyenize göre en uygun işlem hacmini belirleyin.",
    descSv: "Beräkna optimal positionsstorlek baserat på ditt kontosaldo, 1-2 % riskhantering och stop-loss-avstånd.",
    descRo: "Calculează mărimea optimă a poziției și riscul maxim pe tranzacție pe baza nivelului de stop-loss.",
    descId: "Hitung ukuran posisi optimal dan batasan risiko per trade berdasarkan saldo akun dan jarak stop loss.",
    descRu: "Рассчитайте оптимальный размер позиции и лимит риска на сделку на основе баланса депозита и стоп-лосса.",
    descUk: "Розрахуйте оптимальний розмір торгової позиції та ліміт ризику на угоду на основі капіталу та стоп-лосу.",
    descVi: "Tính toán khối lượng giao dịch chuẩn xác dựa trên số vốn, tỷ lệ rủi ro cho phép (1–2%) và khoảng cách cắt lỗ.",
    descJa: "総資金に対する許容リスク率（1〜2%）と損切り幅（ストップロス）から最適なロット・ポジション規模を算出。",
    icon: "📐",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "crypto-position-size-risk-gyesangi",
    nameKo: "암호화폐 포지션 규모 및 리스크 관리 계산기",
    descKo: "총 자본 대비 허용 위험 비율(1~2%)과 손절 라인(Stop Loss)에 기반한 최적의 포지션 진입 크기 산출.",
    categoryKo: "계산기",
    zhSlug: "crypto-cangwei-guimo-fengxian-guanli-jisuanqi",
    nameZh: "加密货币仓位规模与风险管理计算器",
    descZh: "根据账户总资金、单笔最大容忍亏损比例(1-2%)及止损位距离，科学计算最优建仓头寸规模。",
    categoryZh: "计算器",
    arSlug: "hasibat-hajm-al-safqah-wa-idarat-al-makhatir",
    nameAr: "حاسبة حجم الصفقة وإدارة المخاطر",
    descAr: "حدد الحجم المثالي لصفقتك بناءً على رأس مال محفظتك والنسبة المئوية للمخاطرة المسموح بها ومستوى وقف الخسارة.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "bitcoin-future-value-calculator",
    esSlug: "calculadora-valor-futuro-bitcoin",
    deSlug: "bitcoin-zukunftswert-rechner",
    frSlug: "calculateur-valeur-future-bitcoin",
    ptSlug: "calculadora-valor-futuro-bitcoin",
    itSlug: "calcolatore-valore-futuro-bitcoin",
    nlSlug: "bitcoin-toekomstige-waarde-calculator",
    plSlug: "kalkulator-przyszlej-wartosci-bitcoin",
    trSlug: "bitcoin-gelecek-deger-hesaplama",
    svSlug: "bitcoin-framtida-varde-kalkylator",
    roSlug: "calculator-valoare-viitoare-bitcoin",
    idSlug: "kalkulator-nilai-masa-depan-bitcoin",
    ruSlug: "kalkulyator-buduschej-stoimosti-bitcoin",
    ukSlug: "kalkulyator-maybutnoyi-vartosti-bitcoin",
    viSlug: "may-tinh-gia-tri-tuong-lai-bitcoin",
    jaSlug: "bitcoin-shourai-kachi-keisanki",
    nameEn: "Bitcoin Future Value Calculator",
    nameEs: "Calculadora de Valor Futuro de Bitcoin",
    nameDe: "Bitcoin-Zukunftswert-Rechner",
    nameFr: "Calculateur Valeur Future Bitcoin",
    namePt: "Calculadora de Valor Futuro do Bitcoin",
    nameIt: "Calcolatore Valore Futuro Bitcoin",
    nameNl: "Bitcoin Toekomstige Waarde Calculator",
    namePl: "Kalkulator Przyszłej Wartości Bitcoin",
    nameTr: "Bitcoin Gelecek Değer Hesaplama",
    nameSv: "Bitcoin Framtida Värde Kalkylator",
    nameRo: "Calculator Valoare Viitoare Bitcoin",
    nameId: "Kalkulator Nilai Masa Depan Bitcoin",
    nameRu: "Калькулятор Будущей Стоимости Bitcoin",
    nameUk: "Калькулятор Майбутньої Вартості Bitcoin",
    nameVi: "Máy Tính Giá Trị Tương Lai Bitcoin",
    nameJa: "ビットコイン将来価値予測計算機",
    descEn: "Project future Bitcoin value based on price targets and planned purchases.",
    descEs: "Proyecta el valor futuro de tus Bitcoin según objetivos de precio y compras.",
    descDe: "Berechne den zukünftigen Wert deiner Bitcoins bei verschiedenen Kurszielen.",
    descFr: "Projetez la valeur future de vos Bitcoins selon vos objectifs de prix et achats futurs.",
    descPt: "Projete o patrimônio futuro com Bitcoin atingindo metas de US$ 150k, 500k ou 1 milhão.",
    descIt: "Proietta il tuo patrimonio futuro in Bitcoin ipotizzando scenari di prezzo a 150k, 500k o 1 milione di dollari.",
    descNl: "Projecteer je toekomstige Bitcoin-vermogen bij koersscenario's van €150k, €500k of €1 miljoen.",
    descPl: "Prognozuj wartość swojego portfela Bitcoin przy założonych cenach 200 tys., 500 tys. lub 1 mln USD.",
    descTr: "Bitcoin'in 200 bin $, 500 bin $ veya 1 milyon $ seviyelerine ulaşması durumunda portföy değerinizi öngörün.",
    descSv: "Projicera ditt framtida portföljvärde om Bitcoin når 200 000 $, 500 000 $ eller 1 miljon dollar.",
    descRo: "Estimează valoarea viitoare a portofoliului tău dacă Bitcoin atinge 200.000 $, 500.000 $ sau 1 milion USD.",
    descId: "Proyeksikan nilai portofolio Anda jika harga Bitcoin mencapai $200.000, $500.000, atau Estimează valoarea viitoare a portofoliului tău dacă Bitcoin atinge 200.000 $, 500.000 $ sau 1 milion USD. juta per koin.",
    descRu: "Спрогнозируйте стоимость вашего портфеля, если цена Bitcoin достигнет $200 000, $500 000 или Proyeksikan nilai portofolio Anda jika harga Bitcoin mencapai $200.000, $500.000, atau Estimează valoarea viitoare a portofoliului tău dacă Bitcoin atinge 200.000 $, 500.000 $ sau 1 milion USD. juta per koin. 000 000.",
    descUk: "Спрогнозуйте вартість вашого портфеля, якщо ціна Bitcoin досягне $200 000, $500 000 або $1 000 000.",
    descVi: "Dự phóng giá trị tài sản Bitcoin của bạn sau 5, 10 hoặc 20 năm dựa trên các kịch bản tăng trưởng hàng năm.",
    descJa: "年次成長率シナリオに基づいて、5年後、10年後、20年後のビットコイン保有価値の複利拡大をシミュレーション。",
    icon: "🚀",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "bitcoin-mirae-gachi-gyesangi",
    nameKo: "비트코인 미래 가치 예측 계산기",
    descKo: "연간 목표 성장률 시나리오를 바탕으로 5년, 10년, 20년 후 비트코인의 복리 자산 가치를 시뮬레이션.",
    categoryKo: "계산기",
    zhSlug: "bitcoin-weilai-jiazhi-yuce-jisuanqi",
    nameZh: "比特币未来价值预测计算器",
    descZh: "基于不同复合年化增长率预设模型，推演未来5年、10年、20年比特币资产价值复利累积潜力。",
    categoryZh: "计算器",
    arSlug: "hasibat-al-qimah-al-mustaqbaliyah-li-bitcoin",
    nameAr: "حاسبة القيمة المستقبلية للبيتكوين",
    descAr: "توقع نمو وقيمة محفظتك من البيتكوين على مدى 5 و10 و20 سنة بناءً على معدلات نمو وسيناريوهات صعودية مختلفة.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "crypto-portfolio-calculator",
    esSlug: "calculadora-cartera-criptomonedas",
    deSlug: "krypto-portfolio-rechner",
    frSlug: "calculateur-portefeuille-crypto",
    ptSlug: "calculadora-carteira-criptomoedas",
    itSlug: "calcolatore-portafoglio-criptovalute",
    nlSlug: "crypto-portfolio-tracker-calculator",
    plSlug: "kalkulator-portfela-kryptowalut",
    trSlug: "kripto-portfoy-hesaplama",
    svSlug: "krypto-portfolj-kalkylator",
    roSlug: "calculator-portofoliu-crypto",
    idSlug: "kalkulator-portofolio-kripto",
    ruSlug: "kalkulyator-kripto-portfelya",
    ukSlug: "kalkulyator-kryptoportfelya",
    viSlug: "may-tinh-danh-muc-crypto",
    jaSlug: "angoushisan-pootoforio-keisanki",
    nameEn: "Crypto Portfolio Calculator",
    nameEs: "Calculadora de Cartera Cripto",
    nameDe: "Krypto-Portfolio-Rechner",
    nameFr: "Calculateur Portefeuille Crypto",
    namePt: "Calculadora de Carteira Cripto",
    nameIt: "Calcolatore Portafoglio Crypto",
    nameNl: "Crypto Portfolio Calculator",
    namePl: "Kalkulator Portfela Kryptowalut",
    nameTr: "Kripto Portföy Takip Hesaplama",
    nameSv: "Krypto Portfölj Kalkylator",
    nameRo: "Calculator Portofoliu Crypto",
    nameId: "Kalkulator Portofolio Kripto",
    nameRu: "Калькулятор Крипто Портфеля",
    nameUk: "Калькулятор Криптопортфеля",
    nameVi: "Máy Tính Danh Mục Đầu Tư Crypto",
    nameJa: "暗号資産ポートフォリオ配分計算機",
    descEn: "Track portfolio value, allocation percentages, and unrealized profit/loss.",
    descEs: "Sigue el valor de tu cartera, porcentajes de asignación y ganancias no realizadas.",
    descDe: "Überwache den Gesamtwert, die Allokation und ungedeckte Gewinne deines Portfolios.",
    descFr: "Suivez la valeur globale, la répartition d'actifs et les plus-values latentes de vos cryptos.",
    descPt: "Acompanhe o valor consolidado, percentual de alocação e lucros não realizados da sua carteira.",
    descIt: "Monitora il saldo complessivo, le percentuali di allocazione e il PnL non realizzato del tuo portafoglio.",
    descNl: "Volg je totale portfoliowaarde, allocatiepercentages en niet-gerealiseerde winst/verlies zonder wallet te koppelen.",
    descPl: "Śledź łączną wartość portfela, udziały procentowe kryptowalut i niezrealizowany PnL bez łączenia portfela.",
    descTr: "Cüzdanınızı bağlamadan varlık dağılımınızı, toplam portföy değerinizi ve gerçekleşmemiş kâr/zararınızı takip edin.",
    descSv: "Spåra din tillgångsfördelning, totala portföljvärde och orealiserade vinst/förlust utan att koppla någon plånbok.",
    descRo: "Monitorizează distribuția activelor, valoarea totală a portofoliului și PnL-ul nerealizat fără a conecta portofelul.",
    descId: "Lacak alokasi aset, nilai total portofolio, dan laba rugi belum terealisasi tanpa perlu menghubungkan dompet.",
    descRu: "Отслеживайте распределение активов, общую стоимость портфеля и нереализованный PnL без подключения кошельков.",
    descUk: "Відстежуйте розподіл активів, загальну вартість портфеля та нереалізований PnL без підключення гаманців.",
    descVi: "Theo dõi tỷ trọng phân bổ tài sản, giá mua trung bình và tổng lợi nhuận chưa thực hiện mà không cần kết nối ví.",
    descJa: "ウォレット接続不要でポートフォリオの保有比率、平均取得単価、未実現損益（含み損益）を安全に一元把握。",
    icon: "💼",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "crypto-portfolio-gyesangi",
    nameKo: "암호화폐 포트폴리오 비중 계산기",
    descKo: "지갑 연결 없이 코인별 투자 비중, 평균 매수가, 미실현 손익(평가손익)을 안전하게 실시간 추적.",
    categoryKo: "계산기",
    zhSlug: "crypto-touzizuhe-shouyi-jisuanqi",
    nameZh: "加密货币投资组合持仓跟踪计算器",
    descZh: "无需连接钱包，安全跟踪各币种持仓市值、持仓占比权重、持仓均价与未实现浮动盈亏。",
    categoryZh: "计算器",
    arSlug: "hasibat-mahfazat-al-umlat-al-raqamiyah",
    nameAr: "حاسبة محفظة العملات الرقمية",
    descAr: "تابع توزيع وتنوع أصولك الرقمية والأرباح والخسائر غير المحققة ومتوسط التكلفة بخصوصية تامة دون ربط محفظتك.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "bitcoin-currency-converter",
    esSlug: "conversor-bitcoin",
    deSlug: "bitcoin-euro-waehrungsrechner",
    frSlug: "convertisseur-bitcoin-euro",
    ptSlug: "conversor-bitcoin-real",
    itSlug: "convertitore-bitcoin-euro",
    nlSlug: "bitcoin-naar-euro-converter",
    plSlug: "przelicznik-bitcoin-na-pln",
    trSlug: "bitcoin-tl-cevirici",
    svSlug: "bitcoin-sek-valutaomvandlare",
    roSlug: "convertor-valutar-bitcoin-ron",
    idSlug: "konverter-mata-uang-bitcoin-idr",
    ruSlug: "konverter-valyut-bitcoin-rubli",
    ukSlug: "konverter-valyut-bitcoin-u-gryvni",
    viSlug: "bo-chuyen-doi-ty-gia-bitcoin-sang-vnd",
    jaSlug: "bitcoin-jpy-tsuuka-hankan-keisanki",
    nameEn: "Bitcoin Currency Converter",
    nameEs: "Conversor de Monedas Bitcoin",
    nameDe: "Bitcoin Euro Währungsrechner",
    nameFr: "Convertisseur Bitcoin en Euro",
    namePt: "Conversor Bitcoin em Real e Dólar",
    nameIt: "Convertitore Bitcoin in Euro e Dollari",
    nameNl: "Bitcoin naar Euro Converter",
    namePl: "Przelicznik Bitcoin na PLN i Waluty",
    nameTr: "Bitcoin TL ve Döviz Çevirici",
    nameSv: "Bitcoin SEK Valutaomvandlare",
    nameRo: "Convertor Valutar Bitcoin RON",
    nameId: "Konverter Mata Uang Bitcoin IDR",
    nameRu: "Конвертер Валют Bitcoin в Рубли",
    nameUk: "Конвертер Валют Bitcoin у Гривні",
    nameVi: "Bộ Chuyển Đổi Tỷ Giá Bitcoin sang VND",
    nameJa: "ビットコイン法定通貨換算機（BTC/JPY）",
    descEn: "Convert Bitcoin to USD, EUR, GBP, PKR, INR, and 8+ global currencies.",
    descEs: "Convierte Bitcoin a USD, EUR, GBP, PKR, INR y más de 8 divisas mundiales.",
    descDe: "Rechne Bitcoin sekundenschnell in EUR, USD, CHF, GBP und mehr um.",
    descFr: "Convertissez Bitcoin en EUR, USD, CAD, CHF, GBP et principales devises mondiales.",
    descPt: "Converta Bitcoin em Real brasileiro (BRL), Dólar (USD), Euro (EUR) e moedas globais.",
    descIt: "Converti Bitcoin in Euro (EUR), Dollari (USD), Sterline (GBP) e valute globali con quotazioni aggiornate al minuto.",
    descNl: "Reken Bitcoin direct om naar Euro (EUR), Dollar (USD), Britse Pond (GBP) en wereldvaluta's.",
    descPl: "Przeliczaj Bitcoin na Złote (PLN), Dolary (USD), Euro (EUR) i waluty światowe z kursami odświeżanymi co minutę.",
    descTr: "Bitcoin'i Türk Lirası (TRY), Dolar (USD) ve Euro (EUR) kurlarına anlık canlı piyasa fiyatlarıyla dönüştürün.",
    descSv: "Växla Bitcoin till Svenska kronor (SEK), USD och EUR med realtidskurser direkt från kryptomarknaden.",
    descRo: "Convertește Bitcoin în Lei românești (RON), Euro și USD cu cele mai recente cotații de piață în direct.",
    descId: "Konversi Bitcoin ke Rupiah (IDR), Dolar (USD), dan Euro dengan kurs pasar langsung waktu nyata.",
    descRu: "Конвертируйте Bitcoin в Рубли (RUB), Доллары (USD) и Евро (EUR) по официальным курсам в реальном времени.",
    descUk: "Конвертуйте Bitcoin у Гривні (UAH), Долари (USD) та Євро (EUR) за офіційними курсами в реальному часі.",
    descVi: "Chuyển đổi Bitcoin sang Việt Nam Đồng (VND), USD và EUR theo tỷ giá thị trường thời gian thực.",
    descJa: "ビットコインと日本円（JPY）、米ドル（USD）、ユーロ（EUR）などの主要法定通貨を最新価格で双方向換算。",
    icon: "💱",
    category: "converters",
    categoryEs: "Conversores",
    categoryDe: "Umrechner",
    categoryFr: "Convertisseurs",
    categoryPt: "Conversores",
    categoryIt: "Convertitori",
    categoryNl: "Converters",
    categoryPl: "Konwertery",
    categoryTr: "Dönüştürücüler",
    categorySv: "Omvandlare",
    categoryRo: "Convertoare",
    categoryId: "Konverter",
    categoryRu: "Конвертеры",
    categoryUk: "Конвертери",
    categoryVi: "Bộ chuyển đổi",
    categoryJa: "換算ツール",
    koSlug: "bitcoin-hwanryul-byeonhwan-gyesangi",
    nameKo: "비트코인 환율 변환기 (BTC/KRW)",
    descKo: "비트코인과 대한민국 원화(KRW), 미국 달러(USD), 유로(EUR) 등 전 세계 주요 법정화폐 간 실시간 환율 상호 변환.",
    categoryKo: "단위 변환",
    zhSlug: "bitcoin-fabi-huansuanqi",
    nameZh: "比特币法定货币实时汇率换算器",
    descZh: "比特币与人民币(CNY)、港币(HKD)、美元(USD)、欧元(EUR)等全球主流法币实时汇率双向换算。",
    categoryZh: "换算工具",
    arSlug: "muhawwil-as-aar-bitcoin-al-mubashir",
    nameAr: "محول أسعار البيتكوين إلى العملات العالمية",
    descAr: "تحويل فوري مباشر بين البيتكوين والدرهم الإماراتي والريال السعودي والدولار واليورو والعملات الرسمية.",
    categoryAr: "محولات العملات",
  },
  {
    enSlug: "crypto-unit-converter",
    esSlug: "conversor-unidades-bitcoin",
    deSlug: "krypto-einheiten-umrechner",
    frSlug: "convertisseur-unites-bitcoin",
    ptSlug: "conversor-unidades-bitcoin",
    itSlug: "convertitore-unita-bitcoin",
    nlSlug: "crypto-eenheden-converter",
    plSlug: "konwerter-jednostek-bitcoin",
    trSlug: "bitcoin-birim-donusturucu",
    svSlug: "bitcoin-enhetsomvandlare",
    roSlug: "convertor-unitati-bitcoin",
    idSlug: "konverter-unit-bitcoin",
    ruSlug: "konverter-edinic-bitcoin",
    ukSlug: "konverter-odynyts-bitcoin",
    viSlug: "bo-chuyen-doi-don-vi-bitcoin",
    jaSlug: "bitcoin-tani-hankan-keisanki",
    nameEn: "Crypto Unit Converter",
    nameEs: "Conversor de Unidades Cripto",
    nameDe: "Krypto-Einheiten-Umrechner",
    nameFr: "Convertisseur d'Unités Bitcoin",
    namePt: "Conversor de Unidades Bitcoin",
    nameIt: "Convertitore di Unità Bitcoin",
    nameNl: "Bitcoin Eenheden Converter",
    namePl: "Konwerter Jednostek Bitcoin",
    nameTr: "Bitcoin Birim Dönüştürücü",
    nameSv: "Bitcoin Enhetsomvandlare",
    nameRo: "Convertor Unități Bitcoin",
    nameId: "Konverter Unit Bitcoin",
    nameRu: "Конвертер Единиц Bitcoin",
    nameUk: "Конвертер Одиниць Bitcoin",
    nameVi: "Bộ Chuyển Đổi Đơn Vị Bitcoin",
    nameJa: "ビットコイン単位換算機",
    descEn: "Convert seamlessly between BTC, mBTC, µBTC, Satoshis, and Finney units.",
    descEs: "Convierte fácilmente entre BTC, mBTC, µBTC, Satoshis y unidades Finney.",
    descDe: "Rechne zwischen BTC, mBTC, µBTC (Bits) und Satoshis nahtlos um.",
    descFr: "Convertissez facilement entre BTC, mBTC, µBTC (Bits) et Satoshis en temps réel.",
    descPt: "Converta instantaneamente entre BTC, mBTC, µBTC (Bits) e Satoshis em tempo real.",
    descIt: "Sincronizza istantaneamente tutte le denominazioni di Bitcoin: BTC, mBTC, µBTC (Bits) e Satoshi.",
    descNl: "Synchroniseer alle Bitcoin-denominaties: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi.",
    descPl: "Błyskawicznie przeliczaj wszystkie nominały: 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Satoshi.",
    descTr: "Tüm Bitcoin birimleri arasında hızlı dönüşüm: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi.",
    descSv: "Omvandla snabbt mellan alla Bitcoin-enheter: 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Satoshi.",
    descRo: "Convertește rapid între toate unitățile Bitcoin: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi.",
    descId: "Konversi cepat semua denominasi Bitcoin: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi.",
    descRu: "Мгновенная конвертация всех единиц Bitcoin: 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Сатоши.",
    descUk: "Миттєва конвертація всіх одиниць Bitcoin: 1 BTC = 1 000 mBTC = 1 000 000 Bits = 100 000 000 Сатоші.",
    descVi: "Chuyển đổi tức thì tất cả đơn vị Bitcoin: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi.",
    descJa: "BTC、mBTC、bits、Satoshi、Finney、Nakamotoなど、すべてのビットコイン単位をリアルタイム完全同期で換算。",
    icon: "🔄",
    category: "converters",
    categoryEs: "Conversores",
    categoryDe: "Umrechner",
    categoryFr: "Convertisseurs",
    categoryPt: "Conversores",
    categoryIt: "Convertitori",
    categoryNl: "Converters",
    categoryPl: "Konwertery",
    categoryTr: "Dönüştürücüler",
    categorySv: "Omvandlare",
    categoryRo: "Convertoare",
    categoryId: "Konverter",
    categoryRu: "Конвертеры",
    categoryUk: "Конвертери",
    categoryVi: "Bộ chuyển đổi",
    categoryJa: "換算ツール",
    koSlug: "bitcoin-danwi-byeonhwan-gyesangi",
    nameKo: "비트코인 단위 변환기",
    descKo: "BTC, mBTC, bits, Satoshi, Finney, Nakamoto 등 모든 비트코인 블록체인 단위를 실시간으로 완벽 동기화 변환.",
    categoryKo: "단위 변환",
    zhSlug: "crypto-danwei-huansuanqi",
    nameZh: "比特币单位换算器",
    descZh: "BTC、mBTC、bits、Satoshi、Finney与Nakamoto全单位实时联动秒级双向换算。",
    categoryZh: "换算工具",
    arSlug: "muhawwil-wahdat-bitcoin",
    nameAr: "محول وحدات البيتكوين والساتوشي",
    descAr: "تحويل مباشر ومتزامن بين وحدات البيتكوin: BTC و mBTC و bits و Satoshi و Finney و Nakamoto.",
    categoryAr: "محولات العملات",
  },
  {
    enSlug: "hash-rate-converter",
    esSlug: "conversor-hashrate-bitcoin",
    deSlug: "bitcoin-hashrate-umrechner",
    frSlug: "convertisseur-hashrate-bitcoin",
    ptSlug: "conversor-hashrate-bitcoin",
    itSlug: "convertitore-hashrate-bitcoin",
    nlSlug: "hashrate-converter",
    plSlug: "konwerter-hashrate-bitcoin",
    trSlug: "hashrate-donusturucu",
    svSlug: "hashrate-omvandlare",
    roSlug: "convertor-hashrate-bitcoin",
    idSlug: "konverter-hashrate-bitcoin",
    ruSlug: "konverter-heshrejta-majninga",
    ukSlug: "konverter-kheshreyta-mayningu",
    viSlug: "bo-chuyen-doi-hashrate-dao-coin",
    jaSlug: "mainingu-hasshureeto-hankan-keisanki",
    nameEn: "Hash Rate Converter",
    nameEs: "Conversor de Hashrate",
    nameDe: "Bitcoin-Hashrate-Umrechner",
    nameFr: "Convertisseur de Hashrate Bitcoin",
    namePt: "Conversor de Hashrate Bitcoin",
    nameIt: "Convertitore Hashrate Bitcoin",
    nameNl: "Bitcoin Hashrate Converter",
    namePl: "Konwerter Hashrate Bitcoin",
    nameTr: "Hashrate Dönüştürücü",
    nameSv: "Hashrate Omvandlare",
    nameRo: "Convertor Hashrate Bitcoin",
    nameId: "Konverter Hashrate Bitcoin",
    nameRu: "Конвертер Хешрейта Майнинга",
    nameUk: "Конвертер Хешрейту Майнінгу",
    nameVi: "Bộ Chuyển Đổi Hashrate Đào Coin",
    nameJa: "マイニングハッシュレート換算機",
    descEn: "Convert mining hash rates between H/s, KH/s, MH/s, GH/s, TH/s, and EH/s.",
    descEs: "Convierte tasas de hash de minería entre H/s, KH/s, MH/s, GH/s, TH/s y EH/s.",
    descDe: "Rechne Mining-Hashrates zwischen H/s, KH/s, MH/s, GH/s, TH/s und EH/s um.",
    descFr: "Convertissez les unités de hashrate de minage entre H/s, KH/s, MH/s, GH/s, TH/s et EH/s.",
    descPt: "Converta unidades de potência computacional de mineração entre H/s, MH/s, GH/s, TH/s e EH/s.",
    descIt: "Converti unità di potenza computazionale per il mining tra H/s, MH/s, GH/s, TH/s ed EH/s.",
    descNl: "Reken rekenkracht voor mining eenvoudig om tussen H/s, MH/s, GH/s, TH/s en EH/s.",
    descPl: "Przeliczaj jednostki mocy obliczeniowej koparek między H/s, MH/s, GH/s, TH/s oraz EH/s.",
    descTr: "Madencilik bilgi işlem gücünü H/s, MH/s, GH/s, TH/s ve EH/s birimleri arasında pratikçe çevirin.",
    descSv: "Konvertera beräkningskraft för mining mellan H/s, KH/s, MH/s, GH/s, TH/s och EH/s.",
    descRo: "Convertește puterea de calcul pentru minerit între H/s, KH/s, MH/s, GH/s, TH/s, PH/s și EH/s.",
    descId: "Konversi kekuatan komputasi mining antara H/s, KH/s, MH/s, GH/s, TH/s, PH/s, dan EH/s.",
    descRu: "Конвертируйте вычислительную мощность майнинга между H/s, KH/s, MH/s, GH/s, TH/s, PH/s и EH/s.",
    descUk: "Конвертуйте обчислювальну потужність майнінгу між H/s, KH/s, MH/s, GH/s, TH/s, PH/s та EH/s.",
    descVi: "Chuyển đổi công suất tính toán đào coin giữa H/s, KH/s, MH/s, GH/s, TH/s, PH/s và EH/s.",
    descJa: "マイニング採掘速度単位（H/s、KH/s、MH/s、GH/s、TH/s、PH/s、EH/s）を相互変換。",
    icon: "⚡",
    category: "technical",
    categoryEs: "Técnico",
    categoryDe: "Technisch",
    categoryFr: "Technique",
    categoryPt: "Técnico",
    categoryIt: "Tecnico",
    categoryNl: "Technisch",
    categoryPl: "Techniczne",
    categoryTr: "Teknik",
    categorySv: "Teknisk",
    categoryRo: "Tehnic",
    categoryId: "Teknis",
    categoryRu: "Технический",
    categoryUk: "Технічні",
    categoryVi: "Kỹ thuật",
    categoryJa: "テクニカル",
    koSlug: "chaegul-hashrate-danwi-byeonhwan-gyesangi",
    nameKo: "채굴 해시레이트 단위 변환기",
    descKo: "채굴 연산력 단위(H/s, KH/s, MH/s, GH/s, TH/s, PH/s, EH/s)를 실시간으로 상호 변환.",
    categoryKo: "기술 분석",
    zhSlug: "suanli-danwei-huansuanqi",
    nameZh: "比特币全网算力单位换算器",
    descZh: "全网算力与矿机算力单位(H/s, KH/s, MH/s, GH/s, TH/s, PH/s, EH/s, ZH/s)实时即时换算。",
    categoryZh: "技术分析",
    arSlug: "muhawwil-quwwat-al-tadeen-hashrate",
    nameAr: "محول وحدات قوة الهاش Hashrate",
    descAr: "تحويل فوري بين وحدات طاقة وسرعة التعدين: H/s و KH/s و MH/s و GH/s و TH/s و PH/s و EH/s.",
    categoryAr: "التحليل الفني",
  },
  {
    enSlug: "bitcoin-fee-estimator",
    esSlug: "estimador-comisiones-bitcoin",
    deSlug: "bitcoin-gebuehren-rechner",
    frSlug: "estimateur-frais-bitcoin",
    ptSlug: "estimador-taxas-bitcoin",
    itSlug: "stimatore-commissioni-bitcoin",
    nlSlug: "bitcoin-transactiekosten-estimator",
    plSlug: "estymator-oplat-transakcyjnych-bitcoin",
    trSlug: "bitcoin-transfer-ucreti-hesaplama",
    svSlug: "bitcoin-transaktionsavgift-kalkylator",
    roSlug: "calculator-taxe-tranzactie-bitcoin",
    idSlug: "kalkulator-biaya-transaksi-bitcoin",
    ruSlug: "kalkulyator-komissij-seti-bitcoin",
    ukSlug: "kalkulyator-komisiy-merezhi-bitcoin",
    viSlug: "may-tinh-phi-giao-dich-bitcoin",
    jaSlug: "bitcoin-soukin-tesuuryou-keisanki",
    nameEn: "Bitcoin Fee Estimator",
    nameEs: "Estimador de Comisiones Bitcoin",
    nameDe: "Bitcoin-Gebühren-Rechner (Mempool)",
    nameFr: "Estimateur de Frais Bitcoin (Mempool)",
    namePt: "Estimador de Taxas de Rede Bitcoin (Mempool)",
    nameIt: "Stimatore Commissioni Rete Bitcoin (Mempool)",
    nameNl: "Bitcoin Transactiekosten Estimator",
    namePl: "Estymator Opłat Bitcoin (Mempool)",
    nameTr: "Bitcoin Transfer Ücreti (Mempool) Hesaplama",
    nameSv: "Bitcoin Transaktionsavgift (Mempool) Kalkylator",
    nameRo: "Calculator Taxe Tranzacție Bitcoin (Mempool)",
    nameId: "Kalkulator Biaya Transaksi Bitcoin (Mempool)",
    nameRu: "Калькулятор Комиссий Сети Bitcoin (Mempool)",
    nameUk: "Калькулятор Комісій Мережі Bitcoin (Mempool)",
    nameVi: "Máy Tính Phí Giao Dịch Mạng Bitcoin",
    nameJa: "ビットコイン送金手数料（Gas/Fee）見積もり",
    descEn: "Live mempool fee recommendations for next-block and economy transactions.",
    descEs: "Recomendaciones de comisiones mempool en vivo para transacciones rápidas y económicas.",
    descDe: "Echtzeit-Empfehlungen für Bitcoin-Netzwerkgebühren (sat/vB) und Transaktionsdauer.",
    descFr: "Recommandations de frais mempool en direct (sat/vB) pour confirmation rapide ou économique.",
    descPt: "Recomendações em tempo real de taxas da mempool (sat/vB) para confirmação rápida ou econômica.",
    descIt: "Raccomandazioni in tempo reale sulle commissioni di rete mempool (sat/vB) per conferme rapide o economiche.",
    descNl: "Actuele mempool-aanbevelingen voor netwerkkosten (sat/vB) voor snelle of goedkope transacties.",
    descPl: "Rekomendacje opłat transakcyjnych mempool (sat/vB) w czasie rzeczywistym dla szybkiego lub taniego transferu.",
    descTr: "Mempool ağ yoğunluğuna göre hızlı veya ekonomik transferler için önerilen sat/vB transfer ücretlerini görün.",
    descSv: "Se rekommenderade nätverksavgifter i sat/vB från mempoolen för snabba eller billiga transaktioner.",
    descRo: "Află taxele de rețea recomandate în sat/vB din mempool pentru confirmări rapide sau economice.",
    descId: "Dapatkan rekomendasi biaya jaringan dalam sat/vB dari mempool untuk transaksi cepat, standar, atau hemat.",
    descRu: "Получите рекомендации по комиссии в sat/vB из мемпула для быстрой, стандартной или экономичной транзакции.",
    descUk: "Отримайте актуальні рекомендації комісій у sat/vB з мемпулу для швидкої, стандартної чи економної транзакції.",
    descVi: "Ước tính phí giao dịch Bitcoin theo sat/vB và USD trực tiếp từ Mempool cho tốc độ nhanh, chuẩn hoặc tiết kiệm.",
    descJa: "Mempoolの最新混雑状況から推奨sat/vBレートと米ドル・日本円換算手数料を優先度別にリアルタイム予測。",
    icon: "⛽",
    category: "technical",
    categoryEs: "Técnico",
    categoryDe: "Technisch",
    categoryFr: "Technique",
    categoryPt: "Técnico",
    categoryIt: "Tecnico",
    categoryNl: "Technisch",
    categoryPl: "Techniczne",
    categoryTr: "Teknik",
    categorySv: "Teknisk",
    categoryRo: "Tehnic",
    categoryId: "Teknis",
    categoryRu: "Технический",
    categoryUk: "Технічні",
    categoryVi: "Kỹ thuật",
    categoryJa: "テクニカル",
    koSlug: "bitcoin-songgeum-sususryo-gyesangi",
    nameKo: "비트코인 송금 수수료(Gas/Fee) 예측기",
    descKo: "Mempool 실시간 네트워크 혼잡도를 바탕으로 우선순위별 권장 sat/vB 요율 및 원화·달러 환산 수수료 산출.",
    categoryKo: "기술 분석",
    zhSlug: "bitcoin-shouxufei-guji",
    nameZh: "比特币链上转账手续费估算",
    descZh: "根据Mempool内存池实时拥堵程度，提供多档优先级sat/vB费率推荐及法币手续费换算。",
    categoryZh: "技术分析",
    arSlug: "hasibat-rusum-shabakat-bitcoin",
    nameAr: "حاسبة رسوم شبكة البيتكوين",
    descAr: "تقدير دقيق لرسوم المعاملات (sat/vB) ومستوى ازدحام شبكة البيتكوين في Mempool مع أوقات التأكيد المتوقعة.",
    categoryAr: "التحليل الفني",
  },
  {
    enSlug: "bitcoin-address-validator",
    esSlug: "validador-direcciones-bitcoin",
    deSlug: "bitcoin-adressen-pruefer",
    frSlug: "validateur-adresse-bitcoin",
    ptSlug: "validador-endereco-bitcoin",
    itSlug: "validatore-indirizzo-bitcoin",
    nlSlug: "bitcoin-adres-validator",
    plSlug: "walidator-adresu-bitcoin",
    trSlug: "bitcoin-adres-dogrulayici",
    svSlug: "bitcoin-adress-validerare",
    roSlug: "validator-adrese-bitcoin",
    idSlug: "validator-alamat-bitcoin",
    ruSlug: "validator-adresov-bitcoin",
    ukSlug: "validator-adres-bitcoin",
    viSlug: "kiem-tra-dia-chi-vi-bitcoin",
    jaSlug: "bitcoin-adoresu-kenshou-tsuru",
    nameEn: "Bitcoin Address Validator",
    nameEs: "Validador de Direcciones Bitcoin",
    nameDe: "Bitcoin-Adressen-Prüfer",
    nameFr: "Validateur d'Adresse Bitcoin",
    namePt: "Validador de Endereço Bitcoin",
    nameIt: "Validatore Indirizzo Bitcoin",
    nameNl: "Bitcoin Adres Validator",
    namePl: "Walidator Adresu Bitcoin",
    nameTr: "Bitcoin Adres Doğrulayıcı",
    nameSv: "Bitcoin Adress Validerare",
    nameRo: "Validator Adrese Bitcoin",
    nameId: "Validator Alamat Bitcoin",
    nameRu: "Валидатор Адресов Bitcoin",
    nameUk: "Валідатор Адрес Bitcoin",
    nameVi: "Kiểm Tra Địa Chỉ Ví Bitcoin",
    nameJa: "ビットコインアドレス検証ツール",
    descEn: "Validate Bitcoin address format and detect Legacy, SegWit, Bech32, and Taproot.",
    descEs: "Valida direcciones Bitcoin y detecta formatos Legacy, SegWit, Bech32 y Taproot.",
    descDe: "Überprüfe Gültigkeit und Typ (Legacy, SegWit, Bech32, Taproot) jeder BTC-Adresse.",
    descFr: "Validez le format d'adresse Bitcoin et identifiez les types Legacy, SegWit, Bech32 et Taproot.",
    descPt: "Valide o formato sintático de qualquer endereço Bitcoin (Legacy, SegWit, Bech32 e Taproot).",
    descIt: "Verifica la correttezza formale di qualsiasi indirizzo Bitcoin (Legacy 1..., SegWit 3..., Bech32 bc1q... o Taproot bc1p...).",
    descNl: "Controleer de geldigheid van elk Bitcoin-adres (Legacy 1..., SegWit 3..., Bech32 bc1q... of Taproot bc1p...).",
    descPl: "Sprawdź poprawność składniową adresu Bitcoin (Legacy 1..., SegWit 3..., Bech32 bc1q... lub Taproot bc1p...).",
    descTr: "Transfer öncesinde Bitcoin adreslerinin sözdizimini (Legacy, SegWit, Bech32 veya Taproot) kontrol edin.",
    descSv: "Validera syntax och format för Bitcoin-adresser (Legacy, SegWit, Bech32 och Taproot) innan du skickar.",
    descRo: "Verifică validitatea și formatul adreselor Bitcoin (Legacy, SegWit, Native SegWit Bech32 și Taproot).",
    descId: "Periksa validitas sintaks dan format alamat Bitcoin (Legacy, SegWit, Native SegWit Bech32, dan Taproot).",
    descRu: "Проверьте корректность синтаксиса и формата адресов Bitcoin (Legacy, SegWit Bech32, Taproot) перед отправкой средств.",
    descUk: "Перевірте коректність синтаксису та формату адрес Bitcoin (Legacy, SegWit Bech32, Taproot) перед надсиланням.",
    descVi: "Công cụ xác thực định dạng địa chỉ ví Bitcoin: Legacy (1...), SegWit (3...), Native SegWit (bc1q...) và Taproot (bc1p...).",
    descJa: "Legacy（1...）、SegWit（3...）、Native SegWit（bc1q...）、Taproot（bc1p...）各フォーマットの有効性とチェックサムを瞬時に検証。",
    icon: "🔍",
    category: "technical",
    categoryEs: "Técnico",
    categoryDe: "Technisch",
    categoryFr: "Technique",
    categoryPt: "Técnico",
    categoryIt: "Tecnico",
    categoryNl: "Technisch",
    categoryPl: "Techniczne",
    categoryTr: "Teknik",
    categorySv: "Teknisk",
    categoryRo: "Tehnic",
    categoryId: "Teknis",
    categoryRu: "Технический",
    categoryUk: "Технічні",
    categoryVi: "Kỹ thuật",
    categoryJa: "テクニカル",
    koSlug: "bitcoin-juso-geomjeung-dogu",
    nameKo: "비트코인 지갑 주소 검증기",
    descKo: "Legacy(1...), SegWit(3...), Native SegWit(bc1q...), Taproot(bc1p...) 포맷 유효성 및 체크섬을 즉시 검증.",
    categoryKo: "기술 분석",
    zhSlug: "bitcoin-qianbao-dizhi-geshi-yanzhengqi",
    nameZh: "比特币钱包地址格式有效性验证器",
    descZh: "毫秒级验证Legacy(1...)、SegWit(3...)、Native SegWit(bc1q...)及Taproot(bc1p...)地址格式与校验和。",
    categoryZh: "技术分析",
    arSlug: "mudhaqqiq-unwan-mahfazat-bitcoin",
    nameAr: "أداة التحقق من عناوين محافظ البيتكوين",
    descAr: "تحقق فوري من صحة وتنسيق عناوين البيتكوين (Legacy و SegWit و Native SegWit و Taproot).",
    categoryAr: "التحليل الفني",
  },
  {
    enSlug: "bitcoin-rainbow-chart",
    esSlug: "grafico-arcoiris-bitcoin",
    deSlug: "bitcoin-rainbow-chart-deutsch",
    frSlug: "graphique-arc-en-ciel-bitcoin",
    ptSlug: "grafico-arco-iris-bitcoin",
    itSlug: "grafico-arcobaleno-bitcoin",
    nlSlug: "bitcoin-regenboog-grafiek",
    plSlug: "teczowy-wykres-bitcoin",
    trSlug: "bitcoin-gokkusagi-grafigi",
    svSlug: "bitcoin-regnbagsdiagram",
    roSlug: "grafic-curcubeu-bitcoin",
    idSlug: "grafik-pelangi-bitcoin",
    ruSlug: "raduzhnyj-grafik-bitcoin",
    ukSlug: "rayduzhnyy-hrafik-bitcoin",
    viSlug: "bieu-do-cau-vong-bitcoin-rainbow-chart",
    jaSlug: "bitcoin-reinboo-chaato",
    nameEn: "Bitcoin Rainbow Chart",
    nameEs: "Gráfico Arcoíris de Bitcoin",
    nameDe: "Bitcoin Rainbow Chart Deutsch",
    nameFr: "Graphique Arc-en-ciel Bitcoin",
    namePt: "Gráfico Arco-Íris do Bitcoin",
    nameIt: "Grafico Arcobaleno Bitcoin",
    nameNl: "Bitcoin Regenboog Grafiek (Rainbow Chart)",
    namePl: "Tęczowy Wykres Bitcoin (Rainbow Chart)",
    nameTr: "Bitcoin Gökkuşağı Grafiği (Rainbow Chart)",
    nameSv: "Bitcoin Regnbågsdiagram (Rainbow Chart)",
    nameRo: "Grafic Curcubeu Bitcoin (Rainbow Chart)",
    nameId: "Grafik Pelangi Bitcoin (Rainbow Chart)",
    nameRu: "Радужный График Bitcoin (Rainbow Chart)",
    nameUk: "Райдужний Графік Bitcoin (Rainbow Chart)",
    nameVi: "Biểu Đồ Cầu Vồng Bitcoin (Rainbow Chart)",
    nameJa: "ビットコイン・レインボーチャート",
    descEn: "Logarithmic regression rainbow price bands for long-term Bitcoin valuation.",
    descEs: "Bandas de regresión logarítmica arcoíris para valoración a largo plazo de Bitcoin.",
    descDe: "Interaktiver logarithmischer Regenbogen-Chart zur historischen Bitcoin-Bewertung.",
    descFr: "Courbes de régression logarithmique arc-en-ciel pour l'évaluation à long terme de Bitcoin.",
    descPt: "Curvas de regressão logarítmica arco-íris para avaliação do valuation histórico do Bitcoin.",
    descIt: "Il celebre grafico logaritmico Rainbow Price Chart di Bitcoin per identificare le fasi cicliche di accumulo o bolla.",
    descNl: "De beroemde logaritmische regenbooggrafiek van Bitcoin om accumulatie- en bubbelfasen te herkennen.",
    descPl: "Słynny logarytmiczny wykres tęczy Bitcoina ułatwiający rozpoznanie faz akumulacji i baniek spekulacyjnych.",
    descTr: "Bitcoin'in logaritmik döngülerini, dip birikim ve aşırı şişkinlik alanlarını gösteren meşhur gökkuşağı grafiği.",
    descSv: "Analysera Bitcoins långsiktiga marknadscykler och ackumuleringszoner med logaritmiska färgband.",
    descRo: "Analizează ciclurile de piață pe termen lung și zonele strategice de acumulare prin benzi colorate logaritmice.",
    descId: "Analisis siklus pasar jangka panjang dan zona akumulasi terbaik Bitcoin menggunakan pita kurva logaritmik.",
    descRu: "Анализируйте долгосрочные рыночные циклы и лучшие зоны для накопления Bitcoin с помощью логарифмических полос.",
    descUk: "Аналізуйте довгострокові ринкові цикли та найкращі зони для накопичення Bitcoin за логарифмічною регресією.",
    descVi: "Biểu đồ hồi quy logarit cầu vồng (Rainbow Chart) đánh giá các chu kỳ thị trường dài hạn của Bitcoin.",
    descJa: "長期対数回帰モデル（Rainbow Chart）を用いて、ビットコインの歴史的バブル期と絶好の蓄積ゾーンを視覚的に評価。",
    icon: "🌈",
    category: "market",
    categoryEs: "Mercado",
    categoryDe: "Markt",
    categoryFr: "Marché",
    categoryPt: "Mercado",
    categoryIt: "Mercato",
    categoryNl: "Markt",
    categoryPl: "Rynek",
    categoryTr: "Piyasa",
    categorySv: "Marknad",
    categoryRo: "Piață",
    categoryId: "Pasar",
    categoryRu: "Рынок",
    categoryUk: "Ринок",
    categoryVi: "Thị trường",
    categoryJa: "市場指標",
    koSlug: "bitcoin-rainbow-chart-mujege-chateu",
    nameKo: "비트코인 레인보우 차트 (Rainbow Chart)",
    descKo: "장기 로그 회귀 모델을 기반으로 비트코인의 역사적 과열·버블 구간과 최적의 저가 매집 구간을 시각화 분석.",
    categoryKo: "시장 & 시세",
    zhSlug: "bitcoin-caihong-tubiao",
    nameZh: "比特币彩虹图估值模型",
    descZh: "基于长期对数回归曲线，直观呈现比特币历史超买泡沫区间、合理定投带与极度低估抄底区间。",
    categoryZh: "市场行情",
    arSlug: "mukhattat-qaws-quzah-bitcoin",
    nameAr: "مخطط قوس قزح للبيتكوين Rainbow Chart",
    descAr: "استكشف مستويات تسعير البيتكوين على المدى الطويل وفق نموذج الانحدار اللوغاريتمي لتحديد مناطق الشراء والبيع.",
    categoryAr: "السوق والأسعار",
  },
  {
    enSlug: "bitcoin-ath-calculator",
    esSlug: "calculadora-maximo-historico-bitcoin",
    deSlug: "bitcoin-allzeithoch-rechner",
    frSlug: "calculateur-ath-bitcoin",
    ptSlug: "calculadora-maxima-historica-bitcoin",
    itSlug: "calcolatore-massimo-storico-bitcoin",
    nlSlug: "bitcoin-all-time-high-calculator",
    plSlug: "kalkulator-rekordu-ath-bitcoin",
    trSlug: "bitcoin-ath-rekor-hesaplama",
    svSlug: "bitcoin-ath-rekord-kalkylator",
    roSlug: "calculator-maxim-istoric-ath-bitcoin",
    idSlug: "kalkulator-ath-rekor-tertinggi-bitcoin",
    ruSlug: "kalkulyator-ath-istoricheskogo-maksimuma-bitcoin",
    ukSlug: "kalkulyator-ath-istorychnoho-maksymumu-bitcoin",
    viSlug: "may-tinh-dinh-ath-bitcoin",
    jaSlug: "bitcoin-ath-saikoune-keisanki",
    nameEn: "Bitcoin ATH Calculator",
    nameEs: "Calculadora de Máximo Histórico de Bitcoin",
    nameDe: "Bitcoin-Allzeithoch-Rechner",
    nameFr: "Calculateur ATH Bitcoin",
    namePt: "Calculadora Máxima Histórica (ATH) Bitcoin",
    nameIt: "Calcolatore Massimo Storico (ATH) Bitcoin",
    nameNl: "Bitcoin All-Time High (ATH) Calculator",
    namePl: "Kalkulator Rekordu ATH Bitcoin",
    nameTr: "Bitcoin ATH Rekor Hesaplama",
    nameSv: "Bitcoin ATH Rekord Kalkylator",
    nameRo: "Calculator ATH (Maxim Istoric) Bitcoin",
    nameId: "Kalkulator ATH Rekor Tertinggi Bitcoin",
    nameRu: "Калькулятор Исторического Максимума (ATH) Bitcoin",
    nameUk: "Калькулятор ATH Bitcoin",
    nameVi: "Máy Tính Đỉnh Lịch Sử (ATH) Bitcoin",
    nameJa: "ビットコイン史上最高値（ATH）下落率計算機",
    descEn: "Track distance to Bitcoin all-time high and calculate required gains.",
    descEs: "Mide la distancia al máximo histórico de Bitcoin y calcula las ganancias necesarias.",
    descDe: "Berechne den prozentualen Abstand und benötigten Zuwachs bis zum Allzeithoch.",
    descFr: "Mesurez la distance au record historique (ATH) de Bitcoin et calculez le gain nécessaire.",
    descPt: "Calcule a distância até o recorde histórico do Bitcoin e a alta percentual necessária.",
    descIt: "Misura la distanza dal record storico di Bitcoin e calcola la percentuale di rialzo necessaria per recuperarlo.",
    descNl: "Meet de procentuele afstand tot het hoogste Bitcoin-record ooit en de benodigde stijging voor een nieuw record.",
    descPl: "Zmierz procentowy spadek od historycznego szczytu Bitcoina i oblicz wzrost potrzebny do pobicia rekordu.",
    descTr: "Tarihi zirveden (ATH) olan yüzde düşüşü ve yeni bir tüm zamanlar rekoru için gereken yükseliş oranını ölçün.",
    descSv: "Beräkna nedgången från all-time-high (ATH) och nödvändig procentuell uppgång för ett nytt kursrekord.",
    descRo: "Calculează declinul de la maximul istoric (ATH) și creșterea procentuală necesară pentru atingerea unui nou vârf.",
    descId: "Hitung persentase penurunan dari rekor tertinggi (ATH) dan kenaikan yang dibutuhkan untuk mencapai rekor baru.",
    descRu: "Рассчитайте процент падения от исторического максимума (ATH) и необходимый рост для достижения нового рекорда.",
    descUk: "Розрахуйте відсоток просідання від історичного максимуму (ATH) та необхідне зростання для нового рекорду.",
    descVi: "Tính toán phần trăm sụt giảm từ đỉnh cao nhất mọi thời đại (ATH) và tỷ lệ phục hồi cần thiết để lập đỉnh mới.",
    descJa: "過去最高値（ATH）からの下落率（ドローダウン）と、新高値更新までに必要な回復上昇率を算出。",
    icon: "🏔️",
    category: "market",
    categoryEs: "Mercado",
    categoryDe: "Markt",
    categoryFr: "Marché",
    categoryPt: "Mercado",
    categoryIt: "Mercato",
    categoryNl: "Markt",
    categoryPl: "Rynek",
    categoryTr: "Piyasa",
    categorySv: "Marknad",
    categoryRo: "Piață",
    categoryId: "Pasar",
    categoryRu: "Рынок",
    categoryUk: "Ринок",
    categoryVi: "Thị trường",
    categoryJa: "市場指標",
    koSlug: "bitcoin-ath-gogajeom-harakryul-gyesangi",
    nameKo: "비트코인 역대 최고가(ATH) 대비 하락률 계산기",
    descKo: "사상 최고치(ATH) 대비 현재 하락률(MDD)과 전고점 회복을 위해 필요한 상승률을 계산.",
    categoryKo: "시장 & 시세",
    zhSlug: "bitcoin-ath-huitiaolv-jisuanqi",
    nameZh: "比特币历史最高点(ATH)回撤幅度计算器",
    descZh: "测算比特币自历史峰值(ATH)以来的最大回撤百分比(MDD)，以及重返历史巅峰所需反弹涨幅。",
    categoryZh: "市场行情",
    arSlug: "hasibat-al-hubut-an-aala-qimmah-ath",
    nameAr: "حاسبة الانخفاض عن أعلى قمة تاريخية ATH",
    descAr: "احسب نسبة تراجع البيتكوين عن أعلى سعر تاريخي ومقدار الارتفاع المطلوب للعودة إلى القمة السابقة.",
    categoryAr: "السوق والأسعار",
  },
  {
    enSlug: "bitcoin-inflation-calculator",
    esSlug: "calculadora-inflacion-bitcoin",
    deSlug: "bitcoin-inflations-rechner",
    frSlug: "calculateur-inflation-bitcoin",
    ptSlug: "calculadora-inflacao-bitcoin",
    itSlug: "calcolatore-inflazione-bitcoin",
    nlSlug: "bitcoin-inflatie-calculator",
    plSlug: "kalkulator-inflacji-bitcoin",
    trSlug: "bitcoin-enflasyon-hesaplama",
    svSlug: "bitcoin-inflation-kalkylator",
    roSlug: "calculator-inflatie-bitcoin",
    idSlug: "kalkulator-inflasi-bitcoin",
    ruSlug: "kalkulyator-inflyacii-bitcoin",
    ukSlug: "kalkulyator-inflyatsiyi-bitcoin",
    viSlug: "may-tinh-lam-phat-bitcoin",
    jaSlug: "bitcoin-infure-koubairyoku-keisanki",
    nameEn: "Bitcoin Inflation Calculator",
    nameEs: "Calculadora de Inflación de Bitcoin",
    nameDe: "Bitcoin-Inflationsrechner",
    nameFr: "Calculateur d'Inflation Bitcoin",
    namePt: "Calculadora de Inflação do Bitcoin",
    nameIt: "Calcolatore Inflazione Bitcoin",
    nameNl: "Bitcoin Inflatie Calculator",
    namePl: "Kalkulator Inflacji Bitcoin",
    nameTr: "Bitcoin Enflasyon Hesaplama",
    nameSv: "Bitcoin Inflation Kalkylator",
    nameRo: "Calculator Inflație Bitcoin",
    nameId: "Kalkulator Inflasi Bitcoin",
    nameRu: "Калькулятор Инфляции Bitcoin",
    nameUk: "Калькулятор Інфляції Bitcoin",
    nameVi: "Máy Tính Lạm Phát & Sức Mua Bitcoin",
    nameJa: "ビットコインインフレ・購買力防衛計算機",
    descEn: "Compare Bitcoin supply issuance rate against fiat purchasing power loss.",
    descEs: "Compara la tasa de emisión de Bitcoin contra la pérdida de poder adquisitivo fiat.",
    descDe: "Vergleiche die sinkende Bitcoin-Inflationsrate mit dem Kaufkraftverlust des Euro.",
    descFr: "Comparez le taux d'émission fixe de Bitcoin face à la perte de pouvoir d'achat des monnaies fiat.",
    descPt: "Compare a emissão matematicamente decrescente do Bitcoin com a perda de poder de compra fiat.",
    descIt: "Confronta l'emissione matematicamente decrescente di Bitcoin con la perdita di potere d'acquisto di Euro e Dollaro.",
    descNl: "Vergelijk de wiskundig dalende uitgifte van Bitcoin met de koopkrachtdaling van de Euro en Dollar.",
    descPl: "Porównaj matematycznie malejącą emisję Bitcoina ze spadkiem siły nabywczej Złotego i Dolara.",
    descTr: "Bitcoin'in matematiksel olarak azalan arz enflasyonunu Türk Lirası ve Dolar'ın alım gücü kaybıyla kıyaslayın.",
    descSv: "Jämför Bitcoins matematiskt avtagande utbudsinflation med traditionella fiatvalutors köpkraftsförlust.",
    descRo: "Compară rata de emisiune matematic descrescătoare a Bitcoinului cu deprecierea puterii de cumpărare a monedelor fiat.",
    descId: "Bandingkan laju inflasi penerbitan pasokan Bitcoin yang terus menurun dengan pelemahan daya beli mata uang fiat.",
    descRu: "Сравните математически снижающуюся эмиссию Bitcoin с обесцениванием покупательной способности фиатных валют.",
    descUk: "Порівняйте запрограмоване зниження емісії Bitcoin із знеціненням купівельної спроможності фіатних валют.",
    descVi: "So sánh mô hình giảm phát theo thuật toán của Bitcoin với sự suy giảm sức mua của các đồng tiền pháp định.",
    descJa: "法定通貨のインフレーションによる購買力低下と、ビットコインのプログラムされた供給減との長期的防衛効果を比較。",
    icon: "📉",
    category: "market",
    categoryEs: "Mercado",
    categoryDe: "Markt",
    categoryFr: "Marché",
    categoryPt: "Mercado",
    categoryIt: "Mercato",
    categoryNl: "Markt",
    categoryPl: "Rynek",
    categoryTr: "Piyasa",
    categorySv: "Marknad",
    categoryRo: "Piață",
    categoryId: "Pasar",
    categoryRu: "Рынок",
    categoryUk: "Ринок",
    categoryVi: "Thị trường",
    categoryJa: "市場指標",
    koSlug: "bitcoin-inflation-heji-gyesangi",
    nameKo: "비트코인 인플레이션·구매력 방어 계산기",
    descKo: "법정화폐 통화량 팽창에 따른 가치 하락과 공급량이 정해진 비트코인의 장기 구매력 보존 효과 비교.",
    categoryKo: "시장 & 시세",
    zhSlug: "bitcoin-tongzhang-goumailiduizhan-jisuanqi",
    nameZh: "比特币通货膨胀与法币购买力对冲计算器",
    descZh: "对比法定货币通胀贬值趋势与比特币2100万枚恒定硬顶的抗通胀与长期实际购买力保值能力。",
    categoryZh: "市场行情",
    arSlug: "hasibat-takhaddum-al-tadhakhum-bitcoin",
    nameAr: "حاسبة التحوط ضد التضخم بالبيتكوين",
    descAr: "قارن انخفاض القوة الشرائية للعملات الورقية مقابل ندرة البيتكوين ذات المعروض المحدود بـ 21 مليون عملة.",
    categoryAr: "السوق والأسعار",
  },
  {
    enSlug: "bitcoin-millionaire-calculator",
    esSlug: "calculadora-millonario-bitcoin",
    deSlug: "bitcoin-millionaer-rechner",
    frSlug: "calculateur-millionnaire-bitcoin",
    ptSlug: "calculadora-milionario-bitcoin",
    itSlug: "calcolatore-milionario-bitcoin",
    nlSlug: "bitcoin-miljonair-calculator",
    plSlug: "kalkulator-milionera-bitcoin",
    trSlug: "bitcoin-milyoneri-hesaplama",
    svSlug: "bitcoin-miljonar-kalkylator",
    roSlug: "calculator-milionar-bitcoin",
    idSlug: "kalkulator-miliarder-bitcoin",
    ruSlug: "kalkulyator-bitcoin-millionera",
    ukSlug: "kalkulyator-bitcoin-milyonera",
    viSlug: "may-tinh-trieu-phu-bitcoin",
    jaSlug: "bitcoin-okuribito-mireniamu-keisanki",
    nameEn: "Bitcoin Millionaire Calculator",
    nameEs: "Calculadora de Millonario en Bitcoin",
    nameDe: "Bitcoin-Millionär-Rechner",
    nameFr: "Calculateur Millionnaire Bitcoin",
    namePt: "Calculadora Milionário com Bitcoin",
    nameIt: "Calcolatore Milionario con Bitcoin",
    nameNl: "Bitcoin Miljonair Calculator",
    namePl: "Kalkulator Milionera Bitcoin",
    nameTr: "Bitcoin Milyoneri Hesaplama",
    nameSv: "Bitcoin Miljonär Kalkylator",
    nameRo: "Calculator Milionar Bitcoin",
    nameId: "Kalkulator Miliarder Bitcoin",
    nameRu: "Калькулятор Bitcoin Миллионера",
    nameUk: "Калькулятор Bitcoin Мільйонера",
    nameVi: "Máy Tính Triệu Phú Bitcoin",
    nameJa: "ビットコイン億り人（ミリオネア）計算機",
    descEn: "Find out how much BTC you need to accumulate to become a millionaire.",
    descEs: "Descubre cuánto BTC necesitas acumular para convertirte en millonario.",
    descDe: "Ermittle, wie viel BTC du heute brauchst, um bei künftigen Kursen Millionär zu sein.",
    descFr: "Découvrez combien de BTC vous devez accumuler pour devenir millionnaire aux prix futurs.",
    descPt: "Descubra quantos Bitcoins ou Satoshis você precisa acumular para atingir R$ 1 milhão ou US$ 1 milhão.",
    descIt: "Scopri quante frazioni di Bitcoin o Satoshi devi possedere per raggiungere 1 milione di euro o di dollari.",
    descNl: "Ontdek hoeveel Bitcoin of Satoshi je moet bezitten om bij toekomstige koersen €1 miljoen waard te zijn.",
    descPl: "Dowiedz się, ile Bitcoinów lub Satoshi musisz posiadać, aby osiągnąć 1 milion złotych lub dolarów.",
    descTr: "Gelecekte 1 milyon TL veya 1 milyon Dolar değerinde servete ulaşmak için bugün kaç Bitcoin biriktirmelisiniz?",
    descSv: "Räkna ut hur många Bitcoin du behöver ackumulera för att nå 1 miljon kronor eller 1 miljon dollar.",
    descRo: "Calculează exact cât Bitcoin trebuie să acumulezi pentru a deveni milionar în Lei (RON) sau Dolari (USD).",
    descId: "Hitung berapa banyak Bitcoin yang Anda butuhkan untuk menjadi miliarder dalam Rupiah (Rp 1 Miliar) atau Dolar.",
    descRu: "Узнайте, сколько Bitcoin вам нужно иметь, чтобы стать миллионером в рублях или долларах в будущем.",
    descUk: "Дізнайтеся, скільки Bitcoin потрібно мати, щоб стати мільйонером у гривнях або доларах у майбутньому.",
    descVi: "Khám phá bạn cần tích lũy bao nhiêu BTC để trở thành triệu phú tiền tệ tại các mốc giá mục tiêu trong tương lai.",
    descJa: "将来の目標価格（5000万円、1億円、100万ドル等）で純資産1億円・100万ドルを達成するために必要なBTC保有量を逆算。",
    icon: "💎",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "bitcoin-baekmanjangja-gyesangi",
    nameKo: "비트코인 백만장자(10억 클럽) 달성 계산기",
    descKo: "미래 목표 가격(1억, 5억, 10억, 100만 달러 등) 도달 시 순자산 100만 달러를 달성하는 데 필요한 BTC 수량 역산.",
    categoryKo: "계산기",
    zhSlug: "bitcoin-baiwanfuweng-mubiao-jisuanqi",
    nameZh: "比特币百万富翁目标规划计算器",
    descZh: "根据未来预期目标价格，反向测算实现100万美元或千万元财富自由净资产所需的BTC储备数量。",
    categoryZh: "计算器",
    arSlug: "hasibat-milyonayr-bitcoin",
    nameAr: "حاسبة المليونير مع البيتكوين",
    descAr: "احسب كمية البيتكوين التي تحتاج إلى امتلاكها لتصبح مليونيراً عند وصول السعر إلى أهدافك المستقبلية.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "bitcoin-sats-goal-calculator",
    esSlug: "calculadora-meta-satoshis",
    deSlug: "bitcoin-satoshi-ziel-rechner",
    frSlug: "calculateur-objectif-satoshis",
    ptSlug: "calculadora-meta-satoshis",
    itSlug: "calcolatore-obiettivo-satoshis",
    nlSlug: "satoshi-spaarplan-calculator",
    plSlug: "kalkulator-celu-satoshis",
    trSlug: "satoshi-hedef-hesaplama",
    svSlug: "satoshi-sparmal-kalkylator",
    roSlug: "calculator-obiectiv-satoshi",
    idSlug: "kalkulator-target-satoshi",
    ruSlug: "kalkulyator-celi-nakopleniya-satoshi",
    ukSlug: "kalkulyator-tsili-nakopychennya-satoshi",
    viSlug: "may-tinh-muc-tieu-tich-luy-satoshi",
    jaSlug: "satoshi-mokuhyou-tsumitate-keisanki",
    nameEn: "Bitcoin Sats Goal Calculator",
    nameEs: "Calculadora de Meta de Satoshis",
    nameDe: "Bitcoin Satoshi-Ziel-Rechner",
    nameFr: "Calculateur d'Objectif de Satoshis",
    namePt: "Calculadora de Meta de Satoshis",
    nameIt: "Calcolatore Obiettivo Satoshis",
    nameNl: "Satoshi Doel Calculator",
    namePl: "Kalkulator Celu Satoshis",
    nameTr: "Satoshi Hedef Birikim Hesaplama",
    nameSv: "Satoshi Sparmål Kalkylator",
    nameRo: "Calculator Obiectiv Acumulare Satoshi",
    nameId: "Kalkulator Target Akumulasi Satoshi",
    nameRu: "Калькулятор Цели Накопления Сатоши",
    nameUk: "Калькулятор Мети Накопичення Сатоші",
    nameVi: "Máy Tính Mục Tiêu Tích Lũy Satoshi",
    nameJa: "Satoshi蓄積目標（Stacking Sats）計算機",
    descEn: "Track your progress and calculate savings plan to reach 1M, 10M, or 21M sats.",
    descEs: "Monitorea tu progreso y calcula tu plan de ahorro para alcanzar 1M, 10M o 21M de sats.",
    descDe: "Berechne deinen Sparplan, um 1M, 10M oder 21 Millionen Satoshis zu erreichen.",
    descFr: "Planifiez votre épargne pour intégrer le club des 1M, 10M ou 21 millions de satoshis.",
    descPt: "Planeje sua poupança para acumular 1 milhão, 10 milhões ou 21 milhões de satoshis.",
    descIt: "Pianifica i tuoi acquisti periodici per accumulare 1 milione, 10 milioni o 21 milioni di satoshis.",
    descNl: "Plan je spaardoelen om 1 miljoen, 10 miljoen of 21 miljoen Satoshis te verzamelen.",
    descPl: "Zaplanuj regularne odkładanie, aby dołączyć do Klubu 1 Miliona Satoshi (0,01 BTC) lub zebrać 21 mln sats.",
    descTr: "1 Milyon Satoshi Kulübüne (0,01 BTC) girmek veya 21 milyon satoshilik hedefi tamamlamak için tasarruf planı oluşturun.",
    descSv: "Skapa en sparplan för att nå 1 miljon Satoshi (0,01 BTC) eller fullfölja målet om 21 miljoner satoshis.",
    descRo: "Planifică-ți economiile zilnice pentru a atinge pragul de 1 milion sau 10 milioane de Satoshis.",
    descId: "Rencanakan tabungan harian Anda untuk bergabung dengan Klub 1 Juta Satoshi (0,01 BTC) atau lebih.",
    descRu: "Спланируйте ежедневные накопления, чтобы войти в Клуб 1 Миллиона Сатоши (0,01 BTC) или больше.",
    descUk: "Сплануйте щоденні накопичення (Stacking Sats), щоб увійти до Клубу 1 Мільйона Сатоші або більше.",
    descVi: "Lập kế hoạch mua sắm tích lũy satoshi đều đặn (Stacking Sats) để đạt mốc 1 triệu, 10 triệu sat hoặc 1 BTC.",
    descJa: "100万Satoshi、1000万Satoshi、あるいは1 BTC到達に必要な定期購入金額と達成期間を計画・算出。",
    icon: "🎯",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "satoshi-jeoknip-mokpyo-gyesangi",
    nameKo: "사토시 모으기(Stacking Sats) 목표 계산기",
    descKo: "100만 사토시, 1000만 사토시, 혹은 1 BTC 달성을 위한 주기별 적립 매수 금액과 기간 계획 수립.",
    categoryKo: "계산기",
    zhSlug: "satoshi-jilei-mubiao-jisuanqi",
    nameZh: "聪(Satoshi)积累目标规划计算器",
    descZh: "规划积累100万聪、1000万聪或1个完整比特币(1 BTC)所需的定投周期、每期金额与时间表。",
    categoryZh: "计算器",
    arSlug: "hasibat-hadaf-takdis-al-satoshi",
    nameAr: "حاسبة هدف تجميع الساتوشي",
    descAr: "خطط لجمع مليون ساتوشي أو 1 بيتكوين كامل من خلال خطة تراكمية ومنظمة بمدخرات دورية.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "bitcoin-halving-price-calculator",
    esSlug: "calculadora-precio-halving-bitcoin",
    deSlug: "bitcoin-halving-preis-rechner",
    frSlug: "calculateur-prix-post-halving",
    ptSlug: "calculadora-preco-pos-halving-bitcoin",
    itSlug: "calcolatore-prezzo-post-halving-bitcoin",
    nlSlug: "bitcoin-halving-prijs-calculator",
    plSlug: "kalkulator-ceny-po-halvingu-bitcoin",
    trSlug: "bitcoin-halving-sonrasi-fiyat-hesaplama",
    svSlug: "bitcoin-halvering-pris-kalkylator",
    roSlug: "calculator-pret-post-halving-bitcoin",
    idSlug: "kalkulator-harga-pasca-halving-bitcoin",
    ruSlug: "kalkulyator-ceny-posle-halvinga-bitcoin",
    ukSlug: "kalkulyator-tsiny-pislya-khalvingu-bitcoin",
    viSlug: "may-tinh-gia-sau-bitcoin-halving",
    jaSlug: "bitcoin-hangenki-go-kakaku-keisanki",
    nameEn: "Halving Price Impact Calculator",
    nameEs: "Calculadora de Precio Post-Halving",
    nameDe: "Bitcoin-Halving-Preis-Rechner",
    nameFr: "Calculateur Prix Post-Halving",
    namePt: "Calculadora Preço Pós-Halving Bitcoin",
    nameIt: "Calcolatore Prezzo Post-Halving Bitcoin",
    nameNl: "Bitcoin Prijs Post-Halving Calculator",
    namePl: "Kalkulator Ceny Po Halvingu Bitcoin",
    nameTr: "Bitcoin Halving Sonrası Fiyat Hesaplama",
    nameSv: "Bitcoin Halvering Pris Kalkylator",
    nameRo: "Calculator Preț Post-Halving Bitcoin",
    nameId: "Kalkulator Harga Pasca-Halving Bitcoin",
    nameRu: "Калькулятор Цены После Халвинга Bitcoin",
    nameUk: "Калькулятор Ціни Після Халвінгу Bitcoin",
    nameVi: "Máy Tính Giá Sau Bitcoin Halving",
    nameJa: "ビットコイン半減期後価格予測計算機",
    descEn: "Model post-halving price projections based on historical 4-year cycle returns.",
    descEs: "Modela proyecciones de precio post-halving basadas en retornos de ciclos históricos.",
    descDe: "Projiziere Kurspotenziale nach dem nächsten Halving basierend auf Zyklen.",
    descFr: "Modélisez les projections de cours post-halving basées sur les cycles historiques de 4 ans.",
    descPt: "Projete cotações potenciais pós-halving com base nos múltiplos dos ciclos anteriores de 4 anos.",
    descIt: "Proietta i prezzi potenziali di Bitcoin post-halving sulla base dei moltiplicatori registrati nei cicli precedenti.",
    descNl: "Projecteer potentiële Bitcoin-piekprijzen op basis van historische multipliers uit eerdere halving-cycli.",
    descPl: "Prognozuj potencjalne szczyty cenowe Bitcoina po halvingu w oparciu o mnożniki z cykli 2012, 2016, 2020 i 2024.",
    descTr: "2012, 2016, 2020 ve 2024 döngülerindeki çarpanlara dayanarak halving sonrası potansiyel zirve fiyatlarını modelleyin.",
    descSv: "Modellera potentiella cykeltoppar baserat på historiska prismultiplar från halveringarna 2012–2024.",
    descRo: "Estimează multiplicatorii de preț la 6, 12 și 18 luni după fiecare ciclu de înjumătățire Bitcoin.",
    descId: "Estimasi kelipatan kenaikan harga pada 6, 12, dan 18 bulan setelah peristiwa halving Bitcoin sebelumnya.",
    descRu: "Оценка мультипликаторов роста курса через 6, 12 и 18 месяцев после предыдущих халвингов Bitcoin.",
    descUk: "Оцінка мультиплікаторів зростання курсу через 6, 12 та 18 місяців після попередніх халвінгів Bitcoin.",
    descVi: "Dự phóng mức tăng trưởng giá Bitcoin sau 6, 12 và 18 tháng dựa trên các hệ số nhân của các chu kỳ halving trước.",
    descJa: "過去の半減期サイクル（2012、2016、2020、2024）の上昇倍率に基づき、次回半減期後の潜在価格を試算。",
    icon: "📉",
    category: "market",
    categoryEs: "Mercado",
    categoryDe: "Markt",
    categoryFr: "Marché",
    categoryPt: "Mercado",
    categoryIt: "Mercato",
    categoryNl: "Markt",
    categoryPl: "Rynek",
    categoryTr: "Piyasa",
    categorySv: "Marknad",
    categoryRo: "Piață",
    categoryId: "Pasar",
    categoryRu: "Рынок",
    categoryUk: "Ринок",
    categoryVi: "Thị trường",
    categoryJa: "市場指標",
    koSlug: "bitcoin-ban-gamgi-hu-gagyeok-gyesangi",
    nameKo: "비트코인 반감기 후 가격 예측 계산기",
    descKo: "역대 반감기 사이클(2012, 2016, 2020, 2024)의 가격 상승 배수를 기반으로 다음 사이클 잠재 가격 시뮬레이션.",
    categoryKo: "시장 & 시세",
    zhSlug: "bitcoin-jianban-jiage-moxing-jisuanqi",
    nameZh: "比特币减半周期价格模型计算器",
    descZh: "基于历届减半周期(2012、2016、2020、2024)的供需冲击倍数，推演下一轮周期潜在峰值与谷底区间。",
    categoryZh: "市场行情",
    arSlug: "hasibat-as-aar-ma-bad-al-tansif-bitcoin",
    nameAr: "حاسبة أسعار ما بعد تنصيف البيتكوين",
    descAr: "توقع السعر المستهدف في الدورات القادمة استناداً إلى مضاعفات الارتفاع في دورات التنصيف التاريخية السابقة.",
    categoryAr: "السوق والأسعار",
  },
  {
    enSlug: "crypto-leverage-pnl-calculator",
    esSlug: "calculadora-apalancamiento-cripto",
    deSlug: "krypto-hebel-gewinn-rechner",
    frSlug: "calculateur-effet-levier-crypto",
    ptSlug: "calculadora-alavancagem-cripto",
    itSlug: "calcolatore-leva-finanziaria-crypto",
    nlSlug: "crypto-hefboom-pnl-calculator",
    plSlug: "kalkulator-dzwigni-finansowej-krypto",
    trSlug: "kripto-kaldirac-pnl-hesaplama",
    svSlug: "krypto-havstang-pnl-kalkylator",
    roSlug: "calculator-levier-pnl-crypto",
    idSlug: "kalkulator-leverage-pnl-kripto",
    ruSlug: "kalkulyator-kreditnogo-plecha-i-pnl",
    ukSlug: "kalkulyator-kredytnoho-plecha-ta-pnl",
    viSlug: "may-tinh-don-bay-va-pnl-crypto",
    jaSlug: "angoushisan-rebarejji-pnl-keisanki",
    nameEn: "Crypto Leverage PnL Calculator",
    nameEs: "Calculadora de Ganancias con Apalancamiento",
    nameDe: "Krypto-Hebel-Gewinn-Rechner",
    nameFr: "Calculateur Effet de Levier Crypto",
    namePt: "Calculadora de Alavancagem e Lucro Cripto",
    nameIt: "Calcolatore Leva Finanziaria Crypto",
    nameNl: "Crypto Hefboom PnL Calculator",
    namePl: "Kalkulator Dźwigni Finansowej Krypto",
    nameTr: "Kripto Kaldıraç ve PnL Hesaplama",
    nameSv: "Krypto Hävstång & PnL Kalkylator",
    nameRo: "Calculator Levier & PnL Crypto",
    nameId: "Kalkulator Leverage & PnL Kripto",
    nameRu: "Калькулятор Кредитного Плеча и PnL",
    nameUk: "Калькулятор Кредитного Плеча та PnL",
    nameVi: "Máy Tính Đòn Bẩy & PnL Crypto",
    nameJa: "暗号資産レバレッジ＆PnL計算機",
    descEn: "Simulate leverage returns, funding fees, liquidation risk, and net profits.",
    descEs: "Simula retornos de apalancamiento, comisiones de financiamiento y riesgo de liquidación.",
    descDe: "Simuliere Gewinne, Verluste, Margin und Gebühren für Hebel-Trades.",
    descFr: "Simulez les gains avec effet de levier, frais de financement et risques de liquidation.",
    descPt: "Simule operações alavancadas em futuros, taxas de funding e risco de liquidação.",
    descIt: "Simula operazioni a leva su futures crypto, calcola i costi di funding e il ritorno sul capitale (ROE).",
    descNl: "Simuleer hefboomposities van 2x tot 100x op crypto futures, inclusief funding fees en rendement op eigen vermogen (ROE).",
    descPl: "Symuluj pozycje z dźwignią od 2x do 100x na kontraktach futures, uwzględniając koszty finansowania i stopę ROE.",
    descTr: "Vadeli işlemlerde 2x'ten 100x'e kadar kaldıraç, teminat miktarı, ROE oranı ve fonlama maliyetlerini simüle edin.",
    descSv: "Simulera hävstångshandel från 2x till 100x med marginalkrav, ROE-procent och finansieringsräntor.",
    descRo: "Calculează profitul potențial, pierderea maximă și marja necesară pentru tranzacțiile futures cu efect de levier.",
    descId: "Hitung potensi keuntungan, risiko kerugian maksimum, dan margin yang dibutuhkan untuk trading futures leverage 2x-100x.",
    descRu: "Рассчитайте потенциальную прибыль, максимальный риск и необходимую маржу для фьючерсов с плечом от 2x до 100x.",
    descUk: "Розрахуйте потенційний прибуток, ризик та необхідну маржу для ф'ючерсних угод з плечем від 2x до 125x.",
    descVi: "Tính toán lợi nhuận tiềm năng, tỷ lệ ký quỹ và mức rủi ro tối đa cho các hợp đồng tương lai với đòn bẩy 2x–125x.",
    descJa: "先物・証拠金取引（2倍〜125倍）における必要証拠金、損益（PnL）、およびファンディングレート影響を試算。",
    icon: "⚖️",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "crypto-leverage-pnl-gyesangi",
    nameKo: "암호화폐 레버리지 PnL 계산기",
    descKo: "2배부터 125배까지 레버리지 거래 시 필요 증거금, 청산 위험도, 펀딩비 및 목표 수익금 산출.",
    categoryKo: "계산기",
    zhSlug: "crypto-ganggan-pnl-shouyi-jisuanqi",
    nameZh: "加密货币杠杆交易盈亏(PnL)计算器",
    descZh: "支持2倍至125倍杠杆，精确计算保证金需求、强平爆仓风险阈值、资金费率与目标利润。",
    categoryZh: "计算器",
    arSlug: "hasibat-al-rafi-ah-al-maliyah-wal-arbah-pnl",
    nameAr: "حاسبة الرافعة المالية والأرباح والخسائر",
    descAr: "احسب الأرباح والخسائر المتوقعة والهامش المطلوب ورسوم التمويل للصفقات ذات الرافعة من 2x إلى 125x.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "bitcoin-atm-fee-calculator",
    esSlug: "calculadora-comisiones-cajeros-bitcoin",
    deSlug: "bitcoin-automat-gebuehren-rechner",
    frSlug: "calculateur-frais-distributeur-bitcoin",
    ptSlug: "calculadora-taxas-caixa-eletronico-bitcoin",
    itSlug: "calcolatore-commissioni-bancomat-bitcoin",
    nlSlug: "bitcoin-automaat-kosten-calculator",
    plSlug: "kalkulator-prowizji-bitomatow",
    trSlug: "bitcoin-atm-komisyon-hesaplama",
    svSlug: "bitcoin-bankomat-avgift-kalkylator",
    roSlug: "calculator-comisioane-bancomat-bitcoin",
    idSlug: "kalkulator-biaya-atm-bitcoin",
    ruSlug: "kalkulyator-komissij-kriptomatov-bitcoin",
    ukSlug: "kalkulyator-komisiy-kryptomativ-bitcoin",
    viSlug: "may-tinh-phi-cay-atm-bitcoin",
    jaSlug: "bitcoin-atm-tesuuryou-keisanki",
    nameEn: "Bitcoin ATM Fee Calculator",
    nameEs: "Calculadora de Comisiones de Cajeros Bitcoin",
    nameDe: "Bitcoin-ATM-Gebührenrechner",
    nameFr: "Calculateur Frais Distributeur Bitcoin",
    namePt: "Calculadora Taxas Caixa Eletrônico Bitcoin (ATM)",
    nameIt: "Calcolatore Commissioni Bancomat Bitcoin (ATM)",
    nameNl: "Bitcoin Geldautomaat Kosten Calculator",
    namePl: "Kalkulator Prowizji Bitomatów (ATM)",
    nameTr: "Bitcoin ATM Komisyon Hesaplama",
    nameSv: "Bitcoin Bankomat Avgift Kalkylator",
    nameRo: "Calculator Comisioane Bancomat (ATM) Bitcoin",
    nameId: "Kalkulator Biaya ATM Bitcoin",
    nameRu: "Калькулятор Комиссий Криптоматов Bitcoin (ATM)",
    nameUk: "Калькулятор Комісій Криптоматів Bitcoin (ATM)",
    nameVi: "Máy Tính Phí Cây ATM Bitcoin",
    nameJa: "ビットコインATM手数料計算機",
    descEn: "Compare true costs of Bitcoin ATMs versus crypto exchange purchases.",
    descEs: "Compara los costos reales de cajeros automáticos Bitcoin versus exchanges.",
    descDe: "Berechne die wahren Kosten von Bitcoin-Geldautomaten im Vergleich zu Krypto-Börsen.",
    descFr: "Comparez les coûts réels des distributeurs Bitcoin (ATM) face aux plateformes d'échange.",
    descPt: "Compare os custos reais e spreads ocultos de caixas eletrônicos de Bitcoin versus corretoras.",
    descIt: "Confronta i costi reali e gli spread occulti dei bancomat fisici di Bitcoin rispetto all'acquisto su exchange.",
    descNl: "Bereken de verborgen opslagen en transactiekosten van fysieke Bitcoin-automaten (BTM) vergeleken met exchanges.",
    descPl: "Oblicz realne prowizje i ukryte spready fizycznych bitomatów w Polsce w porównaniu z giełdami krypto.",
    descTr: "Fiziksel Bitcoin ATM'lerinin nakit alış ve satışlarındaki gerçek komisyonlarını ve döviz makaslarını hesaplayın.",
    descSv: "Beräkna verkliga avgifter och spread vid köp av Bitcoin via fysiska krypto-bankomater (BTM).",
    descRo: "Calculează comisioanele reale și marja de curs percepute de bancomatele Bitcoin (BTM) fizice.",
    descId: "Hitung total biaya transaksi dan selisih kurs saat membeli Bitcoin tunai di ATM kripto fisik.",
    descRu: "Рассчитайте реальные комиссии и наценку обменного курса при покупке Bitcoin за наличные в физических криптоматах.",
    descUk: "Розрахуйте реальні комісії та націнку обмінного курсу під час купівлі Bitcoin за готівку у криптоматах.",
    descVi: "Tính toán các khoản phí ẩn và chênh lệch tỷ giá khi mua hoặc bán Bitcoin tại các cây ATM vật lý.",
    descJa: "物理ビットコインATM利用時に発生するスプレッド、運営者手数料、実勢取引所価格との隠れコスト差を可視化。",
    icon: "🏧",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "bitcoin-atm-sususryo-gyesangi",
    nameKo: "비트코인 ATM 수수료 계산기",
    descKo: "오프라인 비트코인 ATM 이용 시 발생하는 스프레드, 운영 수수료와 거래소 대비 숨은 프리미엄 분석.",
    categoryKo: "계산기",
    zhSlug: "bitcoin-atm-shouxufei-jisuanqi",
    nameZh: "比特币ATM机手续费与溢价计算器",
    descZh: "解析线下加密货币ATM机购买的隐形点差、服务费率以及相对于主流交易所的真实溢价成本。",
    categoryZh: "计算器",
    arSlug: "hasibat-rusum-sarraf-bitcoin-atm",
    nameAr: "حاسبة رسوم الصراف الآلي للبيتكوين ATM",
    descAr: "قارن التكاليف والرسوم المرتفعة لأجهزة الصراف الآلي للبيتكوين مع عمولات المنصات الرقمية المعتمدة.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "bitcoin-wealth-percentile",
    esSlug: "calculadora-percentil-riqueza-bitcoin",
    deSlug: "bitcoin-reichweiten-perzentil-rechner",
    frSlug: "calculateur-percentile-richesse-bitcoin",
    ptSlug: "calculadora-percentil-riqueza-bitcoin",
    itSlug: "calcolatore-percentile-ricchezza-bitcoin",
    nlSlug: "bitcoin-rijkdom-percentiel-calculator",
    plSlug: "kalkulator-percentyla-bogactwa-bitcoin",
    trSlug: "bitcoin-servet-yuzdelik-dilim-hesaplama",
    svSlug: "bitcoin-formogenhet-percentil-kalkylator",
    roSlug: "calculator-percentila-bogatie-bitcoin",
    idSlug: "kalkulator-persentil-kekayaan-bitcoin",
    ruSlug: "kalkulyator-procentilya-bogatstva-bitcoin",
    ukSlug: "kalkulyator-protsentylu-bahatstva-bitcoin",
    viSlug: "may-tinh-xep-hang-giau-co-bitcoin",
    jaSlug: "bitcoin-shisan-paasentairu-jun-i-keisanki",
    nameEn: "Bitcoin Wealth Percentile",
    nameEs: "Percentil de Riqueza en Bitcoin",
    nameDe: "Bitcoin-Vermögensperzentil-Rechner",
    nameFr: "Calculateur Percentile Richesse Bitcoin",
    namePt: "Calculadora de Percentil de Riqueza Bitcoin",
    nameIt: "Calcolatore Percentile di Ricchezza Bitcoin",
    nameNl: "Bitcoin Rijkdom Percentiel Calculator",
    namePl: "Kalkulator Percentyla Bogactwa Bitcoin",
    nameTr: "Bitcoin Servet Yüzdelik Dilim Hesaplama",
    nameSv: "Bitcoin Förmögenhet Percentil Kalkylator",
    nameRo: "Calculator Percentilă Avuție Bitcoin",
    nameId: "Kalkulator Persentil Kekayaan Bitcoin",
    nameRu: "Калькулятор Процентиля Богатства Bitcoin",
    nameUk: "Калькулятор Процентиля Багатства Bitcoin",
    nameVi: "Máy Tính Thứ Hạng Giàu Có Bitcoin (Percentile)",
    nameJa: "ビットコイン資産階層・保有順位計算機",
    descEn: "See where your Bitcoin stack ranks against the global distribution.",
    descEs: "Descubre en qué rango se sitúa tu tenencia de Bitcoin en la distribución global.",
    descDe: "Finde heraus, zu welchem globalen Perzentil der Bitcoin-Besitzer du gehörst.",
    descFr: "Situez votre portefeuille Bitcoin dans la distribution mondiale des détenteurs.",
    descPt: "Veja em qual percentil global de detentores de Bitcoin sua carteira se posiciona on-chain.",
    descIt: "Scopri in quale percentile mondiale di possessori di Bitcoin si colloca il saldo del tuo wallet on-chain.",
    descNl: "Ontdek in welk wereldwijd percentiel van Bitcoin-houders jouw walletbalans zich bevindt.",
    descPl: "Sprawdź, w którym globalnym percentylu posiadaczy Bitcoina znajduje się saldo Twojego portfela on-chain.",
    descTr: "Cüzdanınızdaki Bitcoin miktarının küresel on-chain varlık dağılımında hangi yüzdelik dilimde yer aldığını öğrenin.",
    descSv: "Se vilken global förmögenhetspercentil din plånbok tillhör baserat på on-chain data.",
    descRo: "Află în ce percentilă globală te situezi în rândul deținătorilor de Bitcoin în funcție de cantitatea deținută.",
    descId: "Ketahui peringkat persentil dompet Bitcoin Anda di tingkat dunia berdasarkan data on-chain blockchain.",
    descRu: "Узнайте свой мировой процентиль среди держателей Bitcoin на основе ончейн-распределения адресов блокчейна.",
    descUk: "Дізнайтеся свій світовий процентиль серед власників Bitcoin на основі ончейн-розподілу адрес блокчейну.",
    descVi: "Nhập số lượng coin của bạn để khám phá thứ hạng của bạn trong cộng đồng sở hữu Bitcoin toàn cầu theo dữ liệu on-chain.",
    descJa: "オンチェーンデータに基づき、あなたのBTC保有量が世界中の全ビットコインホルダーの中で上位何%に位置するかを判定。",
    icon: "👑",
    category: "market",
    categoryEs: "Mercado",
    categoryDe: "Markt",
    categoryFr: "Marché",
    categoryPt: "Mercado",
    categoryIt: "Mercato",
    categoryNl: "Markt",
    categoryPl: "Rynek",
    categoryTr: "Piyasa",
    categorySv: "Marknad",
    categoryRo: "Piață",
    categoryId: "Pasar",
    categoryRu: "Рынок",
    categoryUk: "Ринок",
    categoryVi: "Thị trường",
    categoryJa: "市場指標",
    koSlug: "bitcoin-jasan-sunwi-percentile-gyesangi",
    nameKo: "비트코인 자산 상위 백분위 순위 계산기",
    descKo: "온체인 주소 분포 데이터를 기반으로 내 비트코인 보유량이 전 세계 홀더 중 상위 몇 %인지 실시간 확인.",
    categoryKo: "시장 & 시세",
    zhSlug: "bitcoin-caifu-baifenwei-paiming-jisuanqi",
    nameZh: "比特币财富持币排名百分位计算器",
    descZh: "基于链上UTXO地址分布大数据，查询当前持币数量在全球所有比特币持有者中所处的财富百分位层级。",
    categoryZh: "市场行情",
    arSlug: "hasibat-al-sharihah-al-mi-awiyah-li-tharwat-bitcoin",
    nameAr: "حاسبة النسبة المئوية لثروة حاملي البيتكوين",
    descAr: "اكتشف ترتيبك ونسبتك المئوية بين جميع حاملي البيتكوين حول العالم بناءً على رصيد محفظتك على الشبكة.",
    categoryAr: "السوق والأسعار",
  },
  {
    enSlug: "crypto-average-down-calculator",
    esSlug: "calculadora-promediar-a-la-baja-cripto",
    deSlug: "krypto-verbilligen-rechner",
    frSlug: "calculateur-moyenne-a-la-baisse-crypto",
    ptSlug: "calculadora-preco-medio-cripto",
    itSlug: "calcolatore-prezzo-medio-crypto",
    nlSlug: "crypto-gemiddelde-aankoopprijs-calculator",
    plSlug: "kalkulator-usredniania-ceny-krypto",
    trSlug: "kripto-maliyet-dusurme-hesaplama",
    svSlug: "krypto-snitta-ner-kalkylator",
    roSlug: "calculator-scadere-pret-mediu-crypto",
    idSlug: "kalkulator-average-down-kripto",
    ruSlug: "kalkulyator-usredneniya-ceny-kriptovalyuty",
    ukSlug: "kalkulyator-userednennya-tsiny-krypto",
    viSlug: "may-tinh-trung-binh-gia-crypto",
    jaSlug: "angoushisan-nankai-heikin-shutoku-tanka-keisanki",
    nameEn: "Crypto Average Down Calculator",
    nameEs: "Calculadora para Promediar a la Baja",
    nameDe: "Krypto-Verbilligen-Rechner",
    nameFr: "Calculateur Moyenne à la Baisse Crypto",
    namePt: "Calculadora de Preço Médio (DCA em Queda)",
    nameIt: "Calcolatore Prezzo Medio di Carico (PMC Crypto)",
    nameNl: "Crypto Gemiddelde Aankoopprijs (Break-Even)",
    namePl: "Kalkulator Uśredniania Ceny (Break-Even)",
    nameTr: "Kripto Maliyet Düşürme (Average Down) Hesaplama",
    nameSv: "Krypto Snitta Ner (Average Down) Kalkylator",
    nameRo: "Calculator Scădere Preț Mediu Crypto",
    nameId: "Kalkulator Average Down Kripto",
    nameRu: "Калькулятор Усреднения Цены Криптовалюты",
    nameUk: "Калькулятор Усереднення Ціни Криптовалюти",
    nameVi: "Máy Tính Trung Bình Giá Crypto (DCA Down)",
    nameJa: "暗号資産ナンピン・平均取得単価計算機",
    descEn: "Calculate break-even price and average cost basis across multiple crypto purchases.",
    descEs: "Calcula el precio de equilibrio y costo promedio entre múltiples compras.",
    descDe: "Berechne deinen durchschnittlichen Einstiegskurs über mehrere Nachkäufe.",
    descFr: "Calculez votre prix de revient moyen et seuil de rentabilité après rachats en baisse.",
    descPt: "Calcule seu novo preço médio ponderado (preço de equilíbrio) após recompras na queda.",
    descIt: "Calcola il tuo nuovo prezzo medio ponderato dopo acquisti al ribasso e scopri il livello di pareggio (Break-Even).",
    descNl: "Bereken je nieuwe gemiddelde aankoopprijs na bijkopen op lagere niveaus en ontdek je break-even punt.",
    descPl: "Oblicz nową średnią cenę zakupu po dokupieniu na spadkach (Average Down) i wyznacz poziom wyjścia na zero.",
    descTr: "Düşüşlerde ek alım yaparak yeni ortalama maliyetinizi ve kâra geçiş (başabaş) noktanızı anında belirleyin.",
    descSv: "Beräkna ditt nya genomsnittliga inköpspris och break-even-kurs när du köper mer i nedgångar.",
    descRo: "Află noul preț mediu de intrare când cumperi în scădere (dollar-cost averaging pe pierdere).",
    descId: "Hitung harga beli rata-rata baru dan target break-even saat membeli koin tambahan saat harga terkoreksi turun.",
    descRu: "Рассчитайте новую среднюю цену входа и порог безубыточности при докупке монет на просадке рынка (Buy the Dip).",
    descUk: "Розрахуйте нову середню ціну входу та точку беззбитковості при докупці монет на просіданні ринку (Buy the Dip).",
    descVi: "Tính toán mức giá vào lệnh trung bình mới và điểm hòa vốn sau khi mua thêm khi thị trường điều chỉnh giảm.",
    descJa: "下落相場での追加購入（ナンピン買い）による新平均取得価格と損益分岐点（ブレイクイーブン）を正確に試算。",
    icon: "📉",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "crypto-multhagi-pyeongdan-gyesangi",
    nameKo: "암호화폐 물타기·평균단가 계산기",
    descKo: "하락장에서 분할 추가 매수(물타기) 시 새로운 평균 매입 단가와 본전 회복 손익분기점을 정밀 계산.",
    categoryKo: "계산기",
    zhSlug: "crypto-bancang-pingjunjia-jisuanqi",
    nameZh: "加密货币补仓拉低均价计算器",
    descZh: "在震荡或下跌行情中分批补仓加仓，精确计算最新持仓综合成本价以及解套回本平衡点。",
    categoryZh: "计算器",
    arSlug: "hasibat-tawseet-al-taklifah-average-down",
    nameAr: "حاسبة خفض متوسط سعر الشراء",
    descAr: "احسب متوسط سعر الشراء الجديد بعد التعزيز والشراء عند الهبوط ونقطة التعادل لاستعادة رأس المال.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "bitcoin-bear-market-calculator",
    esSlug: "calculadora-mercado-bajista-bitcoin",
    deSlug: "bitcoin-baerenmarkt-rechner",
    frSlug: "calculateur-marche-baissier-bitcoin",
    ptSlug: "calculadora-mercado-baixa-bitcoin",
    itSlug: "calcolatore-mercato-ribassista-bitcoin",
    nlSlug: "bitcoin-bear-market-bodem-calculator",
    plSlug: "kalkulator-dna-bessy-bitcoin",
    trSlug: "bitcoin-ayi-piyasasi-dip-hesaplama",
    svSlug: "bitcoin-bjornmarknad-botten-kalkylator",
    roSlug: "calculator-piata-bear-minim-bitcoin",
    idSlug: "kalkulator-dasar-bear-market-bitcoin",
    ruSlug: "kalkulyator-dna-medvezhego-rynka-bitcoin",
    ukSlug: "kalkulyator-dna-vedmezhoho-rynku-bitcoin",
    viSlug: "may-tinh-day-thi-truong-gau-bitcoin",
    jaSlug: "bitcoin-beaa-maaketto-sokone-keisanki",
    nameEn: "Bitcoin Bear Market Calculator",
    nameEs: "Calculadora de Mercado Bajista de Bitcoin",
    nameDe: "Bitcoin-Bärenmarkt-Rechner",
    nameFr: "Calculateur Marché Baissier Bitcoin",
    namePt: "Calculadora de Fundo do Bear Market Bitcoin",
    nameIt: "Calcolatore Minimo del Bear Market Bitcoin",
    nameNl: "Bitcoin Bear Market Bodem Calculator",
    namePl: "Kalkulator Dołka Bessy Bitcoin",
    nameTr: "Bitcoin Ayı Piyasası Dip Hesaplama",
    nameSv: "Bitcoin Björnmarknad Botten Kalkylator",
    nameRo: "Calculator Minim Piață Bear Bitcoin",
    nameId: "Kalkulator Dasar Bear Market Bitcoin",
    nameRu: "Калькулятор Дна Медвежьего Рынка Bitcoin",
    nameUk: "Калькулятор Дна Ведмежого Ринку Bitcoin",
    nameVi: "Máy Tính Đáy Thị Trường Gấu Bitcoin",
    nameJa: "ビットコイン弱気相場・底値予測計算機",
    descEn: "Analyze historical drawdowns and identify historical bear market accumulation zones.",
    descEs: "Analiza caídas históricas e identifica zonas de acumulación en mercados bajistas.",
    descDe: "Analysiere historische Drawdowns und simuliere mögliche Bärenmarkt-Tiefs.",
    descFr: "Analysez les baisses historiques et identifiez les zones idéales d'accumulation en bear market.",
    descPt: "Analise quedas históricas e identifique as zonas cíclicas ideais de acumulação em mercados de baixa.",
    descIt: "Analizza i crolli percentuali dei precedenti inverni crypto e modella le zone storiche ideali di accumulazione.",
    descNl: "Modelleer de procentuele dalingen van eerdere crypto winters (-84% / -77%) en identificeer accumulatiezones.",
    descPl: "Modeluj procentowe spadki z poprzednich rynków niedźwiedzia (-84% / -77%) i wyznaczaj strefy akumulacji.",
    descTr: "Önceki ayı piyasalarında yaşanan -%84 ve -%77'lik tarihi düşüşleri modelleyerek olası dip birikim aralıklarını analiz edin.",
    descSv: "Analysera historiska korrektioner på -84 % och -77 % för att identifiera potentiella bottennivåer.",
    descRo: "Analizează corecțiile istorice ale pieței bear (-85%, -77%) pentru a estima potențialul minim de ciclu.",
    descId: "Analisis koreksi historis pasar bear terdahulu (-84%, -77%) untuk memperkirakan potensi dasar siklus.",
    descRu: "Анализ исторических коррекций прошлых медвежьих циклов (-84%, -77%) для определения вероятного дна рынка.",
    descUk: "Аналіз історичних корекцій минулих ведмежих циклів (-84%, -77%) для визначення ймовірного дна ринку.",
    descVi: "Phân tích độ sâu của các đợt downtrend lịch sử (-84%, -77%) để ước tính các vùng hỗ trợ và tạo đáy tiềm năng.",
    descJa: "過去の歴史的ドローダウン（-84%、-77%等）を分析し、サイクルの底値支持線（サポートライン）を予測。",
    icon: "🐻",
    category: "market",
    categoryEs: "Mercado",
    categoryDe: "Markt",
    categoryFr: "Marché",
    categoryPt: "Mercado",
    categoryIt: "Mercato",
    categoryNl: "Markt",
    categoryPl: "Rynek",
    categoryTr: "Piyasa",
    categorySv: "Marknad",
    categoryRo: "Piață",
    categoryId: "Pasar",
    categoryRu: "Рынок",
    categoryUk: "Ринок",
    categoryVi: "Thị trường",
    categoryJa: "市場指標",
    koSlug: "bitcoin-yaksejang-badak-gyesangi",
    nameKo: "비트코인 하락장·바닥가 예측 계산기",
    descKo: "과거 4년 주기 사이클의 역사적 최대 하락폭(-84%, -77% 등)을 분석하여 잠재적 바닥 지지선 예측.",
    categoryKo: "시장 & 시세",
    zhSlug: "bitcoin-xiongshi-dibu-yuce-jisuanqi",
    nameZh: "比特币熊市底部预测计算器",
    descZh: "复盘历史4年周期的最大跌幅(-84%、-77%等)，根据周期顶点推算潜在周期筑底强支撑区间。",
    categoryZh: "市场行情",
    arSlug: "hasibat-qaa-al-souq-al-habita-bitcoin",
    nameAr: "حاسبة قاع السوق الهابطة للبيتكوين",
    descAr: "تقدير القيعان المحتملة ومستويات الدعم للبيتكوين بناءً على نسب التراجع القصوى في الدورات الهابطة السابقة.",
    categoryAr: "السوق والأسعار",
  },
  {
    enSlug: "crypto-exchange-fee-calculator",
    esSlug: "calculadora-comisiones-exchanges-cripto",
    deSlug: "krypto-boersen-gebuehren-rechner",
    frSlug: "comparateur-frais-plateformes-crypto",
    ptSlug: "comparador-taxas-corretoras-cripto",
    itSlug: "confronto-commissioni-exchange-crypto",
    nlSlug: "crypto-exchange-kosten-vergelijker",
    plSlug: "porownywarka-prowizji-gield-krypto",
    trSlug: "kripto-borsa-komisyon-karsilastirma",
    svSlug: "krypto-bors-avgift-jamforelse",
    roSlug: "calculator-comisioane-burse-crypto",
    idSlug: "perbandingan-biaya-exchange-kripto",
    ruSlug: "sravnenie-komissij-kriptobirzh",
    ukSlug: "porivnyannya-komisiy-kryptobirzh",
    viSlug: "so-sanh-phi-giao-dich-san-crypto",
    jaSlug: "angoushisan-torihikijo-tesuuryou-hikaku",
    nameEn: "Crypto Exchange Fee Calculator",
    nameEs: "Calculadora de Comisiones de Exchanges",
    nameDe: "Krypto-Börsen-Gebührenvergleich",
    nameFr: "Comparateur de Frais Plateformes Crypto",
    namePt: "Comparador de Taxas Corretoras Cripto",
    nameIt: "Confronto Commissioni Exchange Crypto",
    nameNl: "Crypto Exchange Kosten Vergelijker",
    namePl: "Porównywarka Prowizji Giełd Krypto",
    nameTr: "Kripto Borsa Komisyon Karşılaştırma",
    nameSv: "Krypto Börs Avgift Jämförelse",
    nameRo: "Calculator Comisioane Burse Crypto",
    nameId: "Perbandingan Biaya Exchange Kripto",
    nameRu: "Сравнение Комиссий Криптобирж",
    nameUk: "Порівняння Комісій Криптобірж",
    nameVi: "So Sánh Phí Giao Dịch Sàn Crypto",
    nameJa: "暗号資産取引所手数料比較ツール",
    descEn: "Compare spot and taker fees across Binance, Coinbase, Kraken, and more.",
    descEs: "Compara comisiones spot y taker entre Binance, Coinbase, Kraken y más.",
    descDe: "Vergleiche Handelsgebühren führender Krypto-Börsen und spare bares Geld.",
    descFr: "Comparez les frais spot, maker et taker entre Binance, Coinbase, Kraken et Bitvavo.",
    descPt: "Compare taxas spot, maker e taker entre Binance, Mercado Bitcoin, Coinbase e Kraken.",
    descIt: "Confronta le commissioni spot, maker e taker tra Binance, Young Platform, Coinbase, Bybit e Kraken.",
    descNl: "Vergelijk spot-, maker- en taker-kosten tussen Bitvavo, Binance, Coinbase, Bybit en Kraken.",
    descPl: "Porównaj opłaty spot, zlecenia maker i taker na Binance, Zonda (BitBay), Kraken, Coinbase i Bybit.",
    descTr: "Binance, Paribu, BtcTurk, Bybit ve KuCoin spot alım-satım, piyasa yapıcı ve alıcı komisyon oranlarını karşılaştırın.",
    descSv: "Jämför maker- och taker-avgifter mellan ledande svenska och internationella kryptobörser.",
    descRo: "Compară comisioanele maker/taker de tranzacționare pe Binance, Bybit, Kraken, Coinbase și OKX.",
    descId: "Bandingkan biaya trading maker dan taker antara Indodax, Tokocrypto, Binance, Bybit, dan exchange lainnya.",
    descRu: "Сравните торговые комиссии мейкера и тейкера на Bybit, Binance, OKX, BingX и других ведущих криптобиржах.",
    descUk: "Порівняйте торгові комісії мейкера і тейкера на Binance, Bybit, OKX, WhiteBIT та інших провідних біржах.",
    descVi: "So sánh biểu phí Maker và Taker của các sàn giao dịch lớn: Binance, OKX, Bybit, KuCoin, Gate.io.",
    descJa: "国内外の主要暗号資産取引所におけるMaker（指値）およびTaker（成行）手数料を瞬時に横断比較。",
    icon: "🏢",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "crypto-georaeso-sususryo-bigyo",
    nameKo: "국내외 암호화폐 거래소 수수료 비교",
    descKo: "업비트, 빗썸, 바이낸스, 바이비트 등 주요 거래소의 메이커(지정가) 및 테이커(시장가) 수수료를 한눈에 비교.",
    categoryKo: "계산기",
    zhSlug: "crypto-jiaoyisuo-shouxufei-duibi",
    nameZh: "全球加密货币交易所手续费对比",
    descZh: "全面对比币安(Binance)、OKX、Bybit等主流交易所的Maker挂单与Taker吃单费率及VIP折扣。",
    categoryZh: "计算器",
    arSlug: "muqaranat-rusum-manassat-al-tadavul",
    nameAr: "مقارنة رسوم منصات تداول العملات الرقمية",
    descAr: "مقارنة شاملة لرسوم الصانع (Maker) والآخذ (Taker) عبر أشهر منصات التداول العالمية والإقليمية.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "bitcoin-stock-to-flow",
    esSlug: "modelo-stock-to-flow-bitcoin",
    deSlug: "bitcoin-stock-to-flow-modell",
    frSlug: "modele-stock-to-flow-bitcoin",
    ptSlug: "modelo-stock-to-flow-bitcoin",
    itSlug: "modello-stock-to-flow-bitcoin",
    nlSlug: "bitcoin-stock-to-flow-model",
    plSlug: "model-stock-to-flow-bitcoin",
    trSlug: "bitcoin-stock-to-flow-modeli",
    svSlug: "bitcoin-stock-to-flow-modell",
    roSlug: "model-stock-to-flow-bitcoin",
    idSlug: "model-stock-to-flow-bitcoin",
    ruSlug: "model-stock-to-flow-bitcoin",
    ukSlug: "model-stock-to-flow-bitcoin",
    viSlug: "mo-hinh-stock-to-flow-bitcoin",
    jaSlug: "bitcoin-stock-to-flow-s2f-moderu",
    nameEn: "Bitcoin Stock-to-Flow Model",
    nameEs: "Modelo Stock-to-Flow de Bitcoin",
    nameDe: "Bitcoin Stock-to-Flow Modell (S2F)",
    nameFr: "Modèle Stock-to-Flow Bitcoin",
    namePt: "Modelo Stock-to-Flow Bitcoin (S2F)",
    nameIt: "Modello Stock-to-Flow Bitcoin (S2F)",
    nameNl: "Bitcoin Stock-to-Flow Model (S2F)",
    namePl: "Model Stock-to-Flow Bitcoin (S2F)",
    nameTr: "Bitcoin Stock-to-Flow Modeli (S2F)",
    nameSv: "Bitcoin Stock-to-Flow Modell (S2F)",
    nameRo: "Model Stock-to-Flow (S2F) Bitcoin",
    nameId: "Model Stock-to-Flow (S2F) Bitcoin",
    nameRu: "Модель Stock-to-Flow (S2F) Bitcoin",
    nameUk: "Модель Stock-to-Flow (S2F) Bitcoin",
    nameVi: "Mô Hình Stock-to-Flow (S2F) Bitcoin",
    nameJa: "ビットコインStock-to-Flow（S2F）モデル",
    descEn: "Interactive S2F price deflection chart and scarcity valuation model.",
    descEs: "Gráfico interactivo de deflexión del precio S2F y modelo de escasez.",
    descDe: "Berechne den theoretischen Modellpreis von Bitcoin basierend auf Knappheit.",
    descFr: "Graphique interactif du modèle S2F et valorisation théorique basée sur la rareté.",
    descPt: "Gráfico interativo do modelo S2F de PlanB e valorização teórica baseada em escassez.",
    descIt: "Grafico interattivo del modello S2F di PlanB e valutazione teorica del prezzo basata sulla scarsità quantitativa.",
    descNl: "Interactieve grafiek van PlanB's Stock-to-Flow model en theoretische prijsbepaling op basis van schaarste.",
    descPl: "Interaktywny wykres modelu S2F PlanB i teoretyczna wycena ceny Bitcoina w oparciu o wskaźnik rzadkości.",
    descTr: "PlanB'nin meşhur S2F modeliyle Bitcoin'in kıtlık katsayısına dayalı teorik değerlemesini anlık spot fiyatla kıyaslayın.",
    descSv: "Jämför Bitcoins teoretiska värde baserat på PlanB:s berömda S2F-bristmodell med spotpriset.",
    descRo: "Evaluează modelul clasic Stock-to-Flow al lui PlanB și proiecțiile de preț bazate pe raritatea Bitcoin.",
    descId: "Evaluasi model kelangkaan Stock-to-Flow legendaris dari PlanB dan proyeksi harga Bitcoin jangka panjang.",
    descRu: "Оценка классической модели дефицита Stock-to-Flow от PlanB и долгосрочные прогнозы стоимости Bitcoin.",
    descUk: "Оцінка класичної моделі дефіцитності Stock-to-Flow від PlanB та довгострокові прогнози вартості Bitcoin.",
    descVi: "Đánh giá mô hình khan hiếm Stock-to-Flow của PlanB và các dự phóng định giá dài hạn của Bitcoin.",
    descJa: "PlanBが考案した希少性指標Stock-to-Flowモデルに基づくビットコインの長期理論価格バンドを追跡・検証。",
    icon: "📊",
    category: "market",
    categoryEs: "Mercado",
    categoryDe: "Markt",
    categoryFr: "Marché",
    categoryPt: "Mercado",
    categoryIt: "Mercato",
    categoryNl: "Markt",
    categoryPl: "Rynek",
    categoryTr: "Piyasa",
    categorySv: "Marknad",
    categoryRo: "Piață",
    categoryId: "Pasar",
    categoryRu: "Рынок",
    categoryUk: "Ринок",
    categoryVi: "Thị trường",
    categoryJa: "市場指標",
    koSlug: "bitcoin-stock-to-flow-s2f-model",
    nameKo: "비트코인 Stock-to-Flow(S2F) 모델",
    descKo: "비트코인의 희소성과 반감기 주기를 기반으로 한 PlanB의 장기 가격 예측 밴드 실시간 추적.",
    categoryKo: "시장 & 시세",
    zhSlug: "bitcoin-s2f-cuncun-chanchubi-moxing",
    nameZh: "比特币S2F存量产量比估值模型",
    descZh: "基于PlanB提出的Stock-to-Flow稀缺性模型，实时跟踪比特币理论估值通道与减半后供应冲击轨迹。",
    categoryZh: "市场行情",
    arSlug: "namudhaj-stock-to-flow-s2f-bitcoin",
    nameAr: "نموذج Stock-to-Flow للبيتكوين S2F",
    descAr: "تتبع نموذج S2F الشهير لتسعير البيتكوين بناءً على معدل الإنتاج السنوي والندرة الرياضية.",
    categoryAr: "السوق والأسعار",
  },
  {
    enSlug: "bitcoin-retirement-calculator",
    esSlug: "calculadora-jubilacion-bitcoin",
    deSlug: "bitcoin-altersvorsorge-rechner",
    frSlug: "calculateur-retraite-bitcoin",
    ptSlug: "calculadora-aposentadoria-bitcoin",
    itSlug: "calcolatore-pensione-bitcoin",
    nlSlug: "bitcoin-pensioen-fire-calculator",
    plSlug: "kalkulator-emerytury-fire-bitcoin",
    trSlug: "bitcoin-emeklilik-fire-hesaplama",
    svSlug: "bitcoin-pension-fire-kalkylator",
    roSlug: "calculator-pensie-fire-bitcoin",
    idSlug: "kalkulator-pensiun-fire-bitcoin",
    ruSlug: "kalkulyator-pensii-i-fire-na-bitcoin",
    ukSlug: "kalkulyator-pensiyi-ta-fire-na-bitcoin",
    viSlug: "may-tinh-nghi-huu-va-fire-voi-bitcoin",
    jaSlug: "bitcoin-taishoku-fire-keisanki",
    nameEn: "Bitcoin Retirement Calculator",
    nameEs: "Calculadora de Jubilación con Bitcoin",
    nameDe: "Bitcoin-Altersvorsorge-Rechner",
    nameFr: "Calculateur Retraite avec Bitcoin",
    namePt: "Calculadora de Aposentadoria com Bitcoin (FIRE)",
    nameIt: "Calcolatore Pensione e Libertà Finanziaria Bitcoin",
    nameNl: "Bitcoin Pensioen & FIRE Calculator",
    namePl: "Kalkulator Emerytury i FIRE z Bitcoinem",
    nameTr: "Bitcoin ile Erken Emeklilik (FIRE) Hesaplama",
    nameSv: "Bitcoin Pension & FIRE Kalkylator",
    nameRo: "Calculator Pensie & FIRE Bitcoin",
    nameId: "Kalkulator Pensiun & FIRE Bitcoin",
    nameRu: "Калькулятор Пенсии и FIRE на Bitcoin",
    nameUk: "Калькулятор Пенсії та FIRE на Bitcoin",
    nameVi: "Máy Tính Nghỉ Hưu & Tự Do Tài Chính (FIRE) với Bitcoin",
    nameJa: "ビットコインリタイア＆FIRE計算機",
    descEn: "Plan financial independence (FIRE) with Bitcoin using safe withdrawal rates.",
    descEs: "Planifica tu libertad financiera (FIRE) viviendo de Bitcoin con tasas de retiro seguras.",
    descDe: "Plane deine finanzielle Freiheit (FIRE) mit einer Bitcoin-basierten Rente.",
    descFr: "Planifiez votre indépendance financière (FIRE) et retraite en vivant de vos Bitcoins.",
    descPt: "Planeje sua independência financeira e aposentadoria vivendo de Bitcoin com taxas de saque seguras.",
    descIt: "Pianifica la tua indipendenza finanziaria e il pensionamento anticipato (FIRE) vivendo di Bitcoin con tassi di prelievo sicuri.",
    descNl: "Plan je financiële onafhankelijkheid en vervroegd pensioen (FIRE) met Bitcoin en veilige opnamepercentages.",
    descPl: "Zaplanuj niezależność finansową i wcześniejszą emeryturę (ruch FIRE) z Bitcoinem przy bezpiecznej stopie wypłat.",
    descTr: "Bitcoin birikimlerinizle finansal özgürlük ve erken emeklilik (FIRE) hedefinizi güvenli yıllık çekim oranıyla planlayın.",
    descSv: "Planera din ekonomiska frihet och tidiga pensionering (FIRE) med Bitcoin och säker uttagsränta (SWR).",
    descRo: "Calculează de câți Bitcoin ai nevoie pentru a te pensiona anticipat (FIRE) pe baza unei rate sigure de retragere.",
    descId: "Hitung berapa banyak Bitcoin yang Anda perlukan untuk pensiun dini mandiri finansial (FIRE).",
    descRu: "Рассчитайте, сколько Bitcoin необходимо для раннего выхода на пенсию и финансовой независимости (FIRE).",
    descUk: "Розрахуйте, скільки Bitcoin необхідно для раннього виходу на пенсію та фінансової незалежності (FIRE).",
    descVi: "Tính toán số lượng Bitcoin cần thiết để đạt độc lập tài chính và nghỉ hưu sớm theo quy tắc rút tiền an toàn 4%.",
    descJa: "トリニティ・スタディの4%ルールとビットコイン成長モデルを組み合わせ、早期退職（FIRE）に必要な目標資産額を試算。",
    icon: "🎯",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "bitcoin-euntoe-fire-gyesangi",
    nameKo: "비트코인 조기 은퇴 및 FIRE 계산기",
    descKo: "트리니티 스터디 4% 인출률 규칙과 비트코인 성장 모델을 결합하여 조기 은퇴(FIRE)에 필요한 목표 자산 산출.",
    categoryKo: "계산기",
    zhSlug: "bitcoin-tiqian-tuixiu-fire-jisuanqi",
    nameZh: "比特币提前退休(FIRE)财务自由计算器",
    descZh: "结合传统FIRE运动的4%安全提取率与比特币长期复利模型，测算实现提前退休所需BTC储备。",
    categoryZh: "计算器",
    arSlug: "hasibat-al-taqaoud-al-mubakkir-fire-bitcoin",
    nameAr: "حاسبة التقاعد المبكر والحرية المالية FIRE",
    descAr: "احسب كمية البيتكوين اللازمة لتحقيق التقاعد المبكر والحرية المالية استناداً إلى قاعدة السحب الآمن 4%.",
    categoryAr: "حاسبات",
  },
  {
    enSlug: "crypto-profit-target-calculator",
    esSlug: "calculadora-objetivo-ganancia-cripto",
    deSlug: "krypto-gewinnziel-rechner",
    frSlug: "calculateur-objectif-gain-crypto",
    ptSlug: "calculadora-alvo-lucro-cripto",
    itSlug: "calcolatore-target-profitto-crypto",
    nlSlug: "crypto-winstdoel-calculator",
    plSlug: "kalkulator-take-profit-krypto",
    trSlug: "kripto-kar-hedefi-take-profit-hesaplama",
    svSlug: "krypto-vinstmal-take-profit-kalkylator",
    roSlug: "calculator-tinta-profit-take-profit",
    idSlug: "kalkulator-target-profit-take-profit",
    ruSlug: "kalkulyator-celej-tejka-take-profit",
    ukSlug: "kalkulyator-tsiley-fiksatsiyi-prybutku",
    viSlug: "may-tinh-muc-tieu-chot-loi-take-profit",
    jaSlug: "angoushisan-ribaku-mokuhyou-keisanki",
    nameEn: "Profit Target Calculator",
    nameEs: "Calculadora de Objetivo de Ganancia",
    nameDe: "Krypto-Gewinnziel-Rechner",
    nameFr: "Calculateur d'Objectif de Gain Crypto",
    namePt: "Calculadora de Alvo de Lucro (Take Profit)",
    nameIt: "Calcolatore Target di Profitto (Take Profit)",
    nameNl: "Crypto Winstdoel (Take Profit) Calculator",
    namePl: "Kalkulator Celu Zysku (Take Profit)",
    nameTr: "Kripto Kâr Hedefi (Take Profit) Hesaplama",
    nameSv: "Krypto Vinstmål (Take Profit) Kalkylator",
    nameRo: "Calculator Țintă Profit & Take-Profit Crypto",
    nameId: "Kalkulator Target Profit (Take Profit) Kripto",
    nameRu: "Калькулятор Целей Тейк-Профита (Take Profit)",
    nameUk: "Калькулятор Цілей Тейк-Профіту (Take Profit)",
    nameVi: "Máy Tính Mục Tiêu Chốt Lời (Take Profit)",
    nameJa: "暗号資産利確目標（テイクプロフィット）計算機",
    descEn: "Calculate multiple tiered take-profit exit orders and risk-reward ratio.",
    descEs: "Calcula objetivos escalonados de toma de ganancias (Take Profit) y ratio riesgo/beneficio.",
    descDe: "Berechne gestaffelte Take-Profit-Ziele und dein Chance-Risiko-Verhältnis.",
    descFr: "Calculez vos objectifs échelonnés de prise de bénéfices (Take Profit) et ratio R/R.",
    descPt: "Defina ordens escalonadas de realização de lucros e calcule sua relação risco/retorno.",
    descIt: "Imposta ordini frazionati di presa di profitto (Scale-Out Take Profit) e calcola il rapporto rischio/rendimento.",
    descNl: "Stel getrapte winstdoelen in (Scale-Out Take Profit) en bereken je risico-rendementsverhouding vooraf.",
    descPl: "Ustalaj schodkowe zlecenia realizacji zysków (Scale-Out Take Profit) i obliczaj stosunek zysku do ryzyka.",
    descTr: "Kademeli kâr realizasyonu (Scale-Out Take Profit) hedeflerinizi ve risk-kazanç oranınızı işleme girmeden planlayın.",
    descSv: "Planera stegvisa vinsthemtagningar (Scale-Out Take Profit) och risk/reward-förhållande inför varje trade.",
    descRo: "Stabilește niveluri etapizate de ieșire (TP) și calculează profitul total acumulat la fiecare prag.",
    descId: "Tetapkan target take-profit bertahap dan hitung akumulasi keuntungan modal di setiap level harga.",
    descRu: "Установите ступенчатые цели фиксации прибыли и рассчитайте совокупный доход и соотношение риск/прибыль.",
    descUk: "Встановіть багаторівневі цілі фіксації прибутку та розрахуйте сукупний дохід і співвідношення ризик/прибуток.",
    descVi: "Thiết lập các mức chốt lời nhiều bậc (thang chốt lời) và tính toán mức giá bán bình quân cùng tổng lợi nhuận.",
    descJa: "複数段階での分割利確（ラダーエグジット）における平均売却単価と確定総利益をシミュレーション。",
    icon: "💰",
    category: "calculators",
    categoryEs: "Calculadoras",
    categoryDe: "Rechner",
    categoryFr: "Calculateurs",
    categoryPt: "Calculadoras",
    categoryIt: "Calcolatori",
    categoryNl: "Calculators",
    categoryPl: "Kalkulatory",
    categoryTr: "Hesaplayıcılar",
    categorySv: "Kalkylatorer",
    categoryRo: "Calculatoare",
    categoryId: "Kalkulator",
    categoryRu: "Калькуляторы",
    categoryUk: "Калькулятори",
    categoryVi: "Máy tính",
    categoryJa: "計算ツール",
    koSlug: "crypto-ikjeol-mokpyoga-take-profit-gyesangi",
    nameKo: "암호화폐 분할 익절(Take Profit) 목표 계산기",
    descKo: "다단계 분할 매도 전략(래더 엑시트)에 따른 평균 실현 가격과 최종 확정 순익 시뮬레이션.",
    categoryKo: "계산기",
    zhSlug: "crypto-fenpi-zhiying-take-profit-jisuanqi",
    nameZh: "加密货币分批止盈(Take Profit)目标规划计算器",
    descZh: "多阶梯阶梯式分批止盈(Ladder Exit)策略，精确测算各目标位执行后的加权平均出场价与累计兑现净收益。",
    categoryZh: "计算器",
    arSlug: "hasibat-ahdaf-jany-al-arbah-take-profit",
    nameAr: "حاسبة أهداف جني الأرباح Take Profit",
    descAr: "خطط لأوامر جني الأرباح المجزأة على مستويات سعرية متعددة واحسب متوسط سعر البيع ونسبة الأرباح المحققة.",
    categoryAr: "حاسبات",
  },
];

export function getMappingByEnSlug(enSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.enSlug === enSlug);
}

export function getMappingByEsSlug(esSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.esSlug === esSlug);
}

export function getMappingByDeSlug(deSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.deSlug === deSlug);
}

export function getEsUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getDeUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getEnUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getDeUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getEnUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getEsUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getMappingByFrSlug(frSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.frSlug === frSlug);
}

export function getFrUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getFrUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getFrUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getEnUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getEsUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getDeUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getMappingByPtSlug(ptSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.ptSlug === ptSlug);
}

export function getPtUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getPtUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getPtUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getPtUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getEnUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getEsUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getDeUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getFrUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getMappingByItSlug(itSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.itSlug === itSlug);
}

export function getItUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getItUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getItUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getItUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getItUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getEnUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getEsUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getDeUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getFrUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getPtUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getMappingByNlSlug(nlSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.nlSlug === nlSlug);
}

export function getNlUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getNlUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getNlUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getNlUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getNlUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getNlUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getEnUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getEsUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getDeUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getFrUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getPtUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getItUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getMappingByPlSlug(plSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.plSlug === plSlug);
}

export function getPlUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getPlUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getPlUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getPlUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getPlUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getPlUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getPlUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getEnUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getEsUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getDeUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getFrUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getPtUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getItUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getNlUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getMappingByTrSlug(trSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.trSlug === trSlug);
}

export function getTrUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getTrUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getTrUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getTrUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getTrUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getTrUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getTrUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getTrUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getEnUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getEsUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getDeUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getFrUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getPtUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getItUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getNlUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getPlUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getMappingBySvSlug(svSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.svSlug === svSlug);
}

export function getSvUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getSvUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getSvUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getSvUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getSvUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getSvUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getSvUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getSvUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getSvUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getEnUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getEsUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getDeUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getFrUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getPtUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getItUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getNlUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getPlUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getTrUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getMappingByRoSlug(roSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.roSlug === roSlug);
}

export function getRoUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getRoUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getRoUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getRoUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getRoUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getRoUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getRoUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getRoUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getRoUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getRoUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getEnUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getEsUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getDeUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getFrUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getPtUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getItUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getNlUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getPlUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getTrUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getSvUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getMappingByIdSlug(idSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.idSlug === idSlug);
}

export function getIdUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getIdUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getIdUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getIdUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getIdUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getIdUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getIdUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getIdUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getIdUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getIdUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getIdUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getEnUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getEsUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getDeUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getFrUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getPtUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getItUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getNlUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getPlUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getTrUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getSvUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getRoUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getMappingByRuSlug(ruSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.ruSlug === ruSlug);
}

export function getRuUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getRuUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getRuUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getRuUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getRuUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getRuUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getRuUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getRuUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getRuUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getRuUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getRuUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getRuUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getEnUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getEsUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getDeUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getFrUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getPtUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getItUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getNlUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getPlUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getTrUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getSvUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getRoUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getIdUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getMappingByUkSlug(ukSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.ukSlug === ukSlug);
}

export function getUkUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}

export function getUkUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}

export function getUkUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}

export function getUkUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}

export function getUkUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}

export function getUkUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}

export function getUkUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}

export function getUkUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}

export function getUkUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}

export function getUkUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}

export function getUkUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}

export function getUkUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}

export function getUkUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}

export function getEnUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getEsUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getDeUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getFrUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getPtUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getItUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getNlUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getPlUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getTrUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getSvUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getRoUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getIdUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getRuUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getMappingByViSlug(viSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.viSlug === viSlug);
}

export function getViUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

export function getViUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

export function getViUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

export function getViUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

export function getViUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

export function getViUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

export function getViUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

export function getViUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

export function getViUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

export function getViUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

export function getViUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

export function getViUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

export function getViUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

export function getViUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

export function getEnUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getEsUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getDeUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getFrUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getPtUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getItUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getNlUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getPlUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getTrUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getSvUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getRoUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getIdUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getRuUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getUkUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}




export function getMappingByArSlug(arSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.arSlug === arSlug);
}

export function getMappingByZhSlug(zhSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.zhSlug === zhSlug);
}

export function getMappingByKoSlug(koSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.koSlug === koSlug);
}

export function getMappingByJaSlug(jaSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.jaSlug === jaSlug);
}

export function getJaUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getJaUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getJaUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getJaUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getJaUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getJaUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getJaUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getJaUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getJaUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getJaUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getJaUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getJaUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getJaUrlForRuSlug(ruSlug: string): string {
  const m = getMappingByRuSlug(ruSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getJaUrlForUkSlug(ukSlug: string): string {
  const m = getMappingByUkSlug(ukSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getJaUrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? `/ja/tsuru/${m.jaSlug}` : "/ja/tsuru";
}

export function getEnUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/tools/${m.enSlug}` : "/tools";
}

export function getEsUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/es/herramientas/${m.esSlug}` : "/es/herramientas";
}

export function getDeUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/de/werkzeuge/${m.deSlug}` : "/de/werkzeuge";
}

export function getFrUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/fr/outils/${m.frSlug}` : "/fr/outils";
}

export function getPtUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/pt/ferramentas/${m.ptSlug}` : "/pt/ferramentas";
}

export function getItUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/it/strumenti/${m.itSlug}` : "/it/strumenti";
}

export function getNlUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/nl/tools/${m.nlSlug}` : "/nl/tools";
}

export function getPlUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/pl/narzedzia/${m.plSlug}` : "/pl/narzedzia";
}

export function getTrUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/tr/araclar/${m.trSlug}` : "/tr/araclar";
}

export function getSvUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/sv/verktyg/${m.svSlug}` : "/sv/verktyg";
}

export function getRoUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/ro/instrumente/${m.roSlug}` : "/ro/instrumente";
}

export function getIdUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/id/alat/${m.idSlug}` : "/id/alat";
}

export function getRuUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/ru/instrumenty/${m.ruSlug}` : "/ru/instrumenty";
}

export function getUkUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/uk/instrumenty/${m.ukSlug}` : "/uk/instrumenty";
}

export function getViUrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? `/vi/cong-cu/${m.viSlug}` : "/vi/cong-cu";
}

// --- Korean (ko) 17-Way Bidirectional URL Helpers ---
export function getKoUrlForEnSlug(enSlug: string): string {
  const m = SLUG_MAP.find((item) => item.enSlug === enSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getEnUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/tools/"}${m.enSlug}` : "/tools";
}

export function getKoUrlForEsSlug(esSlug: string): string {
  const m = SLUG_MAP.find((item) => item.esSlug === esSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getEsUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/es/herramientas/"}${m.esSlug}` : "/es/herramientas";
}

export function getKoUrlForDeSlug(deSlug: string): string {
  const m = SLUG_MAP.find((item) => item.deSlug === deSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getDeUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/de/werkzeuge/"}${m.deSlug}` : "/de/werkzeuge";
}

export function getKoUrlForFrSlug(frSlug: string): string {
  const m = SLUG_MAP.find((item) => item.frSlug === frSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getFrUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/fr/outils/"}${m.frSlug}` : "/fr/outils";
}

export function getKoUrlForPtSlug(ptSlug: string): string {
  const m = SLUG_MAP.find((item) => item.ptSlug === ptSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getPtUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/pt/ferramentas/"}${m.ptSlug}` : "/pt/ferramentas";
}

export function getKoUrlForItSlug(itSlug: string): string {
  const m = SLUG_MAP.find((item) => item.itSlug === itSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getItUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/it/strumenti/"}${m.itSlug}` : "/it/strumenti";
}

export function getKoUrlForNlSlug(nlSlug: string): string {
  const m = SLUG_MAP.find((item) => item.nlSlug === nlSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getNlUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/nl/tools/"}${m.nlSlug}` : "/nl/tools";
}

export function getKoUrlForPlSlug(plSlug: string): string {
  const m = SLUG_MAP.find((item) => item.plSlug === plSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getPlUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/pl/narzedzia/"}${m.plSlug}` : "/pl/narzedzia";
}

export function getKoUrlForTrSlug(trSlug: string): string {
  const m = SLUG_MAP.find((item) => item.trSlug === trSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getTrUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/tr/araclar/"}${m.trSlug}` : "/tr/araclar";
}

export function getKoUrlForSvSlug(svSlug: string): string {
  const m = SLUG_MAP.find((item) => item.svSlug === svSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getSvUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/sv/verktyg/"}${m.svSlug}` : "/sv/verktyg";
}

export function getKoUrlForRoSlug(roSlug: string): string {
  const m = SLUG_MAP.find((item) => item.roSlug === roSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getRoUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/ro/instrumente/"}${m.roSlug}` : "/ro/instrumente";
}

export function getKoUrlForIdSlug(idSlug: string): string {
  const m = SLUG_MAP.find((item) => item.idSlug === idSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getIdUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/id/alat/"}${m.idSlug}` : "/id/alat";
}

export function getKoUrlForRuSlug(ruSlug: string): string {
  const m = SLUG_MAP.find((item) => item.ruSlug === ruSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getRuUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/ru/instrumenty/"}${m.ruSlug}` : "/ru/instrumenty";
}

export function getKoUrlForUkSlug(ukSlug: string): string {
  const m = SLUG_MAP.find((item) => item.ukSlug === ukSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getUkUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/uk/instrumenty/"}${m.ukSlug}` : "/uk/instrumenty";
}

export function getKoUrlForViSlug(viSlug: string): string {
  const m = SLUG_MAP.find((item) => item.viSlug === viSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getViUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/vi/cong-cu/"}${m.viSlug}` : "/vi/cong-cu";
}

export function getKoUrlForJaSlug(jaSlug: string): string {
  const m = SLUG_MAP.find((item) => item.jaSlug === jaSlug);
  return m ? `/ko/dogu/${m.koSlug}` : "/ko/dogu";
}

export function getJaUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `${"/ja/tsuru/"}${m.jaSlug}` : "/ja/tsuru";
}


// --- Chinese (zh) 18-Way Bidirectional URL Helpers ---
export function getZhUrlForEnSlug(enSlug: string): string {
  const m = SLUG_MAP.find((item) => item.enSlug === enSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getEnUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/tools/"}${m.enSlug}` : "/tools";
}

export function getZhUrlForEsSlug(esSlug: string): string {
  const m = SLUG_MAP.find((item) => item.esSlug === esSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getEsUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/es/herramientas/"}${m.esSlug}` : "/es/herramientas";
}

export function getZhUrlForDeSlug(deSlug: string): string {
  const m = SLUG_MAP.find((item) => item.deSlug === deSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getDeUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/de/werkzeuge/"}${m.deSlug}` : "/de/werkzeuge";
}

export function getZhUrlForFrSlug(frSlug: string): string {
  const m = SLUG_MAP.find((item) => item.frSlug === frSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getFrUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/fr/outils/"}${m.frSlug}` : "/fr/outils";
}

export function getZhUrlForPtSlug(ptSlug: string): string {
  const m = SLUG_MAP.find((item) => item.ptSlug === ptSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getPtUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/pt/ferramentas/"}${m.ptSlug}` : "/pt/ferramentas";
}

export function getZhUrlForItSlug(itSlug: string): string {
  const m = SLUG_MAP.find((item) => item.itSlug === itSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getItUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/it/strumenti/"}${m.itSlug}` : "/it/strumenti";
}

export function getZhUrlForNlSlug(nlSlug: string): string {
  const m = SLUG_MAP.find((item) => item.nlSlug === nlSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getNlUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/nl/tools/"}${m.nlSlug}` : "/nl/tools";
}

export function getZhUrlForPlSlug(plSlug: string): string {
  const m = SLUG_MAP.find((item) => item.plSlug === plSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getPlUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/pl/narzedzia/"}${m.plSlug}` : "/pl/narzedzia";
}

export function getZhUrlForTrSlug(trSlug: string): string {
  const m = SLUG_MAP.find((item) => item.trSlug === trSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getTrUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/tr/araclar/"}${m.trSlug}` : "/tr/araclar";
}

export function getZhUrlForSvSlug(svSlug: string): string {
  const m = SLUG_MAP.find((item) => item.svSlug === svSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getSvUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/sv/verktyg/"}${m.svSlug}` : "/sv/verktyg";
}

export function getZhUrlForRoSlug(roSlug: string): string {
  const m = SLUG_MAP.find((item) => item.roSlug === roSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getRoUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/ro/instrumente/"}${m.roSlug}` : "/ro/instrumente";
}

export function getZhUrlForIdSlug(idSlug: string): string {
  const m = SLUG_MAP.find((item) => item.idSlug === idSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getIdUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/id/alat/"}${m.idSlug}` : "/id/alat";
}

export function getZhUrlForRuSlug(ruSlug: string): string {
  const m = SLUG_MAP.find((item) => item.ruSlug === ruSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getRuUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/ru/instrumenty/"}${m.ruSlug}` : "/ru/instrumenty";
}

export function getZhUrlForUkSlug(ukSlug: string): string {
  const m = SLUG_MAP.find((item) => item.ukSlug === ukSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getUkUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/uk/instrumenty/"}${m.ukSlug}` : "/uk/instrumenty";
}

export function getZhUrlForViSlug(viSlug: string): string {
  const m = SLUG_MAP.find((item) => item.viSlug === viSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getViUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/vi/cong-cu/"}${m.viSlug}` : "/vi/cong-cu";
}

export function getZhUrlForJaSlug(jaSlug: string): string {
  const m = SLUG_MAP.find((item) => item.jaSlug === jaSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getJaUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/ja/tsuru/"}${m.jaSlug}` : "/ja/tsuru";
}

export function getZhUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `/zh/gongju/${m.zhSlug}` : "/zh/gongju";
}

export function getKoUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `${"/ko/dogu/"}${m.koSlug}` : "/ko/dogu";
}


// --- Arabic (ar) 19-Way Bidirectional URL Helpers ---
export function getArUrlForEnSlug(enSlug: string): string {
  const m = SLUG_MAP.find((item) => item.enSlug === enSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getEnUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/tools/"}${m.enSlug}` : "/tools";
}

export function getArUrlForEsSlug(esSlug: string): string {
  const m = SLUG_MAP.find((item) => item.esSlug === esSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getEsUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/es/herramientas/"}${m.esSlug}` : "/es/herramientas";
}

export function getArUrlForDeSlug(deSlug: string): string {
  const m = SLUG_MAP.find((item) => item.deSlug === deSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getDeUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/de/werkzeuge/"}${m.deSlug}` : "/de/werkzeuge";
}

export function getArUrlForFrSlug(frSlug: string): string {
  const m = SLUG_MAP.find((item) => item.frSlug === frSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getFrUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/fr/outils/"}${m.frSlug}` : "/fr/outils";
}

export function getArUrlForPtSlug(ptSlug: string): string {
  const m = SLUG_MAP.find((item) => item.ptSlug === ptSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getPtUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/pt/ferramentas/"}${m.ptSlug}` : "/pt/ferramentas";
}

export function getArUrlForItSlug(itSlug: string): string {
  const m = SLUG_MAP.find((item) => item.itSlug === itSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getItUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/it/strumenti/"}${m.itSlug}` : "/it/strumenti";
}

export function getArUrlForNlSlug(nlSlug: string): string {
  const m = SLUG_MAP.find((item) => item.nlSlug === nlSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getNlUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/nl/tools/"}${m.nlSlug}` : "/nl/tools";
}

export function getArUrlForPlSlug(plSlug: string): string {
  const m = SLUG_MAP.find((item) => item.plSlug === plSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getPlUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/pl/narzedzia/"}${m.plSlug}` : "/pl/narzedzia";
}

export function getArUrlForTrSlug(trSlug: string): string {
  const m = SLUG_MAP.find((item) => item.trSlug === trSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getTrUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/tr/araclar/"}${m.trSlug}` : "/tr/araclar";
}

export function getArUrlForSvSlug(svSlug: string): string {
  const m = SLUG_MAP.find((item) => item.svSlug === svSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getSvUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/sv/verktyg/"}${m.svSlug}` : "/sv/verktyg";
}

export function getArUrlForRoSlug(roSlug: string): string {
  const m = SLUG_MAP.find((item) => item.roSlug === roSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getRoUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/ro/instrumente/"}${m.roSlug}` : "/ro/instrumente";
}

export function getArUrlForIdSlug(idSlug: string): string {
  const m = SLUG_MAP.find((item) => item.idSlug === idSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getIdUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/id/alat/"}${m.idSlug}` : "/id/alat";
}

export function getArUrlForRuSlug(ruSlug: string): string {
  const m = SLUG_MAP.find((item) => item.ruSlug === ruSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getRuUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/ru/instrumenty/"}${m.ruSlug}` : "/ru/instrumenty";
}

export function getArUrlForUkSlug(ukSlug: string): string {
  const m = SLUG_MAP.find((item) => item.ukSlug === ukSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getUkUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/uk/instrumenty/"}${m.ukSlug}` : "/uk/instrumenty";
}

export function getArUrlForViSlug(viSlug: string): string {
  const m = SLUG_MAP.find((item) => item.viSlug === viSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getViUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/vi/cong-cu/"}${m.viSlug}` : "/vi/cong-cu";
}

export function getArUrlForJaSlug(jaSlug: string): string {
  const m = SLUG_MAP.find((item) => item.jaSlug === jaSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getJaUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/ja/tsuru/"}${m.jaSlug}` : "/ja/tsuru";
}

export function getArUrlForKoSlug(koSlug: string): string {
  const m = SLUG_MAP.find((item) => item.koSlug === koSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getKoUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/ko/dogu/"}${m.koSlug}` : "/ko/dogu";
}

export function getArUrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? `/ar/adawat/${m.arSlug}` : "/ar/adawat";
}

export function getZhUrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? `${"/zh/gongju/"}${m.zhSlug}` : "/zh/gongju";
}

