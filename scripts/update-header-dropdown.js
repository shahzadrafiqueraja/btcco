const fs = require("fs");

let c = fs.readFileSync("src/components/Header.tsx", "utf-8");

const targetStr = `            {langOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-36 rounded-lg border border-[var(--card-border)] bg-[var(--card)] py-1 shadow-xl z-50">`;

const targetIdx = c.indexOf(targetStr);
if (targetIdx === -1) {
  console.error("Target string not found in Header.tsx");
  process.exit(1);
}

const before = c.substring(0, targetIdx);

const replacement = `            {langOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-44 max-h-96 overflow-y-auto rounded-lg border border-[var(--card-border)] bg-[var(--card)] py-1 shadow-xl z-50">
                {ALL_LANGUAGES.map((l) => (
                  <a
                    key={l.code}
                    href={l.url}
                    onClick={() => setLangOpen(false)}
                    className={\`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] \${
                      l.active ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                    }\`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{l.flag}</span>
                      <span>{l.name}</span>
                    </span>
                    {l.active && <span className="text-[var(--accent)]">✓</span>}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] p-2 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-[var(--card-border)] bg-[var(--card)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <Link
              href={homeHref}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[var(--foreground)]"
            >
              {homeLabel}
            </Link>
            <Link
              href={toolsHref}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[var(--foreground)]"
            >
              {toolsLabel}
            </Link>

            {/* Mobile language switcher */}
            <div className="pt-2 border-t border-[var(--card-border)]">
              <div className="text-xs font-semibold text-[var(--muted)] mb-2">
                {isJa ? "言語 / Language" : isVi ? "Ngôn ngữ / Language" : isUk ? "Мова / Language" : isRu ? "Язык / Language" : isId ? "Bahasa / Language" : isRo ? "Limbă / Language" : isSv ? "Språk / Language" : isTr ? "Dil / Language" : isPl ? "Język / Language" : isNl ? "Taal / Language" : isIt ? "Lingua / Language" : isPt ? "Idioma / Language" : isFr ? "Langue / Language" : isDe ? "Sprache / Language" : isEs ? "Idioma / Language" : "Language"}
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {ALL_LANGUAGES.map((l) => (
                  <a
                    key={l.code}
                    href={l.url}
                    onClick={() => setMobileOpen(false)}
                    className={\`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold \${
                      l.active
                        ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                        : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                    }\`}
                  >
                    <span>{l.flag}</span>
                    <span>{l.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
`;

const allLangsCode = `  const ALL_LANGUAGES = [
    { code: "en", label: "EN", name: "English", flag: "🇺🇸", url: enUrl, active: !isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && !isTr && !isSv && !isRo && !isId && !isRu && !isUk && !isVi && !isJa },
    { code: "es", label: "ES", name: "Español", flag: "🇪🇸", url: esUrl, active: isEs },
    { code: "de", label: "DE", name: "Deutsch", flag: "🇩🇪", url: deUrl, active: isDe },
    { code: "fr", label: "FR", name: "Français", flag: "🇫🇷", url: frUrl, active: isFr },
    { code: "pt", label: "PT", name: "Português", flag: "🇧🇷", url: ptUrl, active: isPt },
    { code: "it", label: "IT", name: "Italiano", flag: "🇮🇹", url: itUrl, active: isIt },
    { code: "nl", label: "NL", name: "Nederlands", flag: "🇳🇱", url: nlUrl, active: isNl },
    { code: "pl", label: "PL", name: "Polski", flag: "🇵🇱", url: plUrl, active: isPl },
    { code: "tr", label: "TR", name: "Türkçe", flag: "🇹🇷", url: trUrl, active: isTr },
    { code: "sv", label: "SV", name: "Svenska", flag: "🇸🇪", url: svUrl, active: isSv },
    { code: "ro", label: "RO", name: "Română", flag: "🇷🇴", url: roUrl, active: isRo },
    { code: "id", label: "ID", name: "Bahasa Indonesia", flag: "🇮🇩", url: idUrl, active: isId },
    { code: "ru", label: "RU", name: "Русский", flag: "🇷🇺", url: ruUrl, active: isRu },
    { code: "uk", label: "UK", name: "Українська", flag: "🇺🇦", url: ukUrl, active: isUk },
    { code: "vi", label: "VI", name: "Tiếng Việt", flag: "🇻🇳", url: viUrl, active: isVi },
    { code: "ja", label: "JA", name: "日本語", flag: "🇯🇵", url: jaUrl, active: isJa },
  ];

  return (`;

let newBefore = before.replace("  return (", allLangsCode);
fs.writeFileSync("src/components/Header.tsx", newBefore + replacement, "utf-8");
console.log("Successfully updated Header.tsx dropdown and mobile menu for all 16 languages!");
