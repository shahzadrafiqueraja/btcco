const fs = require("fs");

let code = fs.readFileSync("src/components/Footer.tsx", "utf-8");

// Add topToolsDe
const topToolsDeStr = `const topToolsDe = [
  { slug: "bitcoin-gewinn-rechner", icon: "💰", name: "Bitcoin-Gewinnrechner" },
  { slug: "bitcoin-sparplan-rechner", icon: "📅", name: "Bitcoin-Sparplan-Rechner" },
  { slug: "satoshi-in-euro-rechner", icon: "₿", name: "Satoshi in Euro Rechner" },
  { slug: "bitcoin-fear-and-greed-index", icon: "😱", name: "Fear & Greed Index" },
  { slug: "bitcoin-halving-countdown", icon: "⏰", name: "Halving Countdown" },
  { slug: "bitcoin-mining-rechner", icon: "⛏️", name: "Mining-Rechner" },
];

`;

code = code.replace("export default function Footer", topToolsDeStr + "export default function Footer");

// In component:
code = code.replace(
  "const isEs = pathname.startsWith(\"/es\");",
  "const isEs = pathname.startsWith(\"/es\");\n  const isDe = pathname.startsWith(\"/de\");"
);

code = code.replace(
  "const homeHref = isEs ? \"/es\" : \"/\";",
  "const homeHref = isDe ? \"/de\" : isEs ? \"/es\" : \"/\";"
);

code = code.replace(
  `const tagline = isEs
    ? "Herramientas gratuitas de Bitcoin y criptomonedas para todos"
    : "Free Bitcoin & Crypto Tools for Everyone";`,
  `const tagline = isDe
    ? "Kostenlose Bitcoin- & Krypto-Werkzeuge für alle"
    : isEs
    ? "Herramientas gratuitas de Bitcoin y criptomonedas para todos"
    : "Free Bitcoin & Crypto Tools for Everyone";`
);

code = code.replace(
  `const toolsHeading = isEs ? "HERRAMIENTAS" : "TOOLS";
  const companyHeading = isEs ? "EMPRESA" : "COMPANY";
  const disclaimerHeading = isEs ? "AVISO LEGAL" : "DISCLAIMER";`,
  `const toolsHeading = isDe ? "WERKZEUGE" : isEs ? "HERRAMIENTAS" : "TOOLS";
  const companyHeading = isDe ? "UNTERNEHMEN" : isEs ? "EMPRESA" : "COMPANY";
  const disclaimerHeading = isDe ? "HAFTUNGSAUSSCHLUSS" : isEs ? "AVISO LEGAL" : "DISCLAIMER";`
);

code = code.replace(
  `const companyLinks = isEs
    ? [
        { label: "Sobre Nosotros", href: "/es/sobre-nosotros" },
        { label: "Política de Privacidad", href: "/es/privacidad" },
        { label: "Términos de Servicio", href: "/es/terminos" },
      ]
    : [
        { label: "About Us", href: "/about" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
      ];`,
  `const companyLinks = isDe
    ? [
        { label: "Über uns", href: "/de/ueber-uns" },
        { label: "Datenschutzerklärung", href: "/de/datenschutz" },
        { label: "Nutzungsbedingungen", href: "/de/nutzungsbedingungen" },
      ]
    : isEs
    ? [
        { label: "Sobre Nosotros", href: "/es/sobre-nosotros" },
        { label: "Política de Privacidad", href: "/es/privacidad" },
        { label: "Términos de Servicio", href: "/es/terminos" },
      ]
    : [
        { label: "About Us", href: "/about" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
      ];`
);

code = code.replace(
  "const toolsList = isEs ? topToolsEs : topToolsEn;",
  "const toolsList = isDe ? topToolsDe : isEs ? topToolsEs : topToolsEn;"
);

code = code.replace(
  "const toolsBase = isEs ? \"/es/herramientas\" : \"/tools\";",
  "const toolsBase = isDe ? \"/de/werkzeuge\" : isEs ? \"/es/herramientas\" : \"/tools\";"
);

// Disclaimers:
code = code.replace(
  `{isEs
                ? "Este sitio web es solo para fines informativos y educativos. No constituye asesoramiento financiero ni recomendación de inversión."
                : t.common.disclaimer}`,
  `{isDe
                ? "Diese Website dient ausschließlich Informations- und Bildungszwecken. Sie stellt keine Finanz- oder Anlageberatung dar."
                : isEs
                ? "Este sitio web es solo para fines informativos y educativos. No constituye asesoramiento financiero ni recomendación de inversión."
                : t.common.disclaimer}`
);

code = code.replace(
  `{isEs
                ? "Los precios de las criptomonedas son altamente volátiles. Realiza siempre tu propia investigación antes de tomar cualquier decisión de inversión."
                : "Cryptocurrency prices are highly volatile. Always do your own research before making any investment decisions."}`,
  `{isDe
                ? "Kryptowährungskurse unterliegen starken Schwankungen. Führe stets deine eigene Recherche (DYOR) durch, bevor du finanzielle Entscheidungen triffst."
                : isEs
                ? "Los precios de las criptomonedas son altamente volátiles. Realiza siempre tu propia investigación antes de tomar cualquier decisión de inversión."
                : "Cryptocurrency prices are highly volatile. Always do your own research before making any investment decisions."}`
);

// Bottom bar:
code = code.replace(
  `<p>{isEs ? "© 2026 BTCCO.online — Todos los derechos reservados." : \`© 2026 BTCCO.online — \${t.footer.rights}\`}</p>`,
  `<p>{isDe ? "© 2026 BTCCO.online — Alle Rechte vorbehalten." : isEs ? "© 2026 BTCCO.online — Todos los derechos reservados." : \`© 2026 BTCCO.online — \${t.footer.rights}\`}</p>`
);

code = code.replace(
  `{isEs ? "No es asesoramiento financiero" : "Not financial advice"}`,
  `{isDe ? "Keine Finanzberatung" : isEs ? "No es asesoramiento financiero" : "Not financial advice"}`
);

fs.writeFileSync("src/components/Footer.tsx", code, "utf-8");
console.log("Updated Footer.tsx with German language support!");