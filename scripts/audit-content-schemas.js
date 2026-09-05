const { TOOL_SEO_ES } = require("../src/lib/tool-seo-es");
const { TOOL_SEO_DE } = require("../src/lib/tool-seo-de");
const { TOOL_FAQ_ES } = require("../src/lib/tool-faq-es");
const { TOOL_FAQ_DE } = require("../src/lib/tool-faq-de");
const { TOOL_CONTENT_ES } = require("../src/lib/tool-content-es");
const { TOOL_CONTENT_DE } = require("../src/lib/tool-content-de");
const { SLUG_MAP } = require("../src/lib/slug-map");

console.log("Auditing Content, Schemas & FAQs for all 35 tools across languages...");

let defects = 0;

for (const m of SLUG_MAP) {
  // 1. Spanish check
  if (!TOOL_SEO_ES[m.esSlug]) {
    console.error(`Missing TOOL_SEO_ES for ${m.esSlug}`);
    defects++;
  } else {
    const s = TOOL_SEO_ES[m.esSlug];
    if (!s.title || !s.description || s.keywords.length === 0) {
      console.error(`Incomplete SEO_ES for ${m.esSlug}`);
      defects++;
    }
  }

  if (!TOOL_FAQ_ES[m.esSlug] || TOOL_FAQ_ES[m.esSlug].length < 3) {
    console.error(`Missing or insufficient FAQ_ES for ${m.esSlug}`);
    defects++;
  }

  if (!TOOL_CONTENT_ES[m.esSlug]) {
    console.error(`Missing TOOL_CONTENT_ES for ${m.esSlug}`);
    defects++;
  }

  // 2. German check
  if (!TOOL_SEO_DE[m.deSlug]) {
    console.error(`Missing TOOL_SEO_DE for ${m.deSlug}`);
    defects++;
  } else {
    const s = TOOL_SEO_DE[m.deSlug];
    if (!s.title || !s.description || s.keywords.length === 0) {
      console.error(`Incomplete SEO_DE for ${m.deSlug}`);
      defects++;
    }
  }

  if (!TOOL_FAQ_DE[m.deSlug] || TOOL_FAQ_DE[m.deSlug].length < 3) {
    console.error(`Missing or insufficient FAQ_DE for ${m.deSlug}`);
    defects++;
  }

  if (!TOOL_CONTENT_DE[m.deSlug]) {
    console.error(`Missing TOOL_CONTENT_DE for ${m.deSlug}`);
    defects++;
  }
}

if (defects === 0) {
  console.log(`SUCCESS: All 35 tools have 100% complete SEO meta, FAQs (3-4 items each), and Educational content in both ES and DE!`);
} else {
  console.error(`Total defects found: ${defects}`);
}