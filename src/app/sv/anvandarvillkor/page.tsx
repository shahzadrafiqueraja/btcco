import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Användarvillkor & Riskfriskrivning | BTCCO",
  description: "Allmänna användarvillkor, upphovsrätt och friskrivning från finansiellt ansvar på BTCCO.",
  alternates: {
    canonical: "https://btcco.online/sv/anvandarvillkor",
    languages: {
      en: "https://btcco.online/terms",
      es: "https://btcco.online/es/terminos",
      de: "https://btcco.online/de/nutzungsbedingungen",
      fr: "https://btcco.online/fr/conditions",
      pt: "https://btcco.online/pt/termos",
      it: "https://btcco.online/it/termini",
      nl: "https://btcco.online/nl/voorwaarden",
      pl: "https://btcco.online/pl/regulamin",
      tr: "https://btcco.online/tr/kosullar",
      sv: "https://btcco.online/sv/anvandarvillkor",
      ro: "https://btcco.online/ro/termeni-si-conditii",
      id: "https://btcco.online/id/syarat-ketentuan",
      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",
      uk: "https://btcco.online/uk/umovy-vykorystannya",
      vi: "https://btcco.online/vi/dieu-khoan-su-dung",
      ja: "https://btcco.online/ja/riyou-kiyaku",
      ko: "https://btcco.online/ko/iyong-yakgwan",
      zh: "https://btcco.online/zh/fuwu-tiaokuan",
      ar: "https://btcco.online/ar/shurut-al-khidmah",
      "x-default": "https://btcco.online/terms",
    },
  },
};

export default function AnvandarvillkorPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Användarvillkor & Riskfriskrivning
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Välkommen till BTCCO. Genom att besöka och använda denna webbplats godkänner du dessa användarvillkor samt tillämpliga lagar och förordningar.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Friskrivning från Finansiell Rådgivning</h2>
        <p>
          Inget innehåll eller resultat som genereras av beräkningsverktygen på BTCCO ska tolkas som finansiell rådgivning, investeringsrekommendationer, skatterådgivning eller juridisk vägledning. Alla verktyg och simuleringar tillhandahålls uteslutande för utbildnings- och informationssyften. Handel med kryptovalutor innebär betydande risk för kapitalförlust.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Data och Kursuppgifter</h2>
        <p>
          Valutakurser, Bitcoin-priser och tekniska indikatorer hämtas från offentliga programmeringsgränssnitt (API:er) från tredje part. Även om vi strävar efter högsta möjliga precision garanterar vi inte att kursdata alltid är fullständigt korrekta, kompletta eller omedelbart uppdaterade.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Immateriella Rättigheter</h2>
        <p>
          Webbplatsens design, programkod, sammanställt utbildningsmaterial och texter tillhör BTCCO och skyddas av tillämplig upphovsrättslagstiftning.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Ansvarsbegränsning</h2>
        <p>
          BTCCO och dess grundare ska under inga omständigheter hållas ansvariga för direkta eller indirekta ekonomiska förluster, utebliven vinst eller skador som uppstår till följd av användning av eller oförmåga att använda informationen och verktygen på webbplatsen.
        </p>
      </div>
    </div>
  );
}
