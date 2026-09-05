import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre BTCCO — Herramientas Gratuitas de Bitcoin por Jawad JD | BTCCO",
  description: "BTCCO fue creado por Jawad JD: desarrollador web, especialista SEO con más de 14 años de experiencia y trader activo de Bitcoin. Herramientas 100% gratuitas.",
  alternates: {
    canonical: "https://btcco.online/es/sobre-nosotros",
    languages: {
      en: "https://btcco.online/about",
      es: "https://btcco.online/es/sobre-nosotros",
      de: "https://btcco.online/de/ueber-uns",
      fr: "https://btcco.online/fr/a-propos",
      pt: "https://btcco.online/pt/sobre-nos",
      it: "https://btcco.online/it/chi-siamo",
      nl: "https://btcco.online/nl/over-ons",
      pl: "https://btcco.online/pl/o-nas",
      tr: "https://btcco.online/tr/hakkimizda",
      sv: "https://btcco.online/sv/om-oss",
      ro: "https://btcco.online/ro/despre-noi",
      id: "https://btcco.online/id/tentang-kami",
      ru: "https://btcco.online/ru/o-nas",
      uk: "https://btcco.online/uk/pro-nas",
      vi: "https://btcco.online/vi/ve-chung-toi",
      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",
      ko: "https://btcco.online/ko/hoesa-sogae",
      zh: "https://btcco.online/zh/guanyu-women",
      ar: "https://btcco.online/ar/man-nahnu",
      "x-default": "https://btcco.online/about",
    },
  },
  openGraph: {
    title: "Sobre BTCCO",
    description: "Herramientas de Bitcoin y criptomonedas gratuitas creadas por un desarrollador, SEO y trader para quienes están cansados de pagar suscripciones.",
    type: "website",
    url: "https://btcco.online/es/sobre-nosotros",
  },
};

export default function SobreNosotrosPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Sobre BTCCO",
    url: "https://btcco.online/es/sobre-nosotros",
    author: {
      "@type": "Person",
      name: "Jawad JD",
      jobTitle: "Desarrollador Web y Especialista SEO",
      description: "Desarrollador con más de 14 años de experiencia en SEO y trader activo de Bitcoin.",
      knowsAbout: ["Bitcoin", "Criptomonedas", "SEO", "Desarrollo Web", "Trading"],
    },
    publisher: { "@type": "Organization", name: "BTCCO", url: "https://btcco.online/es" },
    inLanguage: "es",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="min-h-screen" style={{ background: "var(--background)" }}>
        <div className="max-w-3xl mx-auto px-4 py-12">

          {/* Hero */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold" style={{ background: "rgba(247,147,26,0.15)", border: "2px solid var(--accent)", color: "var(--accent)" }}>
              JJ
            </div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>Sobre BTCCO</h1>
            <p className="text-lg" style={{ color: "var(--muted)" }}>Herramientas Gratuitas de Bitcoin y Criptomonedas — Creadas por un Desarrollador Cansado de Pagar</p>
          </div>

          {/* Historia */}
          <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>La Historia Detrás de BTCCO</h2>
            <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              <p>
                Mi nombre es <strong style={{ color: "var(--foreground)" }}>Jawad JD</strong>. Soy desarrollador de software, especialista en SEO con más de <strong style={{ color: "var(--foreground)" }}>14 años de experiencia práctica</strong> y trader activo de criptomonedas. Comencé a crear sitios web y posicionarlos en Google mucho antes de que la mayoría de las personas escuchara el término &quot;SEO&quot;.
              </p>
              <p>
                Al igual que miles de traders e inversores de criptomonedas, durante años pagué por herramientas que deberían ser completamente gratuitas. Calculadoras de ganancias, simuladores DCA, calculadoras de liquidación de futuros, estimadores de impuestos... casi todas las plataformas imponen tarifas mensuales desproporcionadas por cálculos que no son más que matemáticas básicas. Koinly cobra $199 USD al año, otros software más de $99 USD, obligándote a pagar una suscripción para cada cálculo individual.
              </p>
              <p>
                Me cansé de esa situación. Por eso construí BTCCO.
              </p>
              <p>
                BTCCO nació como un proyecto personal: una colección de herramientas que yo mismo utilizo todos los días en mi operativa como trader. Con el tiempo se convirtió en una suite integral pensada para cualquier persona que crea que las calculadoras financieras básicas deben ser universales y sin costo. Si vas a tomar una decisión de inversión, mereces tener acceso a herramientas precisas, rápidas y gratuitas, sin barreras ni letras pequeñas.
              </p>
            </div>
          </div>

          {/* Para quién es */}
          <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Para Quién es BTCCO</h2>
            <div className="space-y-3">
              {[
                { icon: "😤", title: "Personas cansadas de pagar suscripciones", desc: "Si alguna vez tuviste que pagar una cuota mensual solo para calcular tus beneficios cripto o estimar tu carga fiscal, BTCCO está hecho para ti." },
                { icon: "📊", title: "Traders que necesitan respuestas instantáneas", desc: "Ya sea que estés calculando un precio de liquidación a las 2 de la madrugada o revisando tu precio medio DCA, BTCCO te da la respuesta en segundos sin registros." },
                { icon: "🌍", title: "Comunidad hispanohablante global", desc: "Bitcoin es global. Creemos firmemente que los inversores en España, México, Argentina, Colombia y todo el mundo hispanohablante merecen herramientas nativas en su idioma." },
                { icon: "🎓", title: "Nuevos inversores aprendiendo a operar", desc: "Cada calculadora incluye explicaciones pedagógicas detalladas de las fórmulas matemáticas utilizadas. No solo un número, sino el conocimiento detrás del cálculo." },
              ].map(item => (
                <div key={item.title} className="flex gap-3 p-3 rounded-lg" style={{ background: "var(--background)" }}>
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <div className="font-medium text-sm" style={{ color: "var(--foreground)" }}>{item.title}</div>
                    <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Credenciales */}
          <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Sobre el Autor — Jawad JD</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              {[
                { icon: "💻", label: "Desarrollador Web", desc: "Creando aplicaciones web robustas y escalables durante más de una década." },
                { icon: "🔍", label: "14 Años en SEO", desc: "Especialista en arquitectura técnica, optimización semántica y experiencia de usuario." },
                { icon: "₿", label: "Trader de Cripto", desc: "Inversor activo con experiencia real en múltiples ciclos alcistas y bajistas de Bitcoin." },
              ].map(c => (
                <div key={c.label} className="text-center p-4 rounded-lg" style={{ background: "var(--background)" }}>
                  <div className="text-2xl mb-2">{c.icon}</div>
                  <div className="font-bold text-sm mb-1" style={{ color: "var(--accent)" }}>{c.label}</div>
                  <div className="text-xs" style={{ color: "var(--muted)" }}>{c.desc}</div>
                </div>
              ))}
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              Al ser simultáneamente desarrollador y trader activo, cada herramienta de BTCCO está concebida desde la óptica de quien realmente la necesita en su día a día. Sé qué datos son críticos al ejecutar una orden, cuáles son los errores de cálculo más comunes y qué dudas surgen al gestionar el riesgo. Esa experiencia práctica moldea cada funcionalidad, fórmula y guía de esta web.
            </p>
          </div>

          {/* Compromiso */}
          <div className="rounded-xl p-6 mb-6" style={{ background: "rgba(247,147,26,0.06)", border: "1px solid rgba(247,147,26,0.3)" }}>
            <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>Nuestro Compromiso: Gratis Para Siempre</h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              BTCCO siempre será gratuito. Nos financiamos a través de publicidad responsable mediante Google AdSense. Jamás pondremos una calculadora detrás de un muro de pago, nunca te pediremos crear una cuenta para calcular tus números y jamás venderemos tus datos. Toda la propuesta de valor de BTCCO es simple: entra, calcula lo que necesitas y vuelve a tu operativa sin fricciones.
            </p>
          </div>

          {/* Herramientas */}
          <div className="text-center p-6 rounded-xl" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <div className="text-4xl font-bold mb-1" style={{ color: "var(--accent)" }}>35+</div>
            <div className="text-sm" style={{ color: "var(--muted)" }}>Herramientas Gratuitas de Bitcoin y Cripto · Sin Cuentas · Sin Muros de Pago · Siempre</div>
            <a href="/es/herramientas" className="mt-4 inline-block px-6 py-2 rounded-lg font-semibold text-sm" style={{ background: "var(--accent)", color: "#000" }}>
              Explorar Todas las Herramientas →
            </a>
          </div>

          <p className="text-xs text-center mt-6" style={{ color: "var(--muted)" }}>
            📅 Última actualización: Septiembre 2026
          </p>
        </div>
      </div>
    </>
  );
}