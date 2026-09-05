"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getT, type Lang } from "@/lib/i18n";
import { SLUG_MAP } from "@/lib/slug-map";

interface FooterProps {
  lang?: Lang;
}

const topToolsEn = [
  { slug: "bitcoin-profit-calculator", icon: "💰", name: "Bitcoin Profit Calculator" },
  { slug: "bitcoin-dca-calculator", icon: "📅", name: "Bitcoin DCA Calculator" },
  { slug: "satoshi-converter", icon: "₿", name: "Satoshi Converter" },
  { slug: "fear-greed-index", icon: "😱", name: "Fear & Greed Index" },
  { slug: "bitcoin-halving-countdown", icon: "⏰", name: "Bitcoin Halving Countdown" },
  { slug: "mining-profitability-calculator", icon: "⛏️", name: "Mining Profitability Calculator" },
];

const topToolsEs = [
  { slug: "calculadora-ganancias-bitcoin", icon: "💰", name: "Calculadora de Ganancias Bitcoin" },
  { slug: "calculadora-dca-bitcoin", icon: "📅", name: "Calculadora DCA Bitcoin" },
  { slug: "convertidor-satoshi", icon: "₿", name: "Convertidor de Satoshi" },
  { slug: "indice-miedo-codicia-bitcoin", icon: "😱", name: "Índice de Miedo y Codicia" },
  { slug: "cuenta-regresiva-halving-bitcoin", icon: "⏰", name: "Cuenta Regresiva Halving" },
  { slug: "calculadora-rentabilidad-mineria-bitcoin", icon: "⛏️", name: "Calculadora de Minería" },
];

const topToolsDe = [
  { slug: "bitcoin-gewinn-rechner", icon: "💰", name: "Bitcoin-Gewinnrechner" },
  { slug: "bitcoin-sparplan-rechner", icon: "📅", name: "Bitcoin-Sparplan-Rechner" },
  { slug: "satoshi-in-euro-rechner", icon: "₿", name: "Satoshi in Euro Rechner" },
  { slug: "bitcoin-fear-and-greed-index", icon: "😱", name: "Fear & Greed Index" },
  { slug: "bitcoin-halving-countdown", icon: "⏰", name: "Halving Countdown" },
  { slug: "bitcoin-mining-rechner", icon: "⛏️", name: "Mining-Rechner" },
];

const topToolsFr = [
  { slug: "calculateur-gain-bitcoin", icon: "💰", name: "Calculateur de Gain Bitcoin" },
  { slug: "simulateur-dca-bitcoin", icon: "📅", name: "Simulateur DCA Bitcoin" },
  { slug: "convertisseur-satoshi-euro", icon: "₿", name: "Convertisseur Satoshi Euro" },
  { slug: "indice-peur-avidite-bitcoin", icon: "😱", name: "Indice Peur & Avidité" },
  { slug: "compte-a-rebours-halving-bitcoin", icon: "⏰", name: "Compte à Rebours Halving" },
  { slug: "calculateur-rentabilite-minage-bitcoin", icon: "⛏️", name: "Calculateur Minage Bitcoin" },
];

const topToolsPt = [
  { slug: "calculadora-lucro-bitcoin", icon: "💰", name: "Calculadora de Lucro Bitcoin" },
  { slug: "simulador-dca-bitcoin", icon: "📅", name: "Simulador DCA Bitcoin" },
  { slug: "conversor-satoshi-real", icon: "₿", name: "Conversor Satoshi em Real" },
  { slug: "indice-medo-ganancia-bitcoin", icon: "😱", name: "Índice de Medo e Ganância" },
  { slug: "contagem-regressiva-halving-bitcoin", icon: "⏰", name: "Contagem Regressiva Halving" },
  { slug: "calculadora-rentabilidade-mineracao-bitcoin", icon: "⛏️", name: "Calculadora de Mineração" },
];

const topToolsIt = [
  { slug: "calcolatore-guadagno-bitcoin", icon: "💰", name: "Calcolatore Guadagno Bitcoin" },
  { slug: "simulatore-dca-bitcoin", icon: "📅", name: "Simulatore DCA Bitcoin" },
  { slug: "convertitore-satoshi-euro", icon: "₿", name: "Convertitore Satoshi in Euro" },
  { slug: "indice-paura-avidita-bitcoin", icon: "😱", name: "Indice Paura e Avidità" },
  { slug: "conto-alla-rovescia-halving-bitcoin", icon: "⏰", name: "Conto alla Rovescia Halving" },
  { slug: "calcolatore-redditivita-mining-bitcoin", icon: "⛏️", name: "Calcolatore Mining Bitcoin" },
];

const topToolsNl = [
  { slug: "bitcoin-winst-calculator", icon: "💰", name: "Bitcoin Winst Calculator" },
  { slug: "bitcoin-dca-calculator", icon: "📅", name: "Bitcoin DCA Calculator" },
  { slug: "satoshi-naar-euro-converter", icon: "₿", name: "Satoshi naar Euro Converter" },
  { slug: "bitcoin-fear-greed-index", icon: "😱", name: "Fear & Greed Index" },
  { slug: "bitcoin-halving-countdown", icon: "⏰", name: "Bitcoin Halving Countdown" },
  { slug: "bitcoin-mining-calculator", icon: "⛏️", name: "Bitcoin Mining Calculator" },
];

const topToolsPl = [
  { slug: "kalkulator-zysku-bitcoin", icon: "💰", name: "Kalkulator Zysku Bitcoin" },
  { slug: "kalkulator-dca-bitcoin", icon: "📅", name: "Kalkulator DCA Bitcoin" },
  { slug: "przelicznik-satoshi-na-pln", icon: "₿", name: "Przelicznik Satoshi na PLN" },
  { slug: "indeks-strachu-i-chciwosci-bitcoin", icon: "😱", name: "Indeks Strachu i Chciwości" },
  { slug: "odliczanie-do-halvingu-bitcoin", icon: "⏰", name: "Odliczanie do Halvingu" },
  { slug: "kalkulator-oplacalnosci-kopania-bitcoin", icon: "⛏️", name: "Kalkulator Kopania Bitcoin" },
];

const topToolsTr = [
  { slug: "bitcoin-kar-hesaplama", icon: "💰", name: "Bitcoin Kâr Hesaplama" },
  { slug: "bitcoin-dca-hesaplama", icon: "📅", name: "Bitcoin DCA Hesaplama" },
  { slug: "satoshi-tl-cevirici", icon: "₿", name: "Satoshi TL Çevirici" },
  { slug: "bitcoin-korku-ve-acgozluluk-endeksi", icon: "😱", name: "Korku ve Açgözlülük Endeksi" },
  { slug: "bitcoin-halving-geri-sayim", icon: "⏰", name: "Bitcoin Halving Geri Sayım" },
  { slug: "bitcoin-madencilik-gelir-hesaplama", icon: "⛏️", name: "Bitcoin Madencilik Hesaplama" },
];

const topToolsAr = [
  { slug: "hasibat-arbaha-bitcoin", icon: "💰", name: "حاسبة أرباح البيتكوين" },
  { slug: "hasibat-dca-bitcoin", icon: "📅", name: "حاسبة الاستثمار الدوري DCA" },
  { slug: "muhawwil-satoshi", icon: "₿", name: "محول الساتوشي إلى عملات" },
  { slug: "muashir-al-khawf-wal-tamaa-bitcoin", icon: "😱", name: "مؤشر الخوف والجشع" },
  { slug: "al-add-al-tanazuli-li-tansif-bitcoin", icon: "⏰", name: "العد التنازلي للتنصيف" },
  { slug: "hasibat-ribhiyat-tadeen-bitcoin", icon: "⛏️", name: "حاسبة ربحية التعدين" },
];

const topToolsZh = [
  { slug: "bitcoin-shouyi-jisuanqi", icon: "💰", name: "比特币收益计算器" },
  { slug: "bitcoin-dca-dingtou-jisuanqi", icon: "📅", name: "比特币DCA定投收益计算器" },
  { slug: "satoshi-huansuanqi", icon: "₿", name: "聪(Satoshi)换算器" },
  { slug: "konghuang-tanlan-zhishu", icon: "😱", name: "加密货币恐慌与贪婪指数" },
  { slug: "bitcoin-jianban-daojishi", icon: "⏰", name: "比特币减半倒计时" },
  { slug: "bitcoin-wakuang-shouyi-jisuanqi", icon: "⛏️", name: "比特币挖矿收益计算器" },
];

const topToolsKo = [
  { slug: "bitcoin-suik-gyesangi", icon: "💰", name: "비트코인 수익률 계산기" },
  { slug: "bitcoin-dca-jeoknip-gyesangi", icon: "📅", name: "비트코인 DCA 적립식 계산기" },
  { slug: "satoshi-krw-byeonhwan-gyesangi", icon: "₿", name: "사토시-원화(KRW) 환산기" },
  { slug: "bitcoin-gongpo-tamyok-jisu", icon: "😱", name: "공포 & 탐욕 지수 (Fear & Greed)" },
  { slug: "bitcoin-bangamgi-kaunteudaun", icon: "⏰", name: "비트코인 반감기 카운트다운" },
  { slug: "chaegul-suikseong-gyesangi", icon: "⛏️", name: "비트코인 채굴 수익성 계산기" },
];

const topToolsJa = [
  { slug: "bitcoin-rieki-keisanki", icon: "💰", name: "ビットコイン利益計算機" },
  { slug: "bitcoin-tsumitate-dca-keisanki", icon: "📅", name: "ビットコインDCA積立計算機" },
  { slug: "satoshi-jpy-hankan-keisanki", icon: "₿", name: "Satoshi・日本円（JPY）換算機" },
  { slug: "bitcoin-kyoufu-gouyoku-shisuu", icon: "😱", name: "恐怖＆強欲指数（Fear & Greed）" },
  { slug: "bitcoin-hanngennki-kauntodaun", icon: "⏰", name: "半減期カウントダウン" },
  { slug: "bitcoin-mainingu-shuueki-keisanki", icon: "⛏️", name: "マイニング収益計算機" },
];

const topToolsVi = [
  { slug: "may-tinh-loi-nhuan-bitcoin", icon: "💰", name: "Máy Tính Lợi Nhuận Bitcoin" },
  { slug: "may-tinh-dca-bitcoin", icon: "📅", name: "Máy Tính DCA Bitcoin" },
  { slug: "bo-chuyen-doi-satoshi-sang-vnd", icon: "₿", name: "Bộ Chuyển Đổi Satoshi sang VND" },
  { slug: "chi-so-so-hai-va-tham-lam-bitcoin", icon: "😱", name: "Chỉ Số Sợ Hãi & Tham Lam" },
  { slug: "dem-nguoc-bitcoin-halving", icon: "⏰", name: "Đếm Ngược Bitcoin Halving" },
  { slug: "may-tinh-loi-nhuan-dao-bitcoin", icon: "⛏️", name: "Máy Tính Đào Bitcoin" },
];

const topToolsUk = [
  { slug: "kalkulyator-prybutku-bitcoin", icon: "💰", name: "Калькулятор Прибутку Bitcoin" },
  { slug: "kalkulyator-dca-bitcoin", icon: "📅", name: "Калькулятор DCA Bitcoin" },
  { slug: "konverter-satoshi-u-gryvni", icon: "₿", name: "Конвертер Сатоші в Гривні" },
  { slug: "indeks-strakhu-ta-zhadibnosti-bitcoin", icon: "😱", name: "Індекс Страху та Жадібності" },
  { slug: "vidlik-do-khalvingu-bitcoin", icon: "⏰", name: "Зворотний Відлік до Халвінгу" },
  { slug: "kalkulyator-prybutkovosti-mayningu-bitcoin", icon: "⛏️", name: "Калькулятор Майнінгу Bitcoin" },
];

const topToolsRu = [
  { slug: "kalkulyator-pribyli-bitcoin", icon: "💰", name: "Калькулятор Прибыли Bitcoin" },
  { slug: "kalkulyator-dca-bitcoin", icon: "📅", name: "Калькулятор DCA Bitcoin" },
  { slug: "konverter-satoshi-v-rubli", icon: "₿", name: "Конвертер Сатоши в Рубли" },
  { slug: "indeks-straha-i-zhadnosti-bitcoin", icon: "😱", name: "Индекс Страха и Жадности" },
  { slug: "obratnyj-otschet-halving-bitcoin", icon: "⏰", name: "Обратный Отсчет до Халвинга" },
  { slug: "kalkulyator-dohodnosti-majninga-bitcoin", icon: "⛏️", name: "Калькулятор Майнинга Bitcoin" },
];

const topToolsId = [
  { slug: "kalkulator-keuntungan-bitcoin", icon: "💰", name: "Kalkulator Keuntungan Bitcoin" },
  { slug: "kalkulator-dca-bitcoin", icon: "📅", name: "Kalkulator DCA Bitcoin" },
  { slug: "konverter-satoshi-rupiah", icon: "₿", name: "Konverter Satoshi ke Rupiah" },
  { slug: "indeks-fear-greed-bitcoin", icon: "😱", name: "Indeks Fear & Greed" },
  { slug: "hitung-mundur-halving-bitcoin", icon: "⏰", name: "Hitung Mundur Halving" },
  { slug: "kalkulator-profit-mining-bitcoin", icon: "⛏️", name: "Kalkulator Mining Bitcoin" },
];

const topToolsRo = [
  { slug: "calculator-profit-bitcoin", icon: "💰", name: "Calculator Profit Bitcoin" },
  { slug: "calculator-dca-bitcoin", icon: "📅", name: "Calculator DCA Bitcoin" },
  { slug: "convertor-satoshi-ron", icon: "₿", name: "Convertor Satoshi în RON" },
  { slug: "indice-frica-lacomie-bitcoin", icon: "😱", name: "Indice Frică & Lăcomie" },
  { slug: "numaratoare-inversa-halving-bitcoin", icon: "⏰", name: "Numărătoare Inversă Halving" },
  { slug: "calculator-profitabilitate-mining-bitcoin", icon: "⛏️", name: "Calculator Mining Bitcoin" },
];

const topToolsSv = [
  { slug: "bitcoin-vinst-kalkylator", icon: "💰", name: "Bitcoin Vinst Kalkylator" },
  { slug: "bitcoin-dca-kalkylator", icon: "📅", name: "Bitcoin DCA Kalkylator" },
  { slug: "satoshi-sek-omvandlare", icon: "₿", name: "Satoshi till SEK Omvandlare" },
  { slug: "bitcoin-fear-greed-index", icon: "😱", name: "Fear & Greed Index" },
  { slug: "bitcoin-halvering-nedrakning", icon: "⏰", name: "Bitcoin Halvering Nedräkning" },
  { slug: "bitcoin-mining-lonsamhet-kalkylator", icon: "⛏️", name: "Bitcoin Mining Kalkylator" },
];

export default function Footer({ lang = "en" }: FooterProps) {
  const t = getT(lang);
  const pathname = usePathname() || "/";
  const isEs = pathname.startsWith("/es");
  const isDe = pathname.startsWith("/de");
  const isFr = pathname.startsWith("/fr");
  const isPt = pathname.startsWith("/pt");
  const isIt = pathname.startsWith("/it");
  const isNl = pathname.startsWith("/nl");
  const isPl = pathname.startsWith("/pl");
  const isTr = pathname.startsWith("/tr");
  const isSv = pathname.startsWith("/sv");
  const isRo = pathname.startsWith("/ro");
  const isId = pathname.startsWith("/id");
  const isRu = pathname.startsWith("/ru");
  const isUk = pathname.startsWith("/uk");
  const isVi = pathname.startsWith("/vi");
  const isJa = pathname.startsWith("/ja");
  const isKo = pathname.startsWith("/ko");
  const isZh = pathname.startsWith("/zh");
  const isAr = pathname.startsWith("/ar");

  const homeHref = isAr ? "/ar" : isZh ? "/zh" : isKo ? "/ko" : isJa ? "/ja" : isVi ? "/vi" : isUk ? "/uk" : isRu ? "/ru" : isId ? "/id" : isRo ? "/ro" : isSv ? "/sv" : isTr ? "/tr" : isPl ? "/pl" : isNl ? "/nl" : isIt ? "/it" : isPt ? "/pt" : isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";
  const tagline = isAr
    ? "أدوات وحاسبات بيتكوين مالية وكمية مجانية للمستثمرين والمتداولين حول العالم"
    : isZh
    ? "面向全球加密货币投资者的全免费比特币计算器与专业行情量化分析工具"
    : isKo
    ? "전 세계 암호화폐 투자자를 위한 완전 무료 비트코인 계산기 및 시장 분석 도구"
    : isJa
    ? "世界中の暗号資産投資家のための完全無料ビットコイン計算機＆市場分析ツール"
    : isVi
    ? "Công cụ tính toán và phân tích Bitcoin chuyên nghiệp miễn phí cho mọi người"
    : isUk
    ? "Безкоштовні професійні інструменти для Bitcoin та криптовалют"
    : isRu
    ? "Бесплатные профессиональные инструменты для Bitcoin и криптовалют"
    : isId
    ? "Alat Bitcoin dan kripto profesional gratis untuk semua orang"
    : isRo
    ? "Instrumente gratuite și profesionale de Bitcoin și crypto pentru toată lumea"
    : isSv
    ? "Gratis professionella Bitcoin- och kryptoverktyg för alla"
    : isTr
    ? "Herkes için ücretsiz profesyonel Bitcoin ve kripto para araçları"
    : isPl
    ? "Darmowe profesjonalne kalkulatory Bitcoin i krypto dla każdego"
    : isNl
    ? "Gratis Bitcoin & crypto tools voor iedereen"
    : isIt
    ? "Strumenti e calcolatori Bitcoin gratuiti per tutti"
    : isPt
    ? "Ferramentas gratuitas de Bitcoin e criptomoedas para todos"
    : isFr
    ? "Outils Bitcoin et crypto gratuits pour tous"
    : isDe
    ? "Kostenlose Bitcoin- & Krypto-Werkzeuge für alle"
    : isEs
    ? "Herramientas gratuitas de Bitcoin y criptomonedas para todos"
    : "Free Bitcoin & Crypto Tools for Everyone";

  const toolsHeading = isAr ? "الأدوات" : isZh ? "工具库" : isKo ? "도구" : isJa ? "ツール" : isVi ? "CÔNG CỤ" : isUk ? "ІНСТРУМЕНТИ" : isRu ? "ИНСТРУМЕНТЫ" : isId ? "ALAT" : isRo ? "INSTRUMENTE" : isSv ? "VERKTYG" : isTr ? "ARAÇLAR" : isPl ? "NARZĘDZIA" : isNl ? "TOOLS" : isIt ? "STRUMENTI" : isPt ? "FERRAMENTAS" : isFr ? "OUTILS" : isDe ? "WERKZEUGE" : isEs ? "HERRAMIENTAS" : "TOOLS";
  const companyHeading = isAr ? "معلومات الموقع" : isZh ? "公司信息" : isKo ? "회사 정보" : isJa ? "企業情報" : isVi ? "CÔNG TY" : isUk ? "КОМПАНІЯ" : isRu ? "О НАС" : isId ? "TENTANG KAMI" : isRo ? "DESPRE NOI" : isSv ? "OM OSS" : isTr ? "ŞİRKET" : isPl ? "O NAS" : isNl ? "BEDRIJF" : isIt ? "AZIENDA" : isPt ? "EMPRESA" : isFr ? "ENTREPRISE" : isDe ? "UNTERNEHMEN" : isEs ? "EMPRESA" : "COMPANY";
  const disclaimerHeading = isAr ? "إخلاء المسؤولية القانونية والمالية" : isZh ? "免责声明" : isKo ? "법적 고지 및 면책" : isJa ? "免責事項" : isVi ? "TUYÊN BỐ PHÁP LÝ" : isUk ? "ВІДМОВА ВІД ВІДПОВІДАЛЬНОСТІ" : isRu ? "ОТКАЗ ОТ ОТВЕТСТВЕННОСТИ" : isId ? "PERINGATAN RISIKO" : isRo ? "AVERTISMENT LEGAL" : isSv ? "FRISKRIVNING" : isTr ? "YASAL UYARI" : isPl ? "ZASTRZEŻENIE PRAWNE" : isNl ? "DISCLAIMER" : isIt ? "AVVERTENZA LEGALE" : isPt ? "AVISO LEGAL" : isFr ? "AVERTISSEMENT" : isDe ? "HAFTUNGSAUSSCHLUSS" : isEs ? "AVISO LEGAL" : "DISCLAIMER";

  const companyLinks = isAr
    ? [
        { label: "من نحن", href: "/ar/man-nahnu" },
        { label: "اتصل بنا", href: "/contact" },
        { label: "إخلاء المسؤولية", href: "/disclaimer" },
        { label: "سياسة الخصوصية", href: "/ar/siyasat-al-khususiyah" },
        { label: "شروط الخدمة", href: "/ar/shurut-al-khidmah" },
      ]
    : isZh
    ? [
        { label: "关于我们", href: "/zh/guanyu-women" },
        { label: "联系我们", href: "/contact" },
        { label: "免责声明", href: "/disclaimer" },
        { label: "隐私政策", href: "/zh/yinsi-zhengce" },
        { label: "服务条款", href: "/zh/fuwu-tiaokuan" },
      ]
    : isKo
    ? [
        { label: "회사 소개", href: "/ko/hoesa-sogae" },
        { label: "문의하기", href: "/contact" },
        { label: "면책 조항", href: "/disclaimer" },
        { label: "개인정보 처리방침", href: "/ko/gaein-jeongbo-cheori-bangchim" },
        { label: "이용약관", href: "/ko/iyong-yakgwan" },
      ]
    : isJa
    ? [
        { label: "会社概要", href: "/ja/watashitachi-ni-tsuite" },
        { label: "お問い合わせ", href: "/contact" },
        { label: "免責事項", href: "/disclaimer" },
        { label: "プライバシーポリシー", href: "/ja/puraibasi-porisi" },
        { label: "利用規約", href: "/ja/riyou-kiyaku" },
      ]
    : isVi
    ? [
        { label: "Về chúng tôi", href: "/vi/ve-chung-toi" },
        { label: "Liên hệ", href: "/contact" },
        { label: "Tuyên bố từ chối", href: "/disclaimer" },
        { label: "Chính sách bảo mật", href: "/vi/chinh-sach-bao-mat" },
        { label: "Điều khoản sử dụng", href: "/vi/dieu-khoan-su-dung" },
      ]
    : isUk
    ? [
        { label: "Про нас", href: "/uk/pro-nas" },
        { label: "Контакти", href: "/contact" },
        { label: "Відмова від відповідальності", href: "/disclaimer" },
        { label: "Політика конфіденційності", href: "/uk/polityka-konfidentsiinosti" },
        { label: "Умови використання", href: "/uk/umovy-vykorystannya" },
      ]
    : isRu
    ? [
        { label: "О нас", href: "/ru/o-nas" },
        { label: "Контакты", href: "/contact" },
        { label: "Отказ от ответственности", href: "/disclaimer" },
        { label: "Политика конфиденциальности", href: "/ru/politika-konfidencialnosti" },
        { label: "Условия использования", href: "/ru/usloviya-ispolzovaniya" },
      ]
    : isId
    ? [
        { label: "Tentang Kami", href: "/id/tentang-kami" },
        { label: "Kontak", href: "/contact" },
        { label: "Pernyataan Penyangkalan", href: "/disclaimer" },
        { label: "Kebijakan Privasi", href: "/id/kebijakan-privasi" },
        { label: "Syarat & Ketentuan", href: "/id/syarat-ketentuan" },
      ]
    : isRo
    ? [
        { label: "Despre noi", href: "/ro/despre-noi" },
        { label: "Contact", href: "/contact" },
        { label: "Declinarea responsabilității", href: "/disclaimer" },
        { label: "Politica de confidențialitate", href: "/ro/politica-de-confidentialitate" },
        { label: "Termeni și condiții", href: "/ro/termeni-si-conditii" },
      ]
    : isSv
    ? [
        { label: "Om oss", href: "/sv/om-oss" },
        { label: "Kontakt", href: "/contact" },
        { label: "Ansvarsfriskrivning", href: "/disclaimer" },
        { label: "Integritetspolicy", href: "/sv/integritetspolicy" },
        { label: "Användarvillkor", href: "/sv/anvandarvillkor" },
      ]
    : isTr
    ? [
        { label: "Hakkımızda", href: "/tr/hakkimizda" },
        { label: "İletişim", href: "/contact" },
        { label: "Yasal Uyarı & Risk", href: "/disclaimer" },
        { label: "Gizlilik Politikası", href: "/tr/gizlilik" },
        { label: "Kullanım Koşulları", href: "/tr/kosullar" },
      ]
    : isPl
    ? [
        { label: "O nas", href: "/pl/o-nas" },
        { label: "Kontakt", href: "/contact" },
        { label: "Zastrzeżenie prawne", href: "/disclaimer" },
        { label: "Polityka Prywatności", href: "/pl/prywatnosc" },
        { label: "Regulamin Serwisu", href: "/pl/regulamin" },
      ]
    : isNl
    ? [
        { label: "Over ons", href: "/nl/over-ons" },
        { label: "Contact", href: "/contact" },
        { label: "Disclaimer", href: "/disclaimer" },
        { label: "Privacybeleid", href: "/nl/privacy" },
        { label: "Algemene Voorwaarden", href: "/nl/voorwaarden" },
      ]
    : isIt
    ? [
        { label: "Chi siamo", href: "/it/chi-siamo" },
        { label: "Contatti", href: "/contact" },
        { label: "Disclaimer e Rischi", href: "/disclaimer" },
        { label: "Informativa sulla Privacy", href: "/it/privacy" },
        { label: "Termini di Servizio", href: "/it/termini" },
      ]
    : isPt
    ? [
        { label: "Sobre nós", href: "/pt/sobre-nos" },
        { label: "Contato", href: "/contact" },
        { label: "Aviso Legal e Riscos", href: "/disclaimer" },
        { label: "Política de Privacidade", href: "/pt/privacidade" },
        { label: "Termos de Uso", href: "/pt/termos" },
      ]
    : isFr
    ? [
        { label: "À propos", href: "/fr/a-propos" },
        { label: "Contact", href: "/contact" },
        { label: "Avertissement sur les risques", href: "/disclaimer" },
        { label: "Politique de confidentialité", href: "/fr/confidentialite" },
        { label: "Conditions d'utilisation", href: "/fr/conditions" },
      ]
    : isDe
    ? [
        { label: "Über uns", href: "/de/ueber-uns" },
        { label: "Kontakt", href: "/contact" },
        { label: "Risikohinweis & Disclaimer", href: "/disclaimer" },
        { label: "Datenschutzerklärung", href: "/de/datenschutz" },
        { label: "Nutzungsbedingungen", href: "/de/nutzungsbedingungen" },
      ]
    : isEs
    ? [
        { label: "Sobre Nosotros", href: "/es/sobre-nosotros" },
        { label: "Contacto y Soporte", href: "/contact" },
        { label: "Aviso de Riesgo", href: "/disclaimer" },
        { label: "Política de Privacidad", href: "/es/privacidad" },
        { label: "Términos de Servicio", href: "/es/terminos" },
      ]
    : [
        { label: "About Us", href: "/about" },
        { label: "Contact & Support", href: "/contact" },
        { label: "Risk Disclaimer", href: "/disclaimer" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
      ];

  const toolsList = isAr ? topToolsAr : isZh ? topToolsZh : isKo ? topToolsKo : isJa ? topToolsJa : isVi ? topToolsVi : isUk ? topToolsUk : isRu ? topToolsRu : isId ? topToolsId : isRo ? topToolsRo : isSv ? topToolsSv : isTr ? topToolsTr : isPl ? topToolsPl : isNl ? topToolsNl : isIt ? topToolsIt : isPt ? topToolsPt : isFr ? topToolsFr : isDe ? topToolsDe : isEs ? topToolsEs : topToolsEn;
  const toolsBase = isAr ? "/ar/adawat" : isZh ? "/zh/gongju" : isKo ? "/ko/dogu" : isJa ? "/ja/tsuru" : isVi ? "/vi/cong-cu" : isUk ? "/uk/instrumenty" : isRu ? "/ru/instrumenty" : isId ? "/id/alat" : isRo ? "/ro/instrumente" : isSv ? "/sv/verktyg" : isTr ? "/tr/araclar" : isPl ? "/pl/narzedzia" : isNl ? "/nl/tools" : isIt ? "/it/strumenti" : isPt ? "/pt/ferramentas" : isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";

  const socialLinks = [
    {
      label: "Twitter / X",
      href: "https://twitter.com/btcco_online",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      label: "GitHub",
      href: "https://github.com/btcco",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      ),
    },
    {
      label: "Telegram",
      href: "https://t.me/btcco_online",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      ),
    },
  ];

  return (
    <footer
      style={{
        backgroundColor: "var(--card)",
        borderTop: "1px solid var(--card-border)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="md:col-span-1 flex flex-col gap-4">
            <Link
              href={homeHref}
              className="flex items-center gap-2 w-fit"
              aria-label="BTCCO Home"
            >
              <span
                className="text-2xl font-bold"
                style={{ color: "var(--accent)" }}
                aria-hidden="true"
              >
                ₿
              </span>
              <span
                className="text-xl font-extrabold tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                BTCCO
              </span>
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              {tagline}
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 mt-1">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex items-center justify-center w-8 h-8 rounded-md transition-colors duration-150"
                  style={{
                    backgroundColor: "rgba(139,148,158,0.1)",
                    color: "var(--muted)",
                    border: "1px solid var(--card-border)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--muted)";
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--card-border)";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Tools column */}
          <div className="flex flex-col gap-3">
            <h3
              className="text-sm font-semibold uppercase tracking-wider"
              style={{ color: "var(--foreground)" }}
            >
              {toolsHeading}
            </h3>
            <ul className="flex flex-col gap-2">
              {toolsList.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={`${toolsBase}/${tool.slug}`}
                    className="flex items-center gap-2 text-sm transition-colors duration-150"
                    style={{ color: "var(--muted)" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "var(--muted)")
                    }
                  >
                    <span aria-hidden="true">{tool.icon}</span>
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div className="flex flex-col gap-3">
            <h3
              className="text-sm font-semibold uppercase tracking-wider"
              style={{ color: "var(--foreground)" }}
            >
              {companyHeading}
            </h3>
            <ul className="flex flex-col gap-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors duration-150"
                    style={{ color: "var(--muted)" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "var(--muted)")
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer column */}
          <div className="flex flex-col gap-3">
            <h3
              className="text-sm font-semibold uppercase tracking-wider"
              style={{ color: "var(--foreground)" }}
            >
              {disclaimerHeading}
            </h3>
            <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
              {isSv
                ? "Denna webbplats tillhandahålls uteslutande i informations- och utbildningssyfte. Den utgör inte under några omständigheter finansiell, skattemässig, juridisk rådgivning eller investeringsrekommendation."
                : isTr
                ? "Bu web sitesi yalnızca bilgilendirme ve eğitim amaçlıdır. Hiçbir şekilde finansal, yasal, vergi danışmanlığı veya yatırım tavsiyesi niteliği taşımaz."
                : isPl
                ? "Niniejsza strona internetowa ma charakter wyłącznie informacyjny i edukacyjny. Nie stanowi w żadnym stopniu doradztwa finansowego, podatkowego, prawnego ani rekomendacji inwestycyjnej."
                : isNl
                ? "Deze website is uitsluitend bedoeld voor informatieve en educatieve doeleinden. Het vormt op geen enkele wijze financieel, fiscaal of juridisch advies, noch een aanbeveling tot beleggen."
                : isIt
                ? "Questo sito web è fornito esclusivamente a scopo informativo ed educativo. Non costituisce in alcun modo una consulenza finanziaria, fiscale o una raccomandazione di investimento."
                : isPt
                ? "Este site é fornecido exclusivamente para fins educativos e informativos. Não constitui aconselhamento financeiro, fiscal ou recomendação de investimentos."
                : isFr
                ? "Ce site web est fourni exclusivement à des fins d'information et d'éducation. Il ne constitue en aucun cas un conseil en investissement ou une incitation financière."
                : isDe
                ? "Diese Website dient ausschließlich Informations- und Bildungszwecken. Sie stellt keine Finanz- oder Anlageberatung dar."
                : isEs
                ? "Este sitio web es solo para fines informativos y educativos. No constituye asesoramiento financiero ni recomendación de inversión."
                : t.common.disclaimer}
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
              {isSv
                ? "Kryptovalutapriser är förenade med hög volatilitet. Gör alltid din egen undersökning (DYOR) innan du fattar några ekonomiska beslut."
                : isTr
                ? "Kripto para fiyatları yüksek volatiliteye tabidir. Herhangi bir finansal karar almadan önce daima kendi araştırmanızı (DYOR) yapınız."
                : isPl
                ? "Ceny kryptowalut podlegają dużej zmienności rynkowej. Zawsze przeprowadzaj własną analizę (DYOR) przed podjęciem jakichkolwiek decyzji finansowych."
                : isNl
                ? "Prijzen van cryptovaluta zijn uiterst volatiel. Doe altijd je eigen onderzoek (DYOR) voordat je financiële beslissingen neemt."
                : isIt
                ? "I prezzi delle criptovalute sono soggetti a elevata volatilità. Effettua sempre le tue ricerche (DYOR) prima di impegnare capitali finanziari."
                : isPt
                ? "Os preços das criptomoedas são altamente voláteis. Sempre faça sua própria pesquisa (DYOR) antes de tomar decisões financeiras."
                : isFr
                ? "Les cours des cryptomonnaies sont extrêmement volatils. Effectuez toujours vos propres recherches (DYOR) avant d'engager des capitaux financiers."
                : isDe
                ? "Kryptowährungskurse unterliegen starken Schwankungen. Führe stets deine eigene Recherche (DYOR) durch, bevor du finanzielle Entscheidungen triffst."
                : isEs
                ? "Los precios de las criptomonedas son altamente volátiles. Realiza siempre tu propia investigación antes de tomar cualquier decisión de inversión."
                : "Cryptocurrency prices are highly volatile. Always do your own research before making any investment decisions."}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{
            borderTop: "1px solid var(--card-border)",
            color: "var(--muted)",
          }}
        >
          <p>{isAr ? "© 2026 BTCCO.online — جميع الحقوق محفوظة." : isZh ? "© 2026 BTCCO.online — 保留所有权利。" : isKo ? "© 2026 BTCCO.online — 모든 권리 보유." : isJa ? "© 2026 BTCCO.online — 無断転載を禁じます。" : isVi ? "© 2026 BTCCO.online — Bảo lưu mọi quyền." : isUk ? "© 2026 BTCCO.online — Усі права захищені." : isRu ? "© 2026 BTCCO.online — Все права защищены." : isId ? "© 2026 BTCCO.online — Hak Cipta Dilindungi." : isRo ? "© 2026 BTCCO.online — Toate drepturile rezervate." : isSv ? "© 2026 BTCCO.online — Alla rättigheter förbehållna." : isTr ? "© 2026 BTCCO.online — Tüm hakları saklıdır." : isPl ? "© 2026 BTCCO.online — Wszelkie prawa zastrzeżone." : isNl ? "© 2026 BTCCO.online — Alle rechten voorbehouden." : isIt ? "© 2026 BTCCO.online — Tutti i diritti riservati." : isPt ? "© 2026 BTCCO.online — Todos os direitos reservados." : isFr ? "© 2026 BTCCO.online — Tous droits réservés." : isDe ? "© 2026 BTCCO.online — Alle Rechte vorbehalten." : isEs ? "© 2026 BTCCO.online — Todos los derechos reservados." : `© 2026 BTCCO.online — ${t.footer.rights}`}</p>
          <p
            className="flex items-center gap-1.5"
            style={{ color: "rgba(139,148,158,0.6)" }}
          >
            <span
              className="inline-block w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: "var(--accent)" }}
              aria-hidden="true"
            />
            {isAr ? "ليس نصيحة مالية أو استثمارية" : isZh ? "非金融或投资建议" : isKo ? "금융 및 투자 조언이 아닙니다" : isJa ? "投資助言ではありません" : isVi ? "Không phải lời khuyên tài chính" : isUk ? "Не є фінансовою порадою" : isRu ? "Не является финансовой рекомендацией" : isId ? "Bukan nasihat keuangan" : isRo ? "Nu constituie consultanță financiară" : isSv ? "Inte finansiell rådgivning" : isTr ? "Yatırım tavsiyesi değildir" : isPl ? "To nie jest porada finansowa" : isNl ? "Geen financieel advies" : isIt ? "Non costituisce consulenza finanziaria" : isPt ? "Não é aconselhamento financeiro" : isFr ? "Pas de conseil financier" : isDe ? "Keine Finanzberatung" : isEs ? "No es asesoramiento financiero" : "Not financial advice"}
          </p>
        </div>
      </div>
    </footer>
  );
}