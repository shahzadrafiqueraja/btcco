import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nutzungsbedingungen & Haftungsausschluss | BTCCO",
  description: "Términos de servicio de BTCCO. Herramientas gratuitas para fines puramente informativos y educativos. No constituyen asesoramiento financiero.",
  alternates: {
    canonical: "https://btcco.online/de/nutzungsbedingungen",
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

export default function NutzungsbedingungenPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>Nutzungsbedingungen & Haftungsausschluss</h1>
        <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>Última actualización: Septiembre 2026</p>

        {[
          {
            title: "1. Aceptación de los Términos",
            content: "Al acceder y hacer uso de las herramientas de BTCCO (btcco.online), reconoces y aceptas quedar vinculado por estos Términos de Servicio. Si no estás de acuerdo con alguno de los puntos expuestos, te solicitamos no utilizar esta plataforma.",
          },
          {
            title: "2. Descargo de Responsabilidad Financiera",
            content: "Todo el contenido, calculadoras, convertidores, simuladores y datos técnicos ofrecidos en BTCCO tienen un fin exclusivamente educativo e informativo. Ninguna información publicada en este sitio constituye asesoramiento financiero, recomendación de inversión, consultoría fiscal ni asesoría legal. El mercado de criptomonedas conlleva un alto riesgo de volatilidad y pérdida de capital. Realiza siempre tu propia investigación (DYOR) y consulta a profesionales certificados.",
          },
          {
            title: "3. Precisión de las Fórmulas y Datos",
            content: "Aunque nos esforzamos por mantener los modelos matemáticos y las cotizaciones en vivo con la máxima exactitud posible, BTCCO no ofrece garantías de ningún tipo respecto a la ausencia de errores o discrepancias derivadas de fallas en APIs externas o retrasos en la red. El uso de los resultados calculados es bajo tu propia responsabilidad.",
          },
          {
            title: "4. Naturaleza Gratuita del Servicio",
            content: "BTCCO proporciona su suite de herramientas de manera 100% gratuita y sin registro. Nos reservamos el derecho de actualizar, perfeccionar o retirar cualquiera de las utilidades en cualquier momento con el objetivo de optimizar la plataforma para la comunidad.",
          },
          {
            title: "5. Propiedad Intelectual",
            content: "El código, diseño gráfico, estructura y contenidos explicativos de este portal son propiedad de Jawad JD y BTCCO. Eres libre de enlazar y compartir nuestras calculadoras en tus redes, comunidades o artículos de análisis financiero.",
          },
        ].map(item => (
          <div key={item.title} className="rounded-xl p-6 mb-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="text-lg font-bold mb-2" style={{ color: "var(--foreground)" }}>{item.title}</h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}