const fs = require("fs");

const headerTsx = `"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Globe } from "lucide-react";
import {
  getEsUrlForEnSlug,
  getDeUrlForEnSlug,
  getFrUrlForEnSlug,
  getEnUrlForEsSlug,
  getDeUrlForEsSlug,
  getFrUrlForEsSlug,
  getEnUrlForDeSlug,
  getEsUrlForDeSlug,
  getFrUrlForDeSlug,
  getEnUrlForFrSlug,
  getEsUrlForFrSlug,
  getDeUrlForFrSlug,
} from "@/lib/slug-map";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const pathname = usePathname() || "/";
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Normalize path: remove hash, query string, trailing slashes
  const cleanPath = pathname.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
  const isEs = cleanPath.startsWith("/es");
  const isDe = cleanPath.startsWith("/de");
  const isFr = cleanPath.startsWith("/fr");

  // Sync html lang attribute
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = isFr ? "fr" : isDe ? "de" : isEs ? "es" : "en";
    }
  }, [isDe, isEs, isFr]);

  let enUrl = "/";
  let esUrl = "/es";
  let deUrl = "/de";
  let frUrl = "/fr";

  if (isFr) {
    frUrl = cleanPath;

    if (cleanPath === "/fr") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
    } else if (cleanPath.startsWith("/fr/outils/")) {
      const frSlug = cleanPath.replace("/fr/outils/", "");
      enUrl = getEnUrlForFrSlug(frSlug);
      esUrl = getEsUrlForFrSlug(frSlug);
      deUrl = getDeUrlForFrSlug(frSlug);
    } else if (cleanPath === "/fr/outils") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
    } else if (cleanPath === "/fr/a-propos") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
    } else if (cleanPath === "/fr/confidentialite") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
    } else if (cleanPath === "/fr/conditions") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
    } else {
      enUrl = cleanPath.replace(/^\/fr/, "") || "/";
      esUrl = `/es${enUrl === "/" ? "" : enUrl}`;
      deUrl = `/de${enUrl === "/" ? "" : enUrl}`;
    }
  } else if (isDe) {
    deUrl = cleanPath;

    if (cleanPath === "/de") {
      enUrl = "/";
      esUrl = "/es";
      frUrl = "/fr";
    } else if (cleanPath.startsWith("/de/werkzeuge/")) {
      const deSlug = cleanPath.replace("/de/werkzeuge/", "");
      enUrl = getEnUrlForDeSlug(deSlug);
      esUrl = getEsUrlForDeSlug(deSlug);
      frUrl = getFrUrlForDeSlug(deSlug);
    } else if (cleanPath === "/de/werkzeuge") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      frUrl = "/fr/outils";
    } else if (cleanPath === "/de/ueber-uns") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      frUrl = "/fr/a-propos";
    } else if (cleanPath === "/de/datenschutz") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      frUrl = "/fr/confidentialite";
    } else if (cleanPath === "/de/nutzungsbedingungen") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      frUrl = "/fr/conditions";
    } else {
      enUrl = cleanPath.replace(/^\/de/, "") || "/";
      esUrl = `/es${enUrl === "/" ? "" : enUrl}`;
      frUrl = `/fr${enUrl === "/" ? "" : enUrl}`;
    }
  } else if (isEs) {
    esUrl = cleanPath;

    if (cleanPath === "/es") {
      enUrl = "/";
      deUrl = "/de";
      frUrl = "/fr";
    } else if (cleanPath.startsWith("/es/herramientas/")) {
      const esSlug = cleanPath.replace("/es/herramientas/", "");
      enUrl = getEnUrlForEsSlug(esSlug);
      deUrl = getDeUrlForEsSlug(esSlug);
      frUrl = getFrUrlForEsSlug(esSlug);
    } else if (cleanPath === "/es/herramientas") {
      enUrl = "/tools";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
    } else if (cleanPath === "/es/sobre-nosotros") {
      enUrl = "/about";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
    } else if (cleanPath === "/es/privacidad") {
      enUrl = "/privacy";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
    } else if (cleanPath === "/es/terminos") {
      enUrl = "/terms";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
    } else {
      enUrl = cleanPath.replace(/^\/es/, "") || "/";
      deUrl = `/de${enUrl === "/" ? "" : enUrl}`;
      frUrl = `/fr${enUrl === "/" ? "" : enUrl}`;
    }
  } else {
    enUrl = cleanPath;

    if (cleanPath === "/") {
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
    } else if (cleanPath.startsWith("/tools/")) {
      const enSlug = cleanPath.replace("/tools/", "");
      esUrl = getEsUrlForEnSlug(enSlug);
      deUrl = getDeUrlForEnSlug(enSlug);
      frUrl = getFrUrlForEnSlug(enSlug);
    } else if (cleanPath === "/tools") {
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
    } else if (cleanPath === "/about") {
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
    } else if (cleanPath === "/privacy") {
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
    } else if (cleanPath === "/terms") {
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
    } else {
      esUrl = `/es${cleanPath}`;
      deUrl = `/de${cleanPath}`;
      frUrl = `/fr${cleanPath}`;
    }
  }

  const homeHref = isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";
  const toolsHref = isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";
  const homeLabel = isFr ? "Accueil" : isDe ? "Startseite" : isEs ? "Inicio" : "Home";
  const toolsLabel = isFr ? "Outils" : isDe ? "Werkzeuge" : isEs ? "Herramientas" : "Tools";
  const langLabel = isFr ? "🇫🇷 FR" : isDe ? "🇩🇪 DE" : isEs ? "🇪🇸 ES" : "🇺🇸 EN";

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--card-border)] bg-[var(--background)]/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link
          href={homeHref}
          className="flex items-center gap-2 text-xl font-extrabold tracking-tight"
        >
          <span className="text-[var(--accent)]">₿</span>
          <span className="text-[var(--foreground)]">BTCCO</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href={homeHref}
            className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
          >
            {homeLabel}
          </Link>
          <Link
            href={toolsHref}
            className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
          >
            {toolsLabel}
          </Link>
        </div>

        {/* Right side: lang switcher dropdown + mobile toggle */}
        <div className="flex items-center gap-3">
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setLangOpen((prev) => !prev)}
              className="flex items-center gap-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-3 py-1.5 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
              aria-label="Select language"
            >
              <Globe size={14} className="text-[var(--accent)]" />
              <span>{langLabel}</span>
              <ChevronDown size={14} className={`transition-transform ${langOpen ? "rotate-180" : ""}`} />
            </button>

            {langOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-36 rounded-lg border border-[var(--card-border)] bg-[var(--card)] py-1 shadow-xl z-50">
                <a
                  href={enUrl}
                  onClick={() => setLangOpen(false)}
                  className={`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] ${
                    !isEs && !isDe && !isFr ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>🇺🇸</span>
                    <span>English</span>
                  </span>
                  {!isEs && !isDe && !isFr && <span className="text-[var(--accent)]">✓</span>}
                </a>
                <a
                  href={esUrl}
                  onClick={() => setLangOpen(false)}
                  className={`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] ${
                    isEs ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>🇪🇸</span>
                    <span>Español</span>
                  </span>
                  {isEs && <span className="text-[var(--accent)]">✓</span>}
                </a>
                <a
                  href={deUrl}
                  onClick={() => setLangOpen(false)}
                  className={`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] ${
                    isDe ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>🇩🇪</span>
                    <span>Deutsch</span>
                  </span>
                  {isDe && <span className="text-[var(--accent)]">✓</span>}
                </a>
                <a
                  href={frUrl}
                  onClick={() => setLangOpen(false)}
                  className={`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] ${
                    isFr ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>🇫🇷</span>
                    <span>Français</span>
                  </span>
                  {isFr && <span className="text-[var(--accent)]">✓</span>}
                </a>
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
                {isFr ? "Langue / Language" : isDe ? "Sprache / Language" : isEs ? "Idioma / Language" : "Language"}
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                <a
                  href={enUrl}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold ${
                    !isEs && !isDe && !isFr
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                  }`}
                >
                  <span>🇺🇸</span>
                  <span>EN</span>
                </a>
                <a
                  href={esUrl}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold ${
                    isEs
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                  }`}
                >
                  <span>🇪🇸</span>
                  <span>ES</span>
                </a>
                <a
                  href={deUrl}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold ${
                    isDe
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                  }`}
                >
                  <span>🇩🇪</span>
                  <span>DE</span>
                </a>
                <a
                  href={frUrl}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold ${
                    isFr
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                  }`}
                >
                  <span>🇫🇷</span>
                  <span>FR</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
`;

fs.writeFileSync("src/components/Header.tsx", headerTsx, "utf-8");
console.log("Updated Header.tsx with 4-way language switching!");