const fs = require("fs");
const path = require("path");

const { SLUG_MAP } = require("../src/lib/slug-map.ts");

console.log("Generating 35 Ukrainian tool pages & clients...");

const ukTranslations = [
  // Navigation & Links
  [/\/ru\/instrumenty/g, "/uk/instrumenty"],
  [/\/ru\/o-nas/g, "/uk/pro-nas"],
  [/\/ru\/politika-konfidencialnosti/g, "/uk/polityka-konfidentsiinosti"],
  [/\/ru\/usloviya-ispolzovaniya/g, "/uk/umovy-vykorystannya"],

  // UI & Actions
  [/Цена Покупки/g, "Ціна Купівлі"],
  [/Цена покупки/g, "Ціна купівлі"],
  [/Цена Продажи/g, "Ціна Продажу"],
  [/Цена продажи/g, "Ціна продажу"],
  [/Цена Входа \(Entry\)/g, "Ціна Входу (Entry)"],
  [/Цена входа \(Entry\)/g, "Ціна входу (Entry)"],
  [/Цена входа/g, "Ціна входу"],
  [/Цена Выхода \(Exit\)/g, "Ціна Виходу (Exit)"],
  [/Цена выхода \(Exit\)/g, "Ціна виходу (Exit)"],
  [/Цена выхода/g, "Ціна виходу"],
  [/Сумма Инвестиций/g, "Сума Інвестицій"],
  [/Сумма инвестиций/g, "Сума інвестицій"],
  [/Комиссия на покупку/g, "Комісія на купівлю"],
  [/Комиссия на продажу/g, "Комісія на продаж"],
  [/Комиссия на вход/g, "Комісія на вхід"],
  [/Комиссия на выход/g, "Комісія на вихід"],
  [/Комиссия пула/g, "Комісія пулу"],
  [/Биржевые комиссии/g, "Біржові комісії"],
  [/Всего комиссий/g, "Всього комісій"],
  [/Комиссии/g, "Комісії"],
  [/Комиссия/g, "Комісія"],
  [/Рассчитать Прибыль/g, "Розрахувати Прибуток"],
  [/Рассчитать прибыль/g, "Розрахувати прибуток"],
  [/Рассчитать Результаты DCA/g, "Розрахувати Результати DCA"],
  [/Рассчитать/g, "Розрахувати"],
  [/Сбросить/g, "Скинути"],
  [/Поделиться/g, "Поділитися"],
  [/Копировать ссылку/g, "Копіювати посилання"],
  [/Ссылка скопирована!/g, "Посилання скопійовано!"],
  [/Скопировано!/g, "Скопійовано!"],
  [/Скопировано в буфер обмена/g, "Скопійовано в буфер обміну"],
  [/Экспорт в CSV/g, "Експорт у CSV"],
  [/Результаты/g, "Результати"],
  [/Итог/g, "Підсумок"],
  [/Реклама/g, "Реклама"],
  [/Обновить/g, "Оновити"],
  [/Текущая покупка/g, "Поточна купівля"],
  [/Текущая продажа/g, "Поточний продаж"],
  [/Текущая цена/g, "Поточна ціна"],
  [/Детали/g, "Деталі"],
  [/Настройки/g, "Налаштування"],
  [/Дополнительные параметры/g, "Додаткові параметри"],

  // Financial Metrics
  [/Чистая Прибыль \/ Убыток/g, "Чистий Прибуток / Збиток"],
  [/Чистая Прибыль/g, "Чистий Прибуток"],
  [/Чистая прибыль/g, "Чистий прибуток"],
  [/Чистый Убыток/g, "Чистий Збиток"],
  [/Чистый убыток/g, "Чистий збиток"],
  [/Общая Прибыль/g, "Загальний Прибуток"],
  [/Общая прибыль/g, "Загальний прибуток"],
  [/Общий Убыток/g, "Загальний Збиток"],
  [/Общий убыток/g, "Загальний збиток"],
  [/Прибыль \/ Убыток/g, "Прибуток / Збиток"],
  [/Прибыль/g, "Прибуток"],
  [/Убыток/g, "Збиток"],
  [/Точка Безубыточности \(Break-Even\)/g, "Точка Беззбитковості (Break-Even)"],
  [/Цена Безубыточности/g, "Ціна Беззбитковості"],
  [/Цена безубыточности/g, "Ціна беззбитковості"],
  [/Рентабельность инвестиций \(ROI\)/g, "Рентабельність інвестицій (ROI)"],
  [/Рентабельность инвестиций/g, "Рентабельність інвестицій"],
  [/Мультипликатор прибыли/g, "Мультиплікатор прибутку"],
  [/Мультипликатор капитала/g, "Мультиплікатор капіталу"],
  [/Мультипликатор/g, "Мультиплікатор"],
  [/Куплено BTC/g, "Куплено BTC"],
  [/Всего инвестировано/g, "Всього інвестовано"],
  [/Конечная стоимость/g, "Кінцева вартість"],
  [/Стоимость портфеля/g, "Вартість портфеля"],
  [/Средняя цена покупки/g, "Середня ціна купівлі"],
  [/Средняя цена входа/g, "Середня ціна входу"],
  [/Средняя цена/g, "Середня ціна"],

  // DCA & Time
  [/Периодичность покупки/g, "Періодичність купівлі"],
  [/Каждый день/g, "Щодня"],
  [/Ежедневно/g, "Щодня"],
  [/Каждую неделю/g, "Щотижня"],
  [/Еженедельно/g, "Щотижня"],
  [/Каждые две недели/g, "Кожні два тижні"],
  [/Каждый месяц/g, "Щомісяця"],
  [/Ежемесячно/g, "Щомісяця"],
  [/Сумма за период/g, "Сума за період"],
  [/Дата начала/g, "Дата початку"],
  [/Дата окончания/g, "Дата завершення"],
  [/Дата/g, "Дата"],
  [/Дней/g, "Днів"],
  [/Недель/g, "Тижнів"],
  [/Месяцев/g, "Місяців"],
  [/Лет/g, "Років"],
  [/Год/g, "Рік"],
  [/Часов/g, "Годин"],
  [/Минут/g, "Хвилин"],
  [/Секунд/g, "Секунд"],
  [/День/g, "День"],

  // Strategy Presets
  [/Быстрые пресеты/g, "Швидкі пресети"],
  [/Пресеты/g, "Пресети"],
  [/Падение COVID \(Мар 2020\)/g, "Падіння COVID (Бер 2020)"],
  [/Бычий рынок 2021/g, "Бичачий ринок 2021"],
  [/Криптозима 2022/g, "Криптозима 2022"],
  [/Перед халвингом 2024/g, "Перед халвінгом 2024"],
  [/Последние 2 года/g, "Останні 2 роки"],
  [/Полный цикл \(4 года\)/g, "Повний цикл (4 роки)"],
  [/Стратегия DCA/g, "Стратегія DCA"],
  [/Разовая покупка \(День 1\)/g, "Разова купівля (День 1)"],
  [/Сравнение: DCA против Разовой покупки \(Lump Sum\)/g, "Порівняння: DCA проти Разової купівлі (Lump Sum)"],

  // Mining
  [/Хешрейт/g, "Хешрейт"],
  [/Потребляемая мощность/g, "Споживана потужність"],
  [/Стоимость электроэнергии/g, "Вартість електроенергії"],
  [/Стоимость оборудования/g, "Вартість обладнання"],
  [/Популярные ASIC-майнеры/g, "Популярні ASIC-майнери"],
  [/Сложность сети/g, "Складність мережі"],
  [/Награда за блок/g, "Нагорода за блок"],
  [/Добыто BTC/g, "Видобуто BTC"],
  [/Доход от майнинга/g, "Дохід від майнінгу"],
  [/Расходы на электричество/g, "Витрати на електрику"],
  [/Окупаемость оборудования/g, "Окупність обладнання"],
  [/В день/g, "На день"],
  [/В неделю/g, "На тиждень"],
  [/В месяц/g, "На місяць"],
  [/В год/g, "На рік"],
  [/Электрический безубыток/g, "Електричний беззбиток"],

  // Leverage & Trading
  [/Кредитное плечо/g, "Кредитне плече"],
  [/Лонг \(Покупка\)/g, "Лонг (Купівля)"],
  [/Шорт \(Продажа\)/g, "Шорт (Продаж)"],
  [/Лонг/g, "Лонг"],
  [/Шорт/g, "Шорт"],
  [/Размер позиции/g, "Розмір позиції"],
  [/Начальная маржа/g, "Початкова маржа"],
  [/Поддерживающая маржа/g, "Підтримуюча маржа"],
  [/Цена ликвидации/g, "Ціна ліквідації"],
  [/Расстояние до ликвидации/g, "Відстань до ліквідації"],
  [/Безопасное расстояние/g, "Безпечна відстань"],
  [/Высокий риск ликвидации/g, "Високий ризик ліквідації"],
  [/Умеренный риск/g, "Помірний ризик"],
  [/Низкий риск/g, "Низький ризик"],
  [/Стоп-лосс/g, "Стоп-лосс"],
  [/Тейк-профит/g, "Тейк-профіт"],

  // Satoshi & Units
  [/Сатоши/g, "Сатоші"],
  [/сатоши/g, "сатоші"],
  [/Биткоин/g, "Bitcoin"],
  [/биткоин/g, "bitcoin"],
  [/Биткоинов/g, "Bitcoin"],
  [/Миллибиткоин/g, "Міллібіткоїн"],
  [/Микробиткоин/g, "Мікробіткоїн"],
  [/Биты/g, "Біти"],
  [/Курс Bitcoin/g, "Курс Bitcoin"],
  [/Быстрая конвертация/g, "Швидка конвертація"],
  [/Таблица единиц/g, "Таблиця одиниць"],
  [/Таблица конвертации/g, "Таблиця конвертації"],

  // General crypto terms
  [/Не является финансовой рекомендацией/g, "Не є фінансовою порадою"],
  [/Все расчеты производятся локально в браузере/g, "Усі розрахунки виконуються локально у браузері"],
  [/Бесплатно и без регистрации/g, "Безкоштовно та без реєстрації"],
  [/руб\./g, "грн."],
  [/руб/g, "грн"],
  [/Рублей/g, "Гривень"],
  [/рублей/g, "гривень"],
  [/в рублях/g, "у гривнях"],
  [/₽/g, "₴"]
];

for (const m of SLUG_MAP) {
  const ruClientPath = path.join("src/app/ru/instrumenty", m.ruSlug, "client.tsx");
  if (!fs.existsSync(ruClientPath)) {
    console.error(`Ru client missing: ${ruClientPath}`);
    continue;
  }

  const ukToolDir = path.join("src/app/uk/instrumenty", m.ukSlug);
  if (!fs.existsSync(ukToolDir)) fs.mkdirSync(ukToolDir, { recursive: true });

  // 1. Generate page.tsx
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_UK, buildMetadataUk, buildWebAppSchemaUk, buildBreadcrumbSchemaUk } from "@/lib/tool-seo-uk";
import { buildFAQSchemaUk } from "@/lib/tool-faq-uk";
import ToolClient from "./client";
import RelatedToolsUk from "@/components/RelatedToolsUk";
import ToolEducationalUk from "@/components/ToolEducationalUk";
import ToolFaqUk from "@/components/ToolFaqUk";

const SLUG = "${m.ukSlug}";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_UK[SLUG];
  if (!seo) return {};
  return buildMetadataUk(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_UK[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaUk(SLUG, mName(seo.title), seo.description) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaUk(SLUG, mName(seo.title)) : null;
  const faqSchema = buildFAQSchemaUk(SLUG);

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
        <ToolEducationalUk slug={SLUG} />
        <ToolFaqUk slug={SLUG} />
        <RelatedToolsUk currentSlug={SLUG} />
      </div>
    </>
  );
}

function mName(title: string): string {
  return title.split("—")[0].trim();
}
`;
  fs.writeFileSync(path.join(ukToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Russian client and translate to Ukrainian
  let ukClientCode = fs.readFileSync(ruClientPath, "utf-8");

  // Apply translations
  for (const [pattern, replacement] of ukTranslations) {
    ukClientCode = ukClientCode.replace(pattern, replacement);
  }

  // Replace Russian tool title and description on top of client with Ukrainian
  ukClientCode = ukClientCode.replace(
    new RegExp(`<h1 className="text-3xl font-bold mb-2"[^>]*>[^<]+</h1>`),
    `<h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>${m.icon} ${m.nameUk}</h1>`
  );
  ukClientCode = ukClientCode.replace(
    new RegExp(`<p className="mb-6"[^>]*>[^<]+</p>`),
    `<p className="mb-6" style={{ color: "var(--muted)" }}>${m.descUk}</p>`
  );

  fs.writeFileSync(path.join(ukToolDir, "client.tsx"), ukClientCode, "utf-8");
}

console.log("Successfully generated all 35 Ukrainian tool pages & clients!");
