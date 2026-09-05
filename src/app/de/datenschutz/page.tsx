import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutzerklärung (DSGVO) | BTCCO",
  description: "Política de privacidad de BTCCO. Respetamos tu privacidad: sin registros obligatorios, sin venta de datos personales y cálculos procesados localmente en tu navegador.",
  alternates: {
    canonical: "https://btcco.online/de/datenschutz",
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

export default function DatenschutzPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>Datenschutzerklärung (DSGVO)</h1>
        <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>Última actualización: Septiembre 2026</p>

        {[
          {
            title: "1. Visión General",
            content: "En BTCCO (btcco.online) nos tomamos muy en serio la privacidad de nuestros usuarios. Esta política describe qué datos recopilamos y cómo los tratamos. En resumen: recopilamos lo mínimo indispensable para el funcionamiento técnico, no vendemos datos a terceros y no requieres registrarte ni ingresar correos electrónicos para utilizar nuestras calculadoras.",
          },
          {
            title: "2. Información que Procesamos",
            content: "BTCCO no solicita la creación de cuentas ni recopila nombres, direcciones o números telefónicos. Todos los datos financieros que introduces en nuestras herramientas (precios de compra, montos invertidos, comisiones) se computan exclusivamente de forma local en tu navegador mediante código del lado del cliente (JavaScript) y nunca se envían a nuestros servidores.",
          },
          {
            title: "3. Publicidad y Google AdSense",
            content: "Mostramos anuncios publicitarios a través de la red de Google AdSense para mantener todas las herramientas gratuitas. Google utiliza cookies para personalizar o servir anuncios basados en visitas anteriores a este o a otros sitios de internet. Puedes gestionar o inhabilitar la personalización de anuncios accediendo a la configuración de anuncios de Google (adssettings.google.com).",
          },
          {
            title: "4. Cookies y Analítica Web",
            content: "Utilizamos cookies estándar de analítica para evaluar métricas agregadas de tráfico y usabilidad (páginas más visitadas, tiempos de carga, navegadores utilizados). No utilizamos cookies invasivas de rastreo personal cruzado ni vendemos perfiles de usuario.",
          },
          {
            title: "5. APIs Públicas de Terceros",
            content: "Nuestras calculadoras obtienen cotizaciones de mercado en tiempo real desde APIs públicas de referencia (CoinGecko, Alternative.me, Mempool.space). Estas consultas son de solo lectura y no transmiten ningún dato confidencial sobre tus operaciones.",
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