import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termeni și Condiții & Avertisment de Risc | BTCCO",
  description: "Termenii și condițiile generale de utilizare și exonerarea de răspundere financiară pe platforma BTCCO.",
  alternates: {
    canonical: "https://btcco.online/ro/termeni-si-conditii",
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

export default function TermeniSiConditiiPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Termeni și Condiții &amp; Avertisment de Risc
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Bine ai venit pe BTCCO. Prin accesarea și utilizarea acestui site web, ești de acord să respecți acești termeni și condiții de utilizare și legislația în vigoare.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Exonerare de Răspundere Financiară</h2>
        <p>
          Niciun conținut, rezultat numeric, indicator sau ghid educațional prezentat pe BTCCO nu constituie consultanță financiară, recomandare de investiții, consiliere fiscală sau juridică. Toate instrumentele sunt oferite exclusiv în scop informativ și educațional. Tranzacționarea criptomonedelor implică un risc substanțial de pierdere a capitalului.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Date de Piață și Cotații</h2>
        <p>
          Prețurile Bitcoin, cotațiile valutare și datele tehnice sunt preluate din API-uri publice terțe. Deși depunem toate eforturile pentru a asigura acuratețea datelor, nu garantăm că acestea sunt lipsite de erori, complete sau absolut exacte în orice moment.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Proprietate Intelectuală</h2>
        <p>
          Codul sursă, designul platformei, articolele și structura educațională sunt proprietatea BTCCO și sunt protejate de legislația privind drepturile de autor.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Limitarea Răspunderii</h2>
        <p>
          BTCCO și administratorii săi nu pot fi trași la răspundere pentru eventuale pierderi financiare directe sau indirecte suferite ca urmare a deciziilor luate pe baza calculelor generate de acest site.
        </p>
      </div>
    </div>
  );
}
