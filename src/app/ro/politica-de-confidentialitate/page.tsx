import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politica de Confidențialitate (GDPR) | BTCCO",
  description: "Politica de confidențialitate și protecția datelor cu caracter personal în conformitate cu Regulamentul General privind Protecția Datelor (GDPR) pe BTCCO.",
  alternates: {
    canonical: "https://btcco.online/ro/politica-de-confidentialitate",
    languages: {
      en: "https://btcco.online/privacy",
      es: "https://btcco.online/es/privacidad",
      de: "https://btcco.online/de/datenschutz",
      fr: "https://btcco.online/fr/confidentialite",
      pt: "https://btcco.online/pt/privacidade",
      it: "https://btcco.online/it/privacy",
      nl: "https://btcco.online/nl/privacy",
      pl: "https://btcco.online/pl/prywatnosc",
      tr: "https://btcco.online/tr/gizlilik",
      sv: "https://btcco.online/sv/integritetspolicy",
      ro: "https://btcco.online/ro/politica-de-confidentialitate",
      id: "https://btcco.online/id/kebijakan-privasi",
      ru: "https://btcco.online/ru/politika-konfidencialnosti",
      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",
      vi: "https://btcco.online/vi/chinh-sach-bao-mat",
      ja: "https://btcco.online/ja/puraibasi-porisi",
      ko: "https://btcco.online/ko/gaein-jeongbo-cheori-bangchim",
      zh: "https://btcco.online/zh/yinsi-zhengce",
      ar: "https://btcco.online/ar/siyasat-al-khususiyah",
      "x-default": "https://btcco.online/privacy",
    },
  },
};

export default function PoliticaConfidentialitatePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Politica de Confidențialitate (GDPR)
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          La BTCCO (btcco.online), accesibil de la https://btcco.online, confidențialitatea vizitatorilor noștri este de o importanță fundamentală. Acest document descrie categoriile de informații procesate și modul în care respectăm normele europene de protecție a datelor (GDPR).
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>1. Calcule Rulate Exclusiv în Browser</h2>
        <p>
          Toate sumele financiare, valorile de portofoliu, prețurile de intrare/ieșire și parametrii pe care îi introduci în calculatoarele noastre sunt procesate exclusiv local în browserul tău web prin JavaScript. Noi nu colectăm, nu trimitem și nu salvăm pe servere aceste date private.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>2. Fisiere Jurnal (Server Logs)</h2>
        <p>
          BTCCO urmează procedurile standard de utilizare a fișierelor jurnal. Aceste fișiere înregistrează adrese IP, tipul browserului, furnizorul de servicii internet (ISP), data/ora accesării și paginile de trimitere cu scopul de a administra site-ul, de a preveni atacurile informatice și de a analiza traficul agregat. Aceste informații nu sunt corelate cu identitatea personală a utilizatorilor.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>3. Cookie-uri și Publicitate Terță</h2>
        <p>
          Site-ul poate utiliza cookie-uri pentru optimizarea funcționalității tehnice și pentru afișarea anunțurilor prin furnizori terți precum Google AdSense. Furnizorii terți utilizează module cookie pentru a difuza reclame bazate pe vizitele anterioare ale utilizatorilor. Poți dezactiva oricând cookie-urile prin setările browserului tău.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>4. Drepturile Tale Conform GDPR</h2>
        <p>
          În calitate de rezident al Uniunii Europene, beneficiezi de dreptul de acces, rectificare sau ștergere a oricăror date personale pe care le deținem despre tine. Întrucât platforma noastră nu solicită crearea unui cont de utilizator și nu solicită adrese de e-mail sau nume, nu stocăm profiluri de identificare individuală.
        </p>
      </div>
    </div>
  );
}
