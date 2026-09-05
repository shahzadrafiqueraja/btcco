import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Integritetspolicy (GDPR) | BTCCO",
  description: "Integritetspolicy och information om dataskydd i enlighet med EU:s allmänna dataskyddsförordning (GDPR) på BTCCO.",
  alternates: {
    canonical: "https://btcco.online/sv/integritetspolicy",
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

export default function IntegritetspolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Integritetspolicy (GDPR)
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Hos BTCCO (btcco.online), tillgänglig via https://btcco.online, är våra besökares integritet en av våra främsta prioriteringar. Denna integritetspolicy förklarar vilka typer av information som samlas in och hur vi behandlar data i enlighet med EU:s allmänna dataskyddsförordning (GDPR).
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>1. Klientbaserade Beräkningar</h2>
        <p>
          Samtliga finansiella inmatningar, portföljvärden, inköpspriser och kalkylatorparametrar som du anger på webbplatsen behandlas uteslutande lokalt i din egen webbläsare via JavaScript. Vi lagrar eller överför aldrig dina personliga investeringssiffror till våra servrar.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>2. Loggfiler och Statistik</h2>
        <p>
          BTCCO följer standardiserade procedurer för användning av loggfiler på servernivå. Dessa filer loggar IP-adresser, webbläsartyp, internetleverantör (ISP), datum- och tidsstämplar samt referenssidor i syfte att analysera trender, administrera webbplatsen och förhindra överbelastningsattacker. Denna information är inte kopplad till några personligt identifierbara uppgifter.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>3. Cookies och Tredjepartsannonser</h2>
        <p>
          Vi kan använda cookies för att förbättra webbplatsens funktionalitet och stödja annonsering genom tredjepartsleverantörer såsom Google AdSense. Tredjepartsleverantörer använder cookies för att visa relevanta annonser baserat på användares tidigare besök på vår och andra webbplatser. Du kan när som helst stänga av cookies via inställningarna i din webbläsare.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>4. Dina Rättigheter Enligt GDPR</h2>
        <p>
          Som användare inom Europeiska unionen har du rätt att begära tillgång till, rättelse av eller radering av eventuella personuppgifter. Eftersom vi inte kräver något användarkonto och inte samlar in namn eller kontaktuppgifter, hanterar vi inga identifierbara användarprofiler. Vid frågor är du välkommen att kontakta oss via kontaktinformationen på webbplatsen.
        </p>
      </div>
    </div>
  );
}
