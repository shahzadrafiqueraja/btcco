"use client";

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
  getPtUrlForEnSlug,
  getPtUrlForEsSlug,
  getPtUrlForDeSlug,
  getPtUrlForFrSlug,
  getEnUrlForPtSlug,
  getEsUrlForPtSlug,
  getDeUrlForPtSlug,
  getFrUrlForPtSlug,
  getItUrlForEnSlug,
  getItUrlForEsSlug,
  getItUrlForDeSlug,
  getItUrlForFrSlug,
  getItUrlForPtSlug,
  getEnUrlForItSlug,
  getEsUrlForItSlug,
  getDeUrlForItSlug,
  getFrUrlForItSlug,
  getPtUrlForItSlug,
  getNlUrlForEnSlug,
  getNlUrlForEsSlug,
  getNlUrlForDeSlug,
  getNlUrlForFrSlug,
  getNlUrlForPtSlug,
  getNlUrlForItSlug,
  getEnUrlForNlSlug,
  getEsUrlForNlSlug,
  getDeUrlForNlSlug,
  getFrUrlForNlSlug,
  getPtUrlForNlSlug,
  getItUrlForNlSlug,
  getPlUrlForEnSlug,
  getPlUrlForEsSlug,
  getPlUrlForDeSlug,
  getPlUrlForFrSlug,
  getPlUrlForPtSlug,
  getPlUrlForItSlug,
  getPlUrlForNlSlug,
  getEnUrlForPlSlug,
  getEsUrlForPlSlug,
  getDeUrlForPlSlug,
  getFrUrlForPlSlug,
  getPtUrlForPlSlug,
  getItUrlForPlSlug,
  getNlUrlForPlSlug,
  getTrUrlForEnSlug,
  getTrUrlForEsSlug,
  getTrUrlForDeSlug,
  getTrUrlForFrSlug,
  getTrUrlForPtSlug,
  getTrUrlForItSlug,
  getTrUrlForNlSlug,
  getTrUrlForPlSlug,
  getEnUrlForTrSlug,
  getEsUrlForTrSlug,
  getDeUrlForTrSlug,
  getFrUrlForTrSlug,
  getPtUrlForTrSlug,
  getItUrlForTrSlug,
  getNlUrlForTrSlug,
  getPlUrlForTrSlug,
  getSvUrlForEnSlug,
  getSvUrlForEsSlug,
  getSvUrlForDeSlug,
  getSvUrlForFrSlug,
  getSvUrlForPtSlug,
  getSvUrlForItSlug,
  getSvUrlForNlSlug,
  getSvUrlForPlSlug,
  getSvUrlForTrSlug,
  getEnUrlForSvSlug,
  getEsUrlForSvSlug,
  getDeUrlForSvSlug,
  getFrUrlForSvSlug,
  getPtUrlForSvSlug,
  getItUrlForSvSlug,
  getNlUrlForSvSlug,
  getPlUrlForSvSlug,
  getTrUrlForSvSlug,
  getRoUrlForEnSlug,
  getRoUrlForEsSlug,
  getRoUrlForDeSlug,
  getRoUrlForFrSlug,
  getRoUrlForPtSlug,
  getRoUrlForItSlug,
  getRoUrlForNlSlug,
  getRoUrlForPlSlug,
  getRoUrlForTrSlug,
  getRoUrlForSvSlug,
  getEnUrlForRoSlug,
  getEsUrlForRoSlug,
  getDeUrlForRoSlug,
  getFrUrlForRoSlug,
  getPtUrlForRoSlug,
  getItUrlForRoSlug,
  getNlUrlForRoSlug,
  getPlUrlForRoSlug,
  getTrUrlForRoSlug,
  getSvUrlForRoSlug,
  getIdUrlForEnSlug,
  getIdUrlForEsSlug,
  getIdUrlForDeSlug,
  getIdUrlForFrSlug,
  getIdUrlForPtSlug,
  getIdUrlForItSlug,
  getIdUrlForNlSlug,
  getIdUrlForPlSlug,
  getIdUrlForTrSlug,
  getIdUrlForSvSlug,
  getIdUrlForRoSlug,
  getEnUrlForIdSlug,
  getEsUrlForIdSlug,
  getDeUrlForIdSlug,
  getFrUrlForIdSlug,
  getPtUrlForIdSlug,
  getItUrlForIdSlug,
  getNlUrlForIdSlug,
  getPlUrlForIdSlug,
  getTrUrlForIdSlug,
  getSvUrlForIdSlug,
  getRoUrlForIdSlug,
  getRuUrlForEnSlug,
  getRuUrlForEsSlug,
  getRuUrlForDeSlug,
  getRuUrlForFrSlug,
  getRuUrlForPtSlug,
  getRuUrlForItSlug,
  getRuUrlForNlSlug,
  getRuUrlForPlSlug,
  getRuUrlForTrSlug,
  getRuUrlForSvSlug,
  getRuUrlForRoSlug,
  getRuUrlForIdSlug,
  getEnUrlForRuSlug,
  getEsUrlForRuSlug,
  getDeUrlForRuSlug,
  getFrUrlForRuSlug,
  getPtUrlForRuSlug,
  getItUrlForRuSlug,
  getNlUrlForRuSlug,
  getPlUrlForRuSlug,
  getTrUrlForRuSlug,
  getSvUrlForRuSlug,
  getRoUrlForRuSlug,
  getIdUrlForRuSlug,
  getUkUrlForEnSlug,
  getUkUrlForEsSlug,
  getUkUrlForDeSlug,
  getUkUrlForFrSlug,
  getUkUrlForPtSlug,
  getUkUrlForItSlug,
  getUkUrlForNlSlug,
  getUkUrlForPlSlug,
  getUkUrlForTrSlug,
  getUkUrlForSvSlug,
  getUkUrlForRoSlug,
  getUkUrlForIdSlug,
  getUkUrlForRuSlug,
  getEnUrlForUkSlug,
  getEsUrlForUkSlug,
  getDeUrlForUkSlug,
  getFrUrlForUkSlug,
  getPtUrlForUkSlug,
  getItUrlForUkSlug,
  getNlUrlForUkSlug,
  getPlUrlForUkSlug,
  getTrUrlForUkSlug,
  getSvUrlForUkSlug,
  getRoUrlForUkSlug,
  getIdUrlForUkSlug,
  getRuUrlForUkSlug,
  getViUrlForEnSlug,
  getViUrlForEsSlug,
  getViUrlForDeSlug,
  getViUrlForFrSlug,
  getViUrlForPtSlug,
  getViUrlForItSlug,
  getViUrlForNlSlug,
  getViUrlForPlSlug,
  getViUrlForTrSlug,
  getViUrlForSvSlug,
  getViUrlForRoSlug,
  getViUrlForIdSlug,
  getViUrlForRuSlug,
  getViUrlForUkSlug,
  getEnUrlForViSlug,
  getEsUrlForViSlug,
  getDeUrlForViSlug,
  getFrUrlForViSlug,
  getPtUrlForViSlug,
  getItUrlForViSlug,
  getNlUrlForViSlug,
  getPlUrlForViSlug,
  getTrUrlForViSlug,
  getSvUrlForViSlug,
  getRoUrlForViSlug,
  getIdUrlForViSlug,
  getRuUrlForViSlug,
  getUkUrlForViSlug,
  getJaUrlForEnSlug,
  getJaUrlForEsSlug,
  getJaUrlForDeSlug,
  getJaUrlForFrSlug,
  getJaUrlForPtSlug,
  getJaUrlForItSlug,
  getJaUrlForNlSlug,
  getJaUrlForPlSlug,
  getJaUrlForTrSlug,
  getJaUrlForSvSlug,
  getJaUrlForRoSlug,
  getJaUrlForIdSlug,
  getJaUrlForRuSlug,
  getJaUrlForUkSlug,
  getJaUrlForViSlug,
  getEnUrlForJaSlug,
  getEsUrlForJaSlug,
  getDeUrlForJaSlug,
  getFrUrlForJaSlug,
  getPtUrlForJaSlug,
  getItUrlForJaSlug,
  getNlUrlForJaSlug,
  getPlUrlForJaSlug,
  getTrUrlForJaSlug,
  getSvUrlForJaSlug,
  getRoUrlForJaSlug,
  getIdUrlForJaSlug,
  getRuUrlForJaSlug,
  getUkUrlForJaSlug,
  getViUrlForJaSlug,
  getKoUrlForEnSlug,
  getKoUrlForEsSlug,
  getKoUrlForDeSlug,
  getKoUrlForFrSlug,
  getKoUrlForPtSlug,
  getKoUrlForItSlug,
  getKoUrlForNlSlug,
  getKoUrlForPlSlug,
  getKoUrlForTrSlug,
  getKoUrlForSvSlug,
  getKoUrlForRoSlug,
  getKoUrlForIdSlug,
  getKoUrlForRuSlug,
  getKoUrlForUkSlug,
  getKoUrlForViSlug,
  getKoUrlForJaSlug,
  getEnUrlForKoSlug,
  getEsUrlForKoSlug,
  getDeUrlForKoSlug,
  getFrUrlForKoSlug,
  getPtUrlForKoSlug,
  getItUrlForKoSlug,
  getNlUrlForKoSlug,
  getPlUrlForKoSlug,
  getTrUrlForKoSlug,
  getSvUrlForKoSlug,
  getRoUrlForKoSlug,
  getIdUrlForKoSlug,
  getRuUrlForKoSlug,
  getUkUrlForKoSlug,
  getViUrlForKoSlug,
  getJaUrlForKoSlug,
  getZhUrlForEnSlug,
  getZhUrlForEsSlug,
  getZhUrlForDeSlug,
  getZhUrlForFrSlug,
  getZhUrlForPtSlug,
  getZhUrlForItSlug,
  getZhUrlForNlSlug,
  getZhUrlForPlSlug,
  getZhUrlForTrSlug,
  getZhUrlForSvSlug,
  getZhUrlForRoSlug,
  getZhUrlForIdSlug,
  getZhUrlForRuSlug,
  getZhUrlForUkSlug,
  getZhUrlForViSlug,
  getZhUrlForJaSlug,
  getZhUrlForKoSlug,
  getEnUrlForZhSlug,
  getEsUrlForZhSlug,
  getDeUrlForZhSlug,
  getFrUrlForZhSlug,
  getPtUrlForZhSlug,
  getItUrlForZhSlug,
  getNlUrlForZhSlug,
  getPlUrlForZhSlug,
  getTrUrlForZhSlug,
  getSvUrlForZhSlug,
  getRoUrlForZhSlug,
  getIdUrlForZhSlug,
  getRuUrlForZhSlug,
  getUkUrlForZhSlug,
  getViUrlForZhSlug,
  getJaUrlForZhSlug,
  getKoUrlForZhSlug,
  getArUrlForEnSlug,
  getArUrlForEsSlug,
  getArUrlForDeSlug,
  getArUrlForFrSlug,
  getArUrlForPtSlug,
  getArUrlForItSlug,
  getArUrlForNlSlug,
  getArUrlForPlSlug,
  getArUrlForTrSlug,
  getArUrlForSvSlug,
  getArUrlForRoSlug,
  getArUrlForIdSlug,
  getArUrlForRuSlug,
  getArUrlForUkSlug,
  getArUrlForViSlug,
  getArUrlForJaSlug,
  getArUrlForKoSlug,
  getArUrlForZhSlug,
  getEnUrlForArSlug,
  getEsUrlForArSlug,
  getDeUrlForArSlug,
  getFrUrlForArSlug,
  getPtUrlForArSlug,
  getItUrlForArSlug,
  getNlUrlForArSlug,
  getPlUrlForArSlug,
  getTrUrlForArSlug,
  getSvUrlForArSlug,
  getRoUrlForArSlug,
  getIdUrlForArSlug,
  getRuUrlForArSlug,
  getUkUrlForArSlug,
  getViUrlForArSlug,
  getJaUrlForArSlug,
  getKoUrlForArSlug,
  getZhUrlForArSlug,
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
  const isPt = cleanPath.startsWith("/pt");
  const isIt = cleanPath.startsWith("/it");
  const isNl = cleanPath.startsWith("/nl");
  const isPl = cleanPath.startsWith("/pl");
  const isTr = cleanPath.startsWith("/tr");
  const isSv = cleanPath.startsWith("/sv");
  const isRo = cleanPath.startsWith("/ro");
  const isId = cleanPath.startsWith("/id");
  const isRu = cleanPath.startsWith("/ru");
  const isUk = cleanPath.startsWith("/uk");
  const isVi = cleanPath.startsWith("/vi");
  const isJa = cleanPath.startsWith("/ja");
  const isKo = cleanPath.startsWith("/ko");
  const isZh = cleanPath.startsWith("/zh");
  const isAr = cleanPath.startsWith("/ar");

  // Sync html lang attribute
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = isAr ? "ar" : isZh ? "zh" : isKo ? "ko" : isJa ? "ja" : isVi ? "vi" : isUk ? "uk" : isRu ? "ru" : isId ? "id" : isRo ? "ro" : isSv ? "sv" : isTr ? "tr" : isPl ? "pl" : isNl ? "nl" : isIt ? "it" : isPt ? "pt" : isFr ? "fr" : isDe ? "de" : isEs ? "es" : "en";
      document.documentElement.dir = isAr ? "rtl" : "ltr";
    }
  }, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr, isSv, isRo, isId, isRu, isUk, isVi, isJa, isKo, isZh, isAr]);

  let enUrl = "/";
  let esUrl = "/es";
  let deUrl = "/de";
  let frUrl = "/fr";
  let ptUrl = "/pt";
  let itUrl = "/it";
  let nlUrl = "/nl";
  let plUrl = "/pl";
  let trUrl = "/tr";
  let svUrl = "/sv";
  let roUrl = "/ro";
  let idUrl = "/id";
  let ruUrl = "/ru";
  let ukUrl = "/uk";
  let viUrl = "/vi";
  let jaUrl = "/ja";
  let koUrl = "/ko";
  let zhUrl = "/zh";
  let arUrl = "/ar";

  if (isAr) {
    arUrl = cleanPath;

    if (cleanPath === "/ar") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
    } else if (cleanPath.startsWith("/ar/adawat/")) {
      const arSlug = cleanPath.replace("/ar/adawat/", "");
      enUrl = getEnUrlForArSlug(arSlug);
      esUrl = getEsUrlForArSlug(arSlug);
      deUrl = getDeUrlForArSlug(arSlug);
      frUrl = getFrUrlForArSlug(arSlug);
      ptUrl = getPtUrlForArSlug(arSlug);
      itUrl = getItUrlForArSlug(arSlug);
      nlUrl = getNlUrlForArSlug(arSlug);
      plUrl = getPlUrlForArSlug(arSlug);
      trUrl = getTrUrlForArSlug(arSlug);
      svUrl = getSvUrlForArSlug(arSlug);
      roUrl = getRoUrlForArSlug(arSlug);
      idUrl = getIdUrlForArSlug(arSlug);
      ruUrl = getRuUrlForArSlug(arSlug);
      ukUrl = getUkUrlForArSlug(arSlug);
      viUrl = getViUrlForArSlug(arSlug);
      jaUrl = getJaUrlForArSlug(arSlug);
      koUrl = getKoUrlForArSlug(arSlug);
      zhUrl = getZhUrlForArSlug(arSlug);
    } else if (cleanPath === "/ar/adawat") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
    } else if (cleanPath === "/ar/man-nahnu") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
    } else if (cleanPath === "/ar/siyasat-al-khususiyah") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
    } else if (cleanPath === "/ar/shurut-al-khidmah") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
      roUrl = "/ro/termeni-si-conditii";
      idUrl = "/id/syarat-ketentuan";
      ruUrl = "/ru/usloviya-ispolzovaniya";
      ukUrl = "/uk/umovy-vykorystannya";
      viUrl = "/vi/dieu-khoan-su-dung";
      jaUrl = "/ja/riyou-kiyaku";
      koUrl = "/ko/iyong-yakgwan";
      zhUrl = "/zh/fuwu-tiaokuan";
      arUrl = "/ar/shurut-al-khidmah";
    } else {
      enUrl = cleanPath.replace(/^\/ar/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);
      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);
      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);
      idUrl = "/id" + (enUrl === "/" ? "" : enUrl);
      ruUrl = "/ru" + (enUrl === "/" ? "" : enUrl);
      ukUrl = "/uk" + (enUrl === "/" ? "" : enUrl);
      viUrl = "/vi" + (enUrl === "/" ? "" : enUrl);
      jaUrl = "/ja" + (enUrl === "/" ? "" : enUrl);
      koUrl = "/ko" + (enUrl === "/" ? "" : enUrl);
      zhUrl = "/zh" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isZh) {
    zhUrl = cleanPath;

    if (cleanPath === "/zh") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/zh/gongju/")) {
      const zhSlug = cleanPath.replace("/zh/gongju/", "");
      enUrl = getEnUrlForZhSlug(zhSlug);
      esUrl = getEsUrlForZhSlug(zhSlug);
      deUrl = getDeUrlForZhSlug(zhSlug);
      frUrl = getFrUrlForZhSlug(zhSlug);
      ptUrl = getPtUrlForZhSlug(zhSlug);
      itUrl = getItUrlForZhSlug(zhSlug);
      nlUrl = getNlUrlForZhSlug(zhSlug);
      plUrl = getPlUrlForZhSlug(zhSlug);
      trUrl = getTrUrlForZhSlug(zhSlug);
      svUrl = getSvUrlForZhSlug(zhSlug);
      roUrl = getRoUrlForZhSlug(zhSlug);
      idUrl = getIdUrlForZhSlug(zhSlug);
      ruUrl = getRuUrlForZhSlug(zhSlug);
      ukUrl = getUkUrlForZhSlug(zhSlug);
      viUrl = getViUrlForZhSlug(zhSlug);
      jaUrl = getJaUrlForZhSlug(zhSlug);
      koUrl = getKoUrlForZhSlug(zhSlug);
      arUrl = getArUrlForZhSlug(zhSlug);
    } else if (cleanPath === "/zh/gongju") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/zh/guanyu-women") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/zh/yinsi-zhengce") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/zh/fuwu-tiaokuan") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
      roUrl = "/ro/termeni-si-conditii";
      idUrl = "/id/syarat-ketentuan";
      ruUrl = "/ru/usloviya-ispolzovaniya";
      ukUrl = "/uk/umovy-vykorystannya";
      viUrl = "/vi/dieu-khoan-su-dung";
      jaUrl = "/ja/riyou-kiyaku";
      koUrl = "/ko/iyong-yakgwan";
      zhUrl = "/zh/fuwu-tiaokuan";
      arUrl = "/ar/shurut-al-khidmah";
    } else {
      enUrl = cleanPath.replace(/^\/zh/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);
      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);
      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);
      idUrl = "/id" + (enUrl === "/" ? "" : enUrl);
      ruUrl = "/ru" + (enUrl === "/" ? "" : enUrl);
      ukUrl = "/uk" + (enUrl === "/" ? "" : enUrl);
      viUrl = "/vi" + (enUrl === "/" ? "" : enUrl);
      jaUrl = "/ja" + (enUrl === "/" ? "" : enUrl);
      koUrl = "/ko" + (enUrl === "/" ? "" : enUrl);
      arUrl = "/ar" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isKo) {
    koUrl = cleanPath;

    if (cleanPath === "/ko") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/ko/dogu/")) {
      const koSlug = cleanPath.replace("/ko/dogu/", "");
      enUrl = getEnUrlForKoSlug(koSlug);
      esUrl = getEsUrlForKoSlug(koSlug);
      deUrl = getDeUrlForKoSlug(koSlug);
      frUrl = getFrUrlForKoSlug(koSlug);
      ptUrl = getPtUrlForKoSlug(koSlug);
      itUrl = getItUrlForKoSlug(koSlug);
      nlUrl = getNlUrlForKoSlug(koSlug);
      plUrl = getPlUrlForKoSlug(koSlug);
      trUrl = getTrUrlForKoSlug(koSlug);
      svUrl = getSvUrlForKoSlug(koSlug);
      roUrl = getRoUrlForKoSlug(koSlug);
      idUrl = getIdUrlForKoSlug(koSlug);
      ruUrl = getRuUrlForKoSlug(koSlug);
      ukUrl = getUkUrlForKoSlug(koSlug);
      viUrl = getViUrlForKoSlug(koSlug);
      jaUrl = getJaUrlForKoSlug(koSlug);
      zhUrl = getZhUrlForKoSlug(koSlug);
      arUrl = getArUrlForKoSlug(koSlug);
    } else if (cleanPath === "/ko/dogu") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/ko/hoesa-sogae") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/ko/gaein-jeongbo-cheori-bangchim") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/ko/iyong-yakgwan") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
      roUrl = "/ro/termeni-si-conditii";
      idUrl = "/id/syarat-ketentuan";
      ruUrl = "/ru/usloviya-ispolzovaniya";
      ukUrl = "/uk/umovy-vykorystannya";
      viUrl = "/vi/dieu-khoan-su-dung";
      jaUrl = "/ja/riyou-kiyaku";
      koUrl = "/ko/iyong-yakgwan";
      zhUrl = "/zh/fuwu-tiaokuan";
      arUrl = "/ar/shurut-al-khidmah";
    } else {
      enUrl = cleanPath.replace(/^\/ko/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);
      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);
      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);
      idUrl = "/id" + (enUrl === "/" ? "" : enUrl);
      ruUrl = "/ru" + (enUrl === "/" ? "" : enUrl);
      ukUrl = "/uk" + (enUrl === "/" ? "" : enUrl);
      viUrl = "/vi" + (enUrl === "/" ? "" : enUrl);
      jaUrl = "/ja" + (enUrl === "/" ? "" : enUrl);
      zhUrl = "/zh" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isJa) {
    jaUrl = cleanPath;

    if (cleanPath === "/ja") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/ja/tsuru/")) {
      const jaSlug = cleanPath.replace("/ja/tsuru/", "");
      enUrl = getEnUrlForJaSlug(jaSlug);
      esUrl = getEsUrlForJaSlug(jaSlug);
      deUrl = getDeUrlForJaSlug(jaSlug);
      frUrl = getFrUrlForJaSlug(jaSlug);
      ptUrl = getPtUrlForJaSlug(jaSlug);
      itUrl = getItUrlForJaSlug(jaSlug);
      nlUrl = getNlUrlForJaSlug(jaSlug);
      plUrl = getPlUrlForJaSlug(jaSlug);
      trUrl = getTrUrlForJaSlug(jaSlug);
      svUrl = getSvUrlForJaSlug(jaSlug);
      roUrl = getRoUrlForJaSlug(jaSlug);
      idUrl = getIdUrlForJaSlug(jaSlug);
      ruUrl = getRuUrlForJaSlug(jaSlug);
      ukUrl = getUkUrlForJaSlug(jaSlug);
      viUrl = getViUrlForJaSlug(jaSlug);
      koUrl = getKoUrlForJaSlug(jaSlug);
      zhUrl = getZhUrlForJaSlug(jaSlug);
      arUrl = getArUrlForJaSlug(jaSlug);
    } else if (cleanPath === "/ja/tsuru") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/ja/watashitachi-ni-tsuite") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/ja/puraibasi-porisi") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/ja/riyou-kiyaku") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
      roUrl = "/ro/termeni-si-conditii";
      idUrl = "/id/syarat-ketentuan";
      ruUrl = "/ru/usloviya-ispolzovaniya";
      ukUrl = "/uk/umovy-vykorystannya";
      viUrl = "/vi/dieu-khoan-su-dung";
      jaUrl = "/ja/riyou-kiyaku";
      koUrl = "/ko/iyong-yakgwan";
      zhUrl = "/zh/fuwu-tiaokuan";
      arUrl = "/ar/shurut-al-khidmah";
    } else {
      enUrl = cleanPath.replace(/^\/ja/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);
      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);
      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);
      idUrl = "/id" + (enUrl === "/" ? "" : enUrl);
      ruUrl = "/ru" + (enUrl === "/" ? "" : enUrl);
      ukUrl = "/uk" + (enUrl === "/" ? "" : enUrl);
      viUrl = "/vi" + (enUrl === "/" ? "" : enUrl);
      koUrl = "/ko" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isVi) {
    viUrl = cleanPath;

    if (cleanPath === "/vi") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/vi/cong-cu/")) {
      const viSlug = cleanPath.replace("/vi/cong-cu/", "");
      enUrl = getEnUrlForViSlug(viSlug);
      esUrl = getEsUrlForViSlug(viSlug);
      deUrl = getDeUrlForViSlug(viSlug);
      frUrl = getFrUrlForViSlug(viSlug);
      ptUrl = getPtUrlForViSlug(viSlug);
      itUrl = getItUrlForViSlug(viSlug);
      nlUrl = getNlUrlForViSlug(viSlug);
      plUrl = getPlUrlForViSlug(viSlug);
      trUrl = getTrUrlForViSlug(viSlug);
      svUrl = getSvUrlForViSlug(viSlug);
      roUrl = getRoUrlForViSlug(viSlug);
      idUrl = getIdUrlForViSlug(viSlug);
      ruUrl = getRuUrlForViSlug(viSlug);
      ukUrl = getUkUrlForViSlug(viSlug);
      jaUrl = getJaUrlForViSlug(viSlug);
      koUrl = getKoUrlForViSlug(viSlug);
      zhUrl = getZhUrlForViSlug(viSlug);
      arUrl = getArUrlForViSlug(viSlug);
    } else if (cleanPath === "/vi/cong-cu") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/vi/ve-chung-toi") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/vi/chinh-sach-bao-mat") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/vi/dieu-khoan-su-dung") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
      roUrl = "/ro/termeni-si-conditii";
      idUrl = "/id/syarat-ketentuan";
      ruUrl = "/ru/usloviya-ispolzovaniya";
      ukUrl = "/uk/umovy-vykorystannya";
      viUrl = "/vi/dieu-khoan-su-dung";
      jaUrl = "/ja/riyou-kiyaku";
      koUrl = "/ko/iyong-yakgwan";
      zhUrl = "/zh/fuwu-tiaokuan";
      arUrl = "/ar/shurut-al-khidmah";
    } else {
      enUrl = cleanPath.replace(/^\/vi/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);
      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);
      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);
      idUrl = "/id" + (enUrl === "/" ? "" : enUrl);
      ruUrl = "/ru" + (enUrl === "/" ? "" : enUrl);
      ukUrl = "/uk" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isUk) {
    ukUrl = cleanPath;

    if (cleanPath === "/uk") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/uk/instrumenty/")) {
      const ukSlug = cleanPath.replace("/uk/instrumenty/", "");
      enUrl = getEnUrlForUkSlug(ukSlug);
      esUrl = getEsUrlForUkSlug(ukSlug);
      deUrl = getDeUrlForUkSlug(ukSlug);
      frUrl = getFrUrlForUkSlug(ukSlug);
      ptUrl = getPtUrlForUkSlug(ukSlug);
      itUrl = getItUrlForUkSlug(ukSlug);
      nlUrl = getNlUrlForUkSlug(ukSlug);
      plUrl = getPlUrlForUkSlug(ukSlug);
      trUrl = getTrUrlForUkSlug(ukSlug);
      svUrl = getSvUrlForUkSlug(ukSlug);
      roUrl = getRoUrlForUkSlug(ukSlug);
      idUrl = getIdUrlForUkSlug(ukSlug);
      ruUrl = getRuUrlForUkSlug(ukSlug);
      viUrl = getViUrlForUkSlug(ukSlug);
      jaUrl = getJaUrlForUkSlug(ukSlug);
      koUrl = getKoUrlForUkSlug(ukSlug);
      zhUrl = getZhUrlForUkSlug(ukSlug);
      arUrl = getArUrlForUkSlug(ukSlug);
    } else if (cleanPath === "/uk/instrumenty") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/uk/pro-nas") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/uk/polityka-konfidentsiinosti") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/uk/umovy-vykorystannya") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
      roUrl = "/ro/termeni-si-conditii";
      idUrl = "/id/syarat-ketentuan";
      ruUrl = "/ru/usloviya-ispolzovaniya";
      ukUrl = "/uk/umovy-vykorystannya";
      viUrl = "/vi/dieu-khoan-su-dung";
      jaUrl = "/ja/riyou-kiyaku";
      koUrl = "/ko/iyong-yakgwan";
      zhUrl = "/zh/fuwu-tiaokuan";
      arUrl = "/ar/shurut-al-khidmah";
    } else {
      enUrl = cleanPath.replace(/^\/uk/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);
      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);
      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);
      idUrl = "/id" + (enUrl === "/" ? "" : enUrl);
      ruUrl = "/ru" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isRu) {
    ruUrl = cleanPath;

    if (cleanPath === "/ru") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/ru/instrumenty/")) {
      const ruSlug = cleanPath.replace("/ru/instrumenty/", "");
      enUrl = getEnUrlForRuSlug(ruSlug);
      esUrl = getEsUrlForRuSlug(ruSlug);
      deUrl = getDeUrlForRuSlug(ruSlug);
      frUrl = getFrUrlForRuSlug(ruSlug);
      ptUrl = getPtUrlForRuSlug(ruSlug);
      itUrl = getItUrlForRuSlug(ruSlug);
      nlUrl = getNlUrlForRuSlug(ruSlug);
      plUrl = getPlUrlForRuSlug(ruSlug);
      trUrl = getTrUrlForRuSlug(ruSlug);
      svUrl = getSvUrlForRuSlug(ruSlug);
      roUrl = getRoUrlForRuSlug(ruSlug);
      idUrl = getIdUrlForRuSlug(ruSlug);
      ukUrl = getUkUrlForRuSlug(ruSlug);
      viUrl = getViUrlForRuSlug(ruSlug);
      jaUrl = getJaUrlForRuSlug(ruSlug);
      koUrl = getKoUrlForRuSlug(ruSlug);
      zhUrl = getZhUrlForRuSlug(ruSlug);
      arUrl = getArUrlForRuSlug(ruSlug);
    } else if (cleanPath === "/ru/instrumenty") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/ru/o-nas") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/ru/politika-konfidencialnosti") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/ru/usloviya-ispolzovaniya") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
      roUrl = "/ro/termeni-si-conditii";
      idUrl = "/id/syarat-ketentuan";
      ruUrl = "/ru/usloviya-ispolzovaniya";
      ukUrl = "/uk/umovy-vykorystannya";
      viUrl = "/vi/dieu-khoan-su-dung";
      jaUrl = "/ja/riyou-kiyaku";
      koUrl = "/ko/iyong-yakgwan";
      zhUrl = "/zh/fuwu-tiaokuan";
      arUrl = "/ar/shurut-al-khidmah";
    } else {
      enUrl = cleanPath.replace(/^\/ru/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);
      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);
      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);
      idUrl = "/id" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isId) {
    idUrl = cleanPath;

    if (cleanPath === "/id") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/id/alat/")) {
      const idSlug = cleanPath.replace("/id/alat/", "");
      enUrl = getEnUrlForIdSlug(idSlug);
      esUrl = getEsUrlForIdSlug(idSlug);
      deUrl = getDeUrlForIdSlug(idSlug);
      frUrl = getFrUrlForIdSlug(idSlug);
      ptUrl = getPtUrlForIdSlug(idSlug);
      itUrl = getItUrlForIdSlug(idSlug);
      nlUrl = getNlUrlForIdSlug(idSlug);
      plUrl = getPlUrlForIdSlug(idSlug);
      trUrl = getTrUrlForIdSlug(idSlug);
      svUrl = getSvUrlForIdSlug(idSlug);
      roUrl = getRoUrlForIdSlug(idSlug);
      ruUrl = getRuUrlForIdSlug(idSlug);
      ukUrl = getUkUrlForIdSlug(idSlug);
      viUrl = getViUrlForIdSlug(idSlug);
      jaUrl = getJaUrlForIdSlug(idSlug);
      koUrl = getKoUrlForIdSlug(idSlug);
      zhUrl = getZhUrlForIdSlug(idSlug);
      arUrl = getArUrlForIdSlug(idSlug);
    } else if (cleanPath === "/id/alat") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/id/tentang-kami") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/id/kebijakan-privasi") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/id/syarat-ketentuan") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
      roUrl = "/ro/termeni-si-conditii";
      idUrl = "/id/syarat-ketentuan";
      ruUrl = "/ru/usloviya-ispolzovaniya";
      ukUrl = "/uk/umovy-vykorystannya";
      viUrl = "/vi/dieu-khoan-su-dung";
      jaUrl = "/ja/riyou-kiyaku";
      koUrl = "/ko/iyong-yakgwan";
      zhUrl = "/zh/fuwu-tiaokuan";
      arUrl = "/ar/shurut-al-khidmah";
    } else {
      enUrl = cleanPath.replace(/^\/id/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);
      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);
      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isRo) {
    roUrl = cleanPath;

    if (cleanPath === "/ro") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/ro/instrumente/")) {
      const roSlug = cleanPath.replace("/ro/instrumente/", "");
      enUrl = getEnUrlForRoSlug(roSlug);
      esUrl = getEsUrlForRoSlug(roSlug);
      deUrl = getDeUrlForRoSlug(roSlug);
      frUrl = getFrUrlForRoSlug(roSlug);
      ptUrl = getPtUrlForRoSlug(roSlug);
      itUrl = getItUrlForRoSlug(roSlug);
      nlUrl = getNlUrlForRoSlug(roSlug);
      plUrl = getPlUrlForRoSlug(roSlug);
      trUrl = getTrUrlForRoSlug(roSlug);
      svUrl = getSvUrlForRoSlug(roSlug);
      idUrl = getIdUrlForRoSlug(roSlug);
      ruUrl = getRuUrlForRoSlug(roSlug);
      ukUrl = getUkUrlForRoSlug(roSlug);
      viUrl = getViUrlForRoSlug(roSlug);
      jaUrl = getJaUrlForRoSlug(roSlug);
      koUrl = getKoUrlForRoSlug(roSlug);
      zhUrl = getZhUrlForRoSlug(roSlug);
      arUrl = getArUrlForRoSlug(roSlug);
    } else if (cleanPath === "/ro/instrumente") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/ro/despre-noi") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/ro/politica-de-confidentialitate") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/ro/termeni-si-conditii") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
      roUrl = "/ro/termeni-si-conditii";
      idUrl = "/id/syarat-ketentuan";
      ruUrl = "/ru/usloviya-ispolzovaniya";
      ukUrl = "/uk/umovy-vykorystannya";
      viUrl = "/vi/dieu-khoan-su-dung";
      jaUrl = "/ja/riyou-kiyaku";
      koUrl = "/ko/iyong-yakgwan";
      zhUrl = "/zh/fuwu-tiaokuan";
      arUrl = "/ar/shurut-al-khidmah";
    } else {
      enUrl = cleanPath.replace(/^\/ro/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);
      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isSv) {
    svUrl = cleanPath;

    if (cleanPath === "/sv") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/sv/verktyg/")) {
      const svSlug = cleanPath.replace("/sv/verktyg/", "");
      enUrl = getEnUrlForSvSlug(svSlug);
      esUrl = getEsUrlForSvSlug(svSlug);
      deUrl = getDeUrlForSvSlug(svSlug);
      frUrl = getFrUrlForSvSlug(svSlug);
      ptUrl = getPtUrlForSvSlug(svSlug);
      itUrl = getItUrlForSvSlug(svSlug);
      nlUrl = getNlUrlForSvSlug(svSlug);
      plUrl = getPlUrlForSvSlug(svSlug);
      trUrl = getTrUrlForSvSlug(svSlug);
      roUrl = getRoUrlForSvSlug(svSlug);
      idUrl = getIdUrlForSvSlug(svSlug);
      ruUrl = getRuUrlForSvSlug(svSlug);
      ukUrl = getUkUrlForSvSlug(svSlug);
      viUrl = getViUrlForSvSlug(svSlug);
      jaUrl = getJaUrlForSvSlug(svSlug);
      koUrl = getKoUrlForSvSlug(svSlug);
      zhUrl = getZhUrlForSvSlug(svSlug);
      arUrl = getArUrlForSvSlug(svSlug);
    } else if (cleanPath === "/sv/verktyg") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/sv/om-oss") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/sv/integritetspolicy") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/sv/anvandarvillkor") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
      idUrl = "/id/syarat-ketentuan";
      ruUrl = "/ru/usloviya-ispolzovaniya";
      ukUrl = "/uk/umovy-vykorystannya";
      viUrl = "/vi/dieu-khoan-su-dung";
      jaUrl = "/ja/riyou-kiyaku";
      koUrl = "/ko/iyong-yakgwan";
      zhUrl = "/zh/fuwu-tiaokuan";
      arUrl = "/ar/shurut-al-khidmah";
    } else {
      enUrl = cleanPath.replace(/^\/sv/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isTr) {
    trUrl = cleanPath;

    if (cleanPath === "/tr") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/tr/araclar/")) {
      const trSlug = cleanPath.replace("/tr/araclar/", "");
      enUrl = getEnUrlForTrSlug(trSlug);
      esUrl = getEsUrlForTrSlug(trSlug);
      deUrl = getDeUrlForTrSlug(trSlug);
      frUrl = getFrUrlForTrSlug(trSlug);
      ptUrl = getPtUrlForTrSlug(trSlug);
      itUrl = getItUrlForTrSlug(trSlug);
      nlUrl = getNlUrlForTrSlug(trSlug);
      plUrl = getPlUrlForTrSlug(trSlug);
      svUrl = getSvUrlForTrSlug(trSlug);
      roUrl = getRoUrlForTrSlug(trSlug);
      idUrl = getIdUrlForTrSlug(trSlug);
      ruUrl = getRuUrlForTrSlug(trSlug);
      ukUrl = getUkUrlForTrSlug(trSlug);
      viUrl = getViUrlForTrSlug(trSlug);
      jaUrl = getJaUrlForTrSlug(trSlug);
      koUrl = getKoUrlForTrSlug(trSlug);
      zhUrl = getZhUrlForTrSlug(trSlug);
      arUrl = getArUrlForTrSlug(trSlug);
    } else if (cleanPath === "/tr/araclar") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/tr/hakkimizda") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/tr/gizlilik") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/tr/kosullar") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
    } else {
      enUrl = cleanPath.replace(/^\/tr/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isPl) {
    plUrl = cleanPath;

    if (cleanPath === "/pl") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/pl/narzedzia/")) {
      const plSlug = cleanPath.replace("/pl/narzedzia/", "");
      enUrl = getEnUrlForPlSlug(plSlug);
      esUrl = getEsUrlForPlSlug(plSlug);
      deUrl = getDeUrlForPlSlug(plSlug);
      frUrl = getFrUrlForPlSlug(plSlug);
      ptUrl = getPtUrlForPlSlug(plSlug);
      itUrl = getItUrlForPlSlug(plSlug);
      nlUrl = getNlUrlForPlSlug(plSlug);
      trUrl = getTrUrlForPlSlug(plSlug);
      svUrl = getSvUrlForPlSlug(plSlug);
      roUrl = getRoUrlForPlSlug(plSlug);
      idUrl = getIdUrlForPlSlug(plSlug);
      ruUrl = getRuUrlForPlSlug(plSlug);
      ukUrl = getUkUrlForPlSlug(plSlug);
      viUrl = getViUrlForPlSlug(plSlug);
      jaUrl = getJaUrlForPlSlug(plSlug);
      koUrl = getKoUrlForPlSlug(plSlug);
      zhUrl = getZhUrlForPlSlug(plSlug);
      arUrl = getArUrlForPlSlug(plSlug);
    } else if (cleanPath === "/pl/narzedzia") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/pl/o-nas") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/pl/prywatnosc") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/pl/regulamin") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
    } else {
      enUrl = cleanPath.replace(/^\/pl/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isNl) {
    nlUrl = cleanPath;

    if (cleanPath === "/nl") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/nl/tools/")) {
      const nlSlug = cleanPath.replace("/nl/tools/", "");
      enUrl = getEnUrlForNlSlug(nlSlug);
      esUrl = getEsUrlForNlSlug(nlSlug);
      deUrl = getDeUrlForNlSlug(nlSlug);
      frUrl = getFrUrlForNlSlug(nlSlug);
      ptUrl = getPtUrlForNlSlug(nlSlug);
      itUrl = getItUrlForNlSlug(nlSlug);
      plUrl = getPlUrlForNlSlug(nlSlug);
      trUrl = getTrUrlForNlSlug(nlSlug);
      svUrl = getSvUrlForNlSlug(nlSlug);
      roUrl = getRoUrlForNlSlug(nlSlug);
      idUrl = getIdUrlForNlSlug(nlSlug);
      ruUrl = getRuUrlForNlSlug(nlSlug);
      ukUrl = getUkUrlForNlSlug(nlSlug);
      viUrl = getViUrlForNlSlug(nlSlug);
      jaUrl = getJaUrlForNlSlug(nlSlug);
      koUrl = getKoUrlForNlSlug(nlSlug);
      zhUrl = getZhUrlForNlSlug(nlSlug);
      arUrl = getArUrlForNlSlug(nlSlug);
    } else if (cleanPath === "/nl/tools") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/nl/over-ons") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/nl/privacy") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/nl/voorwaarden") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
    } else {
      enUrl = cleanPath.replace(/^\/nl/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isIt) {
    itUrl = cleanPath;

    if (cleanPath === "/it") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/it/strumenti/")) {
      const itSlug = cleanPath.replace("/it/strumenti/", "");
      enUrl = getEnUrlForItSlug(itSlug);
      esUrl = getEsUrlForItSlug(itSlug);
      deUrl = getDeUrlForItSlug(itSlug);
      frUrl = getFrUrlForItSlug(itSlug);
      ptUrl = getPtUrlForItSlug(itSlug);
      nlUrl = getNlUrlForItSlug(itSlug);
      plUrl = getPlUrlForItSlug(itSlug);
      trUrl = getTrUrlForItSlug(itSlug);
      svUrl = getSvUrlForItSlug(itSlug);
      roUrl = getRoUrlForItSlug(itSlug);
      idUrl = getIdUrlForItSlug(itSlug);
      ruUrl = getRuUrlForItSlug(itSlug);
      ukUrl = getUkUrlForItSlug(itSlug);
      viUrl = getViUrlForItSlug(itSlug);
      jaUrl = getJaUrlForItSlug(itSlug);
      koUrl = getKoUrlForItSlug(itSlug);
      zhUrl = getZhUrlForItSlug(itSlug);
      arUrl = getArUrlForItSlug(itSlug);
    } else if (cleanPath === "/it/strumenti") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/it/chi-siamo") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/it/privacy") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/it/termini") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
    } else {
      enUrl = cleanPath.replace(/^\/it/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isPt) {
    ptUrl = cleanPath;

    if (cleanPath === "/pt") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/pt/ferramentas/")) {
      const ptSlug = cleanPath.replace("/pt/ferramentas/", "");
      enUrl = getEnUrlForPtSlug(ptSlug);
      esUrl = getEsUrlForPtSlug(ptSlug);
      deUrl = getDeUrlForPtSlug(ptSlug);
      frUrl = getFrUrlForPtSlug(ptSlug);
      itUrl = getItUrlForPtSlug(ptSlug);
      nlUrl = getNlUrlForPtSlug(ptSlug);
      plUrl = getPlUrlForPtSlug(ptSlug);
      trUrl = getTrUrlForPtSlug(ptSlug);
      svUrl = getSvUrlForPtSlug(ptSlug);
      roUrl = getRoUrlForPtSlug(ptSlug);
      idUrl = getIdUrlForPtSlug(ptSlug);
      ruUrl = getRuUrlForPtSlug(ptSlug);
      ukUrl = getUkUrlForPtSlug(ptSlug);
      viUrl = getViUrlForPtSlug(ptSlug);
      jaUrl = getJaUrlForPtSlug(ptSlug);
      koUrl = getKoUrlForPtSlug(ptSlug);
      zhUrl = getZhUrlForPtSlug(ptSlug);
      arUrl = getArUrlForPtSlug(ptSlug);
    } else if (cleanPath === "/pt/ferramentas") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/pt/sobre-nos") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/pt/privacidade") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/pt/termos") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
    } else {
      enUrl = cleanPath.replace(/^\/pt/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
    }
  } else if (isFr) {
    frUrl = cleanPath;

    if (cleanPath === "/fr") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/fr/outils/")) {
      const frSlug = cleanPath.replace("/fr/outils/", "");
      enUrl = getEnUrlForFrSlug(frSlug);
      esUrl = getEsUrlForFrSlug(frSlug);
      deUrl = getDeUrlForFrSlug(frSlug);
      ptUrl = getPtUrlForFrSlug(frSlug);
      itUrl = getItUrlForFrSlug(frSlug);
      nlUrl = getNlUrlForFrSlug(frSlug);
      plUrl = getPlUrlForFrSlug(frSlug);
      trUrl = getTrUrlForFrSlug(frSlug);
      svUrl = getSvUrlForFrSlug(frSlug);
      roUrl = getRoUrlForFrSlug(frSlug);
      idUrl = getIdUrlForFrSlug(frSlug);
      ruUrl = getRuUrlForFrSlug(frSlug);
      ukUrl = getUkUrlForFrSlug(frSlug);
      viUrl = getViUrlForFrSlug(frSlug);
      jaUrl = getJaUrlForFrSlug(frSlug);
      koUrl = getKoUrlForFrSlug(frSlug);
      zhUrl = getZhUrlForFrSlug(frSlug);
      arUrl = getArUrlForFrSlug(frSlug);
    } else if (cleanPath === "/fr/outils") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/fr/a-propos") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/fr/confidentialite") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/fr/conditions") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
    } else {
      enUrl = cleanPath.replace(/^\/fr/, "") || "/";
      esUrl = `/es${enUrl === "/" ? "" : enUrl}`;
      deUrl = `/de${enUrl === "/" ? "" : enUrl}`;
      ptUrl = `/pt${enUrl === "/" ? "" : enUrl}`;
      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;
      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;
      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;
      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;
      svUrl = `/sv${enUrl === "/" ? "" : enUrl}`;
    }
  } else if (isDe) {
    deUrl = cleanPath;

    if (cleanPath === "/de") {
      enUrl = "/";
      esUrl = "/es";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/de/werkzeuge/")) {
      const deSlug = cleanPath.replace("/de/werkzeuge/", "");
      enUrl = getEnUrlForDeSlug(deSlug);
      esUrl = getEsUrlForDeSlug(deSlug);
      frUrl = getFrUrlForDeSlug(deSlug);
      ptUrl = getPtUrlForDeSlug(deSlug);
      itUrl = getItUrlForDeSlug(deSlug);
      nlUrl = getNlUrlForDeSlug(deSlug);
      plUrl = getPlUrlForDeSlug(deSlug);
      trUrl = getTrUrlForDeSlug(deSlug);
      svUrl = getSvUrlForDeSlug(deSlug);
      roUrl = getRoUrlForDeSlug(deSlug);
      idUrl = getIdUrlForDeSlug(deSlug);
      ruUrl = getRuUrlForDeSlug(deSlug);
      ukUrl = getUkUrlForDeSlug(deSlug);
      viUrl = getViUrlForDeSlug(deSlug);
      jaUrl = getJaUrlForDeSlug(deSlug);
      koUrl = getKoUrlForDeSlug(deSlug);
      zhUrl = getZhUrlForDeSlug(deSlug);
      arUrl = getArUrlForDeSlug(deSlug);
    } else if (cleanPath === "/de/werkzeuge") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/de/ueber-uns") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/de/datenschutz") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/de/nutzungsbedingungen") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
    } else {
      enUrl = cleanPath.replace(/^\/de/, "") || "/";
      esUrl = `/es${enUrl === "/" ? "" : enUrl}`;
      frUrl = `/fr${enUrl === "/" ? "" : enUrl}`;
      ptUrl = `/pt${enUrl === "/" ? "" : enUrl}`;
      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;
      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;
      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;
      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;
      svUrl = `/sv${enUrl === "/" ? "" : enUrl}`;
    }
  } else if (isEs) {
    esUrl = cleanPath;

    if (cleanPath === "/es") {
      enUrl = "/";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
      koUrl = "/ko";
      zhUrl = "/zh";
      arUrl = "/ar";
    } else if (cleanPath.startsWith("/es/herramientas/")) {
      const esSlug = cleanPath.replace("/es/herramientas/", "");
      enUrl = getEnUrlForEsSlug(esSlug);
      deUrl = getDeUrlForEsSlug(esSlug);
      frUrl = getFrUrlForEsSlug(esSlug);
      ptUrl = getPtUrlForEsSlug(esSlug);
      itUrl = getItUrlForEsSlug(esSlug);
      nlUrl = getNlUrlForEsSlug(esSlug);
      plUrl = getPlUrlForEsSlug(esSlug);
      trUrl = getTrUrlForEsSlug(esSlug);
      svUrl = getSvUrlForEsSlug(esSlug);
      roUrl = getRoUrlForEsSlug(esSlug);
      idUrl = getIdUrlForEsSlug(esSlug);
      ruUrl = getRuUrlForEsSlug(esSlug);
      ukUrl = getUkUrlForEsSlug(esSlug);
      viUrl = getViUrlForEsSlug(esSlug);
      jaUrl = getJaUrlForEsSlug(esSlug);
      koUrl = getKoUrlForEsSlug(esSlug);
      zhUrl = getZhUrlForEsSlug(esSlug);
      arUrl = getArUrlForEsSlug(esSlug);
    } else if (cleanPath === "/es/herramientas") {
      enUrl = "/tools";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/es/sobre-nosotros") {
      enUrl = "/about";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/es/privacidad") {
      enUrl = "/privacy";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/es/terminos") {
      enUrl = "/terms";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      nlUrl = "/nl/voorwaarden";
      trUrl = "/tr/kosullar";
    } else {
      enUrl = cleanPath.replace(/^\/es/, "") || "/";
      deUrl = `/de${enUrl === "/" ? "" : enUrl}`;
      frUrl = `/fr${enUrl === "/" ? "" : enUrl}`;
      ptUrl = `/pt${enUrl === "/" ? "" : enUrl}`;
      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;
      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;
      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;
      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;
      svUrl = `/sv${enUrl === "/" ? "" : enUrl}`;
    }
  } else {
    enUrl = cleanPath;

    if (cleanPath === "/") {
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
    } else if (cleanPath.startsWith("/tools/")) {
      const enSlug = cleanPath.replace("/tools/", "");
      esUrl = getEsUrlForEnSlug(enSlug);
      deUrl = getDeUrlForEnSlug(enSlug);
      frUrl = getFrUrlForEnSlug(enSlug);
      ptUrl = getPtUrlForEnSlug(enSlug);
      itUrl = getItUrlForEnSlug(enSlug);
      nlUrl = getNlUrlForEnSlug(enSlug);
      plUrl = getPlUrlForEnSlug(enSlug);
      trUrl = getTrUrlForEnSlug(enSlug);
      svUrl = getSvUrlForEnSlug(enSlug);
      roUrl = getRoUrlForEnSlug(enSlug);
      idUrl = getIdUrlForEnSlug(enSlug);
      ruUrl = getRuUrlForEnSlug(enSlug);
      ukUrl = getUkUrlForEnSlug(enSlug);
      viUrl = getViUrlForEnSlug(enSlug);
      jaUrl = getJaUrlForEnSlug(enSlug);
      koUrl = getKoUrlForEnSlug(enSlug);
      zhUrl = getZhUrlForEnSlug(enSlug);
      arUrl = getArUrlForEnSlug(enSlug);
    } else if (cleanPath === "/tools") {
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
      arUrl = "/ar/adawat";
    } else if (cleanPath === "/about") {
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
      arUrl = "/ar/man-nahnu";
    } else if (cleanPath === "/privacy") {
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
      arUrl = "/ar/siyasat-al-khususiyah";
    } else if (cleanPath === "/terms") {
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      itUrl = "/it/termini";
      plUrl = "/pl/regulamin";
      svUrl = "/sv/anvandarvillkor";
    } else {
      esUrl = `/es${cleanPath}`;
      deUrl = `/de${cleanPath}`;
      frUrl = `/fr${cleanPath}`;
      ptUrl = `/pt${cleanPath}`;
      itUrl = `/it${cleanPath}`;
      nlUrl = `/nl${cleanPath}`;
      plUrl = `/pl${cleanPath}`;
      trUrl = `/tr${cleanPath}`;
      svUrl = `/sv${cleanPath}`;
    }
  }

  const homeHref = isAr ? "/ar" : isZh ? "/zh" : isKo ? "/ko" : isJa ? "/ja" : isVi ? "/vi" : isUk ? "/uk" : isRu ? "/ru" : isId ? "/id" : isRo ? "/ro" : isSv ? "/sv" : isTr ? "/tr" : isPl ? "/pl" : isNl ? "/nl" : isIt ? "/it" : isPt ? "/pt" : isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";
  const toolsHref = isAr ? "/ar/adawat" : isZh ? "/zh/gongju" : isKo ? "/ko/dogu" : isJa ? "/ja/tsuru" : isVi ? "/vi/cong-cu" : isUk ? "/uk/instrumenty" : isRu ? "/ru/instrumenty" : isId ? "/id/alat" : isRo ? "/ro/instrumente" : isSv ? "/sv/verktyg" : isTr ? "/tr/araclar" : isPl ? "/pl/narzedzia" : isNl ? "/nl/tools" : isIt ? "/it/strumenti" : isPt ? "/pt/ferramentas" : isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";
  const guidesHref = "/guides";
  const aboutHref = isEs ? "/es/sobre-nosotros" : isDe ? "/de/ueber-uns" : isFr ? "/fr/a-propos" : isPt ? "/pt/sobre-nos" : isIt ? "/it/chi-siamo" : isNl ? "/nl/over-ons" : isPl ? "/pl/o-nas" : isTr ? "/tr/hakkimizda" : isSv ? "/sv/om-oss" : isRo ? "/ro/despre-noi" : isId ? "/id/tentang-kami" : isRu ? "/ru/o-nas" : isUk ? "/uk/pro-nas" : isVi ? "/vi/ve-chung-toi" : isJa ? "/ja/watashitachi-ni-tsuite" : isKo ? "/ko/hoesa-sogae" : isZh ? "/zh/guanyu-women" : isAr ? "/ar/man-nahnu" : "/about";
  const contactHref = "/contact";

  const homeLabel = isAr ? "الرئيسية" : isZh ? "首页" : isKo ? "홈" : isJa ? "ホーム" : isRu ? "Главная" : isId ? "Beranda" : isRo ? "Acasă" : isSv ? "Hem" : isTr ? "Ana Sayfa" : isPl ? "Strona główna" : isNl ? "Home" : isIt ? "Home" : isPt ? "Início" : isFr ? "Accueil" : isDe ? "Startseite" : isEs ? "Inicio" : "Home";
  const toolsLabel = isAr ? "دليل الأدوات" : isZh ? "工具库" : isKo ? "도구 목록" : isJa ? "ツール" : isVi ? "Công cụ" : isUk ? "Інструменти" : isRu ? "Инструменты" : isId ? "Alat" : isRo ? "Instrumente" : isSv ? "Verktyg" : isTr ? "Araçlar" : isPl ? "Narzędzia" : isNl ? "Tools" : isIt ? "Strumenti" : isPt ? "Ferramentas" : isFr ? "Outils" : isDe ? "Werkzeuge" : isEs ? "Herramientas" : "Tools";
  const guidesLabel = isAr ? "أدلة" : isZh ? "指南" : isKo ? "가이드" : isJa ? "ガイド" : isVi ? "Hướng dẫn" : isUk ? "Посібники" : isRu ? "Руководства" : isId ? "Panduan" : isRo ? "Ghiduri" : isSv ? "Guider" : isTr ? "Rehberler" : isPl ? "Przewodniki" : isNl ? "Gidsen" : isIt ? "Guide" : isPt ? "Guias" : isFr ? "Guides" : isDe ? "Leitfäden" : isEs ? "Guías" : "Guides";
  const aboutLabel = isAr ? "من نحن" : isZh ? "关于我们" : isKo ? "소개" : isJa ? "会社概要" : isVi ? "Về chúng tôi" : isUk ? "Про нас" : isRu ? "О нас" : isId ? "Tentang Kami" : isRo ? "Despre noi" : isSv ? "Om oss" : isTr ? "Hakkımızda" : isPl ? "O nas" : isNl ? "Over ons" : isIt ? "Chi siamo" : isPt ? "Sobre nós" : isFr ? "À propos" : isDe ? "Über uns" : isEs ? "Sobre Nosotros" : "About";
  const contactLabel = isAr ? "اتصل بنا" : isZh ? "联系我们" : isKo ? "문의하기" : isJa ? "お問い合わせ" : isVi ? "Liên hệ" : isUk ? "Контакти" : isRu ? "Контакты" : isId ? "Kontak" : isRo ? "Contact" : isSv ? "Kontakt" : isTr ? "İletişim" : isPl ? "Kontakt" : isNl ? "Contact" : isIt ? "Contatti" : isPt ? "Contato" : isFr ? "Contact" : isDe ? "Kontakt" : isEs ? "Contacto" : "Contact";

  const langLabel = isAr ? "🇦🇪 AR" : isZh ? "🇨🇳 ZH" : isKo ? "🇰🇷 KO" : isJa ? "🇯🇵 JA" : isVi ? "🇻🇳 VI" : isUk ? "🇺🇦 UK" : isRu ? "🇷🇺 RU" : isId ? "🇮🇩 ID" : isRo ? "🇷🇴 RO" : isSv ? "🇸🇪 SV" : isTr ? "🇹🇷 TR" : isPl ? "🇵🇱 PL" : isNl ? "🇳🇱 NL" : isIt ? "🇮🇹 IT" : isPt ? "🇧🇷 PT" : isFr ? "🇫🇷 FR" : isDe ? "🇩🇪 DE" : isEs ? "🇪🇸 ES" : "🇺🇸 EN";
  const ALL_LANGUAGES = [
    { code: "en", label: "EN", name: "English", flag: "🇺🇸", url: enUrl, active: !isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && !isTr && !isSv && !isRo && !isId && !isRu && !isUk && !isVi && !isJa && !isKo && !isZh && !isAr },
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
    { code: "ko", label: "KO", name: "한국어", flag: "🇰🇷", url: koUrl, active: isKo },
    { code: "zh", label: "ZH", name: "中文", flag: "🇨🇳", url: zhUrl, active: isZh },
    { code: "ar", label: "AR", name: "العربية", flag: "🇦🇪", url: arUrl, active: isAr },
  ];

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
          <Link
            href={guidesHref}
            className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
          >
            {guidesLabel}
          </Link>
          <Link
            href={aboutHref}
            className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
          >
            {aboutLabel}
          </Link>
          <Link
            href={contactHref}
            className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
          >
            {contactLabel}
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
              <div className="absolute right-0 top-full mt-1.5 w-44 max-h-96 overflow-y-auto rounded-lg border border-[var(--card-border)] bg-[var(--card)] py-1 shadow-xl z-50">
                {ALL_LANGUAGES.map((l) => (
                  <a
                    key={l.code}
                    href={l.url}
                    onClick={() => setLangOpen(false)}
                    className={`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] ${
                      l.active ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                    }`}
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
            <Link
              href={guidesHref}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[var(--foreground)]"
            >
              {guidesLabel}
            </Link>
            <Link
              href={aboutHref}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[var(--foreground)]"
            >
              {aboutLabel}
            </Link>
            <Link
              href={contactHref}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[var(--foreground)]"
            >
              {contactLabel}
            </Link>

            {/* Mobile language switcher */}
            <div className="pt-2 border-t border-[var(--card-border)]">
              <div className="text-xs font-semibold text-[var(--muted)] mb-2">
                {isAr ? "اللغة / Language" : isZh ? "语言 / Language" : isJa ? "言語 / Language" : isVi ? "Ngôn ngữ / Language" : isUk ? "Мова / Language" : isRu ? "Язык / Language" : isId ? "Bahasa / Language" : isRo ? "Limbă / Language" : isSv ? "Språk / Language" : isTr ? "Dil / Language" : isPl ? "Język / Language" : isNl ? "Taal / Language" : isIt ? "Lingua / Language" : isPt ? "Idioma / Language" : isFr ? "Langue / Language" : isDe ? "Sprache / Language" : isEs ? "Idioma / Language" : "Language"}
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {ALL_LANGUAGES.map((l) => (
                  <a
                    key={l.code}
                    href={l.url}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold ${
                      l.active
                        ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                        : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                    }`}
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
