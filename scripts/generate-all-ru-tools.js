const fs = require("fs");
const path = require("path");

const { SLUG_MAP } = require("../src/lib/slug-map.ts");

console.log("Generating 35 Russian tool pages & clients...");

const ruTranslations = [
  // UI & Actions
  [/Precio de Compra/g, "Цена Покупки"],
  [/Precio de compra/g, "Цена покупки"],
  [/Precio de Venta/g, "Цена Продажи"],
  [/Precio de venta/g, "Цена продажи"],
  [/Precio de Entrada/g, "Цена Входа (Entry)"],
  [/Precio de entrada/g, "Цена входа (Entry)"],
  [/Precio de Salida/g, "Цена Выхода (Exit)"],
  [/Precio de salida/g, "Цена выхода (Exit)"],
  [/Monto de Inversión/g, "Сумма Инвестиций"],
  [/Monto de inversión/g, "Сумма инвестиций"],
  [/Cantidad Invertida/g, "Сумма Инвестиций"],
  [/Cantidad invertida/g, "Сумма инвестиций"],
  [/Comisión de Compra/g, "Комиссия на покупку"],
  [/Comisión de compra/g, "Комиссия на покупку"],
  [/Comisión de Venta/g, "Комиссия на продажу"],
  [/Comisión de venta/g, "Комиссия на продажу"],
  [/Comisión de Entrada/g, "Комиссия на вход"],
  [/Comisión de Salida/g, "Комиссия на выход"],
  [/Comisión del Pool/g, "Комиссия пула"],
  [/Comisiones de Cambio/g, "Биржевые комиссии"],
  [/Comisiones Totales/g, "Всего комиссий"],
  [/Comisiones totales/g, "Всего комиссий"],
  [/Comisiones/g, "Комиссии"],
  [/Comisión/g, "Комиссия"],
  [/Calcular Ganancia/g, "Рассчитать Прибыль"],
  [/Calcular Ganancias/g, "Рассчитать Прибыль"],
  [/Calcular/g, "Рассчитать"],
  [/Restablecer/g, "Сбросить"],
  [/Reiniciar/g, "Сбросить"],
  [/Compartir/g, "Поделиться"],
  [/Copiar enlace/g, "Копировать ссылку"],
  [/Enlace copiado/g, "Ссылка скопирована!"],
  [/¡Copiado!/g, "Скопировано!"],
  [/Copiado al portapapeles/g, "Скопировано в буфер обмена"],
  [/Exportar CSV/g, "Экспорт в CSV"],
  [/Resultados/g, "Результаты"],
  [/Resumen/g, "Итог"],
  [/Publicidad/g, "Реклама"],
  [/Actualizar/g, "Обновить"],
  [/Fijar compra/g, "Текущая покупка"],
  [/Fijar venta/g, "Текущая продажа"],
  [/Precio actual de/g, "Текущая цена"],
  [/Detalles/g, "Детали"],
  [/Configuración/g, "Настройки"],
  [/Opciones avanzadas/g, "Дополнительные параметры"],

  // Financial Metrics
  [/Beneficio Neto \/ Pérdida/g, "Чистая Прибыль / Убыток"],
  [/Beneficio Neto/g, "Чистая Прибыль"],
  [/Beneficio neto/g, "Чистая прибыль"],
  [/Pérdida Neta/g, "Чистый Убыток"],
  [/Pérdida neta/g, "Чистый убыток"],
  [/Ganancia Total/g, "Общая Прибыль"],
  [/Ganancia total/g, "Общая прибыль"],
  [/Pérdida Total/g, "Общий Убыток"],
  [/Pérdida total/g, "Общий убыток"],
  [/Ganancia \/ Pérdida/g, "Прибыль / Убыток"],
  [/Ganancia/g, "Прибыль"],
  [/Pérdida/g, "Убыток"],
  [/Punto de Equilibrio/g, "Точка Безубыточности (Break-Even)"],
  [/Precio de Equilibrio/g, "Цена Безубыточности"],
  [/Break-Even/g, "Безубыток"],
  [/Retorno \(ROI\)/g, "Доходность (ROI)"],
  [/Múltiplo de Retorno/g, "Мультипликатор Капитала"],
  [/Cantidad de BTC/g, "Количество BTC"],
  [/Valor Final/g, "Итоговая Стоимость"],
  [/Capital Invertido/g, "Инвестированный Капитал"],
  [/Inversión Total/g, "Всего Инвестиций"],
  [/Inversión total/g, "Всего инвестиций"],

  // DCA & Savings
  [/Frecuencia/g, "Периодичность"],
  [/Diario/g, "Ежедневно"],
  [/Diaria/g, "Ежедневно"],
  [/Semanal/g, "Еженедельно"],
  [/Quincenal/g, "Каждые 2 недели"],
  [/Mensual/g, "Ежемесячно"],
  [/Fecha de Inicio/g, "Дата Начала"],
  [/Fecha de Fin/g, "Дата Окончания"],
  [/Resultados DCA/g, "Результаты DCA"],
  [/Inversión Única/g, "Разовая Покупка (Lump Sum)"],
  [/Estrategia DCA/g, "Стратегия DCA"],
  [/Precio Promedio de Compra/g, "Средняя Цена Покупки"],
  [/Precio Promedio/g, "Средняя Цена"],
  [/Bitcoins Acumulados/g, "Накоплено Bitcoin"],
  [/Satoshis Acumulados/g, "Накоплено Сатоши"],
  [/Precios Históricos/g, "Исторические Цены"],

  // Trading & Leverage
  [/Apalancamiento/g, "Кредитное Плечо"],
  [/Precio de Liquidación/g, "Цена Ликвидации"],
  [/Distancia a la Liquidación/g, "Дистанция до Ликвидации"],
  [/Margen Requerido/g, "Требуемая Маржа"],
  [/Tamaño de Posición/g, "Размер Позиции"],
  [/Balance de la Cuenta/g, "Баланс Депозита"],
  [/Riesgo por Operación/g, "Риск на Сделку"],
  [/Precio de Stop Loss/g, "Цена Стоп-Лосс"],
  [/Precio de Take Profit/g, "Цена Тейк-Профит"],
  [/Ratio Riesgo\/Beneficio/g, "Соотношение Риск/Прибыль (R:R)"],
  [/Zona Segura/g, "Безопасная Зона"],
  [/Zona de Peligro/g, "Опасная Зона"],
  [/Tu Precio de Entrada/g, "Ваша Цена Входа"],
  [/Precio Actual/g, "Текущая Цена"],

  // Mining
  [/Costo de Electricidad/g, "Тариф на Электроэнергию"],
  [/Consumo Eléctrico/g, "Энергопотребление"],
  [/Costo del Hardware/g, "Стоимость Оборудования (ASIC)"],
  [/Ingreso Diario/g, "Доход в День"],
  [/Ingreso Mensual/g, "Доход в Месяц"],
  [/Ingreso Anual/g, "Доход в Год"],
  [/Costo Eléctrico por Día/g, "Затраты на Электричество в День"],
  [/Ganancia Neta por Día/g, "Чистая Прибыль в День"],
  [/Ganancia Neta por Mes/g, "Чистая Прибыль в Месяц"],
  [/Tiempo de Retorno/g, "Срок Окупаемости"],
  [/días/g, "дней"],
  [/meses/g, "месяцев"],
  [/años/g, "лет"],

  // Units
  [/Monto/g, "Сумма"],
  [/Moneda/g, "Валюта"],
  [/Convertir/g, "Конвертировать"],
  [/Unidad/g, "Единица"],
  [/Valores rápidos/g, "Быстрый выбор"],
  [/Precios en Vivo/g, "Живые Котировки"],

  // Indicators & Halving
  [/Miedo Extremo/g, "Экстремальный Страх"],
  [/Miedo/g, "Страх"],
  [/Codicia Extrema/g, "Экстремальная Жадность"],
  [/Codicia/g, "Жадность"],
  [/Sentimiento del Mercado/g, "Настроения Рынка"],
  [/Días hasta el Halving/g, "Дней до Халвинга"],
  [/Bloques Restantes/g, "Осталось Блоков"],
  [/Recompensa de Bloque Actual/g, "Текущая Награда за Блок"],
  [/Después del Halving/g, "После Халвинга"],
  [/Ciclos Históricos/g, "Исторические Циклы"],

  // Common phrases
  [/No es asesoramiento financiero/g, "Не является финансовой рекомендацией"],
  [/Todos los cálculos se realizan localmente en el navegador/g, "Все расчеты производятся локально в браузере"],
  [/Gratis y sin registro/g, "Бесплатно и без регистрации"],
];

for (const m of SLUG_MAP) {
  const esClientPath = path.join("src/app/es/herramientas", m.esSlug, "client.tsx");
  if (!fs.existsSync(esClientPath)) {
    console.error(`Es client missing: ${esClientPath}`);
    continue;
  }

  const ruToolDir = path.join("src/app/ru/instrumenty", m.ruSlug);
  if (!fs.existsSync(ruToolDir)) fs.mkdirSync(ruToolDir, { recursive: true });

  // 1. Generate page.tsx
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_RU, buildMetadataRu, buildWebAppSchemaRu, buildBreadcrumbSchemaRu } from "@/lib/tool-seo-ru";
import { buildFAQSchemaRu } from "@/lib/tool-faq-ru";
import ToolClient from "./client";
import RelatedToolsRu from "@/components/RelatedToolsRu";
import ToolEducationalRu from "@/components/ToolEducationalRu";
import ToolFaqRu from "@/components/ToolFaqRu";

const SLUG = "${m.ruSlug}";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_RU[SLUG];
  if (!seo) return {};
  return buildMetadataRu(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_RU[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaRu(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaRu(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaRu(SLUG);

  return (
    <>
      {webAppSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
        />
      )}
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <ToolClient />
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <ToolEducationalRu slug={SLUG} />
        <ToolFaqRu slug={SLUG} />
        <RelatedToolsRu currentSlug={SLUG} />
      </div>
    </>
  );
}
`;
  fs.writeFileSync(path.join(ruToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Spanish client and translate to Russian
  let esClientCode = fs.readFileSync(esClientPath, "utf-8");

  // Replace links
  esClientCode = esClientCode.replace(/\/es\/sobre-nosotros/g, "/ru/o-nas");
  esClientCode = esClientCode.replace(/\/es\/herramientas/g, "/ru/instrumenty");

  // Apply translations
  for (const [pattern, replacement] of ruTranslations) {
    esClientCode = esClientCode.replace(pattern, replacement);
  }

  // Replace Spanish tool title and description on top of client with Russian
  esClientCode = esClientCode.replace(
    new RegExp(`<h1 className="text-3xl font-bold mb-2"[^>]*>[^<]+</h1>`),
    `<h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>${m.icon} ${m.nameRu}</h1>`
  );
  esClientCode = esClientCode.replace(
    new RegExp(`<p className="mb-6"[^>]*>[^<]+</p>`),
    `<p className="mb-6" style={{ color: "var(--muted)" }}>${m.descRu}</p>`
  );

  fs.writeFileSync(path.join(ruToolDir, "client.tsx"), esClientCode, "utf-8");
}

console.log("Successfully generated all 35 Russian tool pages & clients!");
