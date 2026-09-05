const fs = require("fs");
const path = require("path");

// Load SLUG_MAP
const slugMapContent = fs.readFileSync("src/lib/slug-map.ts", "utf-8");
const slugMapMatch = slugMapContent.match(/export const SLUG_MAP: ToolSlugMapping\[\] = (\[[\s\S]*?\]);/);
const SLUG_MAP = eval(slugMapMatch[1]);

console.log(`Generating 35 Arabic tool pages & clients with 100% Zero-Leak and SSR separation...`);

const arTranslations = [
  // Navigation & Links
  [/\/es\/herramientas/g, "/ar/adawat"],
  [/\/es\/sobre-nosotros/g, "/ar/man-nahnu"],
  [/\/es\/privacidad/g, "/ar/siyasat-al-khususiyah"],
  [/\/es\/terminos/g, "/ar/shurut-al-khidmah"],
  [/"es-ES"/g, '"ar-AE"'],

  [/GANANCIA NETA TOTAL/g, "إجمالي الأرباح الصافية"],
  [/PÉRDIDA NETA TOTAL/g, "إجمالي الخسائر الصافية"],
  [/Comparativa: DCA vs Inversión Única \(Lump Sum\)/g, "مقارنة العائد: الاستثمار الدوري DCA مقابل دفعة واحدة (Lump Sum)"],
  [/Inversión Única \(Lump Sum\)/g, "الاستثمار دفعة واحدة (Lump Sum)"],
  [/Inversión Única \(Día 1\)/g, "الاستثمار دفعة واحدة (اليوم الأول)"],
  [/Inversión Única/g, "الاستثمار دفعة واحدة"],
  [/Inversión única/g, "الاستثمار دفعة واحدة"],
  [/Consumo Eléctrico \(W\)/g, "استهلاك الطاقة الكهربائية (واط)"],
  [/Consumo Eléctrico/g, "استهلاك الطاقة الكهربائية"],
  [/Tu Punto de Equilibrio \/ Costo Medio/g, "نقطة التعادل / متوسط تكلفة الشراء"],
  [/Punto de Equilibrio/g, "نقطة التعادل"],
  [/Punto de equilibrio/g, "نقطة التعادل"],
  [/Rendimiento real de tu estrategia DCA utilizando <strong style={{ color: "var\(--foreground\)" }}>precios históricos oficiales de Binance<\/strong> \(sin simulaciones inventadas\)\. Compara DCA contra inversión única, analiza el gráfico interactivo y exporta tus compras en CSV\./g,
   'العائد الفعلي لاستراتيجية الاستثمار الدوري DCA بالاعتماد على <strong style={{ color: "var(--foreground)" }}>أسعار بينانس التاريخية الرسمية</strong>. قارن DCA بالاستثمار دفعة واحدة، وحلل الرسم البياني التفاعلي مع إمكانية تصدير العمليات بصيغة CSV.'],
  [/✅ El DCA superó a la inversión única por \$/g, "✅ تفوق الاستثمار الدوري DCA على الاستثمار دفعة واحدة بفارق $"],
  [/USD gracias a la acumulación disciplinada durante las caídas de precio\./g, "دولار بفضل التراكم المنضبط خلال انخفاضات الأسعار."],
  [/📊 La inversión única superó al DCA por \$/g, "📊 تفوق الاستثمار دفعة واحدة على الاستثمار الدوري DCA بفارق $"],
  [/USD debido a un ciclo alcista continuo que premió entrar con todo el capital el primer día\./g, "دولار نظراً لدورة صعودية مستمرة كافأت الدخول بكامل رأس المال في اليوم الأول."],
  [/Usar como precio de venta/g, "استخدام كسعر بيع"],
  [/PRECIO ACTUAL vs PUNTO DE EQUILIBRIO/g, "السعر الحالي مقابل نقطة التعادل"],
  [/Punto de equilibrio:/g, "نقطة التعادل:"],
  [/Datos de Entrada/g, "مدخلات الحساب"],
  [/Valor total al vender:/g, "القيمة الإجمالية عند البيع:"],
  [/Precio de equilibrio:/g, "سعر التعادل:"],
  [/Gráfico de Crecimiento del Portafolio/g, "مخطط نمو المحفظة الاستثمارية"],
  [/Monto por Compra \(\$ USD\)/g, "مبلغ الشراء لكل فترة ($ USD)"],
  [/Precio BTC en Vivo:/g, "سعر البيتكوين المباشر:"],
  [/\(cotización real vía Binance\)/g, "(بيانات حية عبر بينانس)"],
  [/Obteniendo precios reales de Binance…/g, "جاري جلب الأسعار اللحظية من بينانس…"],
  [/Consultando precio…/g, "جاري الاستعلام عن السعر…"],
  [/Precio Medio de Compra/g, "متوسط سعر الشراء"],
  [/Historial de Compras/g, "سجل عمليات الشراء"],
  [/compras\)/g, "عملية شراء)"],
  [/compras ↓/g, "عمليات شراء ↓"],
  [/Mostrar menos ↑/g, "عرض أقل ↑"],
  [/Mostrar todas las/g, "عرض جميع"],
  [/Cargando sentimiento del mercado…/g, "جاري تحميل مؤشر معنويات السوق…"],
  [/Calculadora de Rentabilidad de Minería de Bitcoin/g, "حاسبة ربحية تعدين البيتكوين"],
  [/Calcula tus beneficios reales de minería de Bitcoin en tiempo real con cotización en vivo, dificultad actual \(.*?\) y recompensa por bloque \(.*? BTC\)\./g,
   "احسب أرباح تعدين البيتكوين الحقيقية لحظياً بالسعر المباشر، وصعوبة الشبكة الحالية، ومكافأة البلوك."],
  [/Equipos de Minería Predefinidos/g, "أجهزة التعدين الشائعة الجاهزة"],
  [/Calculadora de Rentabilidad/g, "حاسبة الربحية"],
  [/Análisis de Punto de Equilibrio/g, "تحليل نقطة التعادل وسعر التوقف"],
  [/Análisis de Break-Even/g, "تحليل نقطة التعادل"],
  [/Costo del Equipo \(\$ USD\) — para ROI/g, "تكلفة جهاز التعدين ($ USD) — لاحتساب العائد"],
  [/'No rentable'/g, "'غير مربح حالياً'"],
  [/'Sin costo de equipo'/g, "'بدون احتساب تكلفة الجهاز'"],
  [/Precio Actual de Bitcoin/g, "سعر البيتكوين الحالي"],
  [/Margen de Seguridad/g, "هامش الأمان"],
  [/El <strong style={{ color: 'var\(--foreground\)' }}>precio de equilibrio eléctrico<\/strong> es el valor mínimo al que debe cotizar BTC para que los ingresos por minado cubran exactamente los costos de electricidad\./g,
   "<strong style={{ color: 'var(--foreground)' }}>سعر تعادل الكهرباء (سعر الإغلاق)</strong> هو الحد الأدنى لسعر البيتكوين لتغطية تكاليف الكهرباء فقط دون خسائر."],
  [/<strong>Advertencia:<\/strong> Bitcoin necesita cotizar al menos a \$\{fmt\(breakEvenPrice\)\} para cubrir el costo eléctrico\. Considera buscar una tarifa energética más económica o un equipo minero más eficiente\./g,
   "<strong>تنبيه:</strong> يجب أن يتداول البيتكوين بسعر ${fmt(breakEvenPrice)} على الأقل لتغطية تكلفة الكهرباء. يُنصح بالبحث عن تعرفة طاقة أرخص أو جهاز أعلى كفاءة."],
  [/Escenarios de Precio \(según tu inversión\)/g, "سيناريوهات الأسعار (وفقاً لحجم استثمارك)"],
  [/Período de Tenencia/g, "مدة الاحتفاظ (السنوات)"],
  [/País \/ Tasa de Impuesto/g, "الدولة / نسبة الضريبة"],
  [/Estimación de Impuestos/g, "تقدير الضرائب المستحقة"],
  [/Base de Costo \(Compra\)/g, "تكلفة الأساس (سعر الشراء)"],
  [/Beneficio Neto Después de Impuestos/g, "صافي الربح بعد خصم الضرائب"],
  [/Capital Restante \(Después de Impuestos\)/g, "رأس المال المتبقي بعد الضرائب"],
  [/Tasas de Impuestos Cripto por País/g, "نسب ضرائب الكريبتو حسب الدولة"],
  [/de ganancia/g, "ربح"],
  [/Calcula tu precio exacto de liquidación en futuros y margen antes de abrir una operación\. Herramienta esencial de gestión de riesgo\./g,
   "احسب سعر التصفية الإجبارية (الليكودا) بدقة في العقود الآجلة والهامش قبل فتح الصفقة. أداة أساسية لإدارة المخاطر."],
  [/% del Saldo en Riesgo/g, "% من الرصيد المعرض للمخاطرة"],
  [/Tu precio de entrada/g, "سعر الدخول الخاص بك"],
  [/Precio Actual \/ de Entrada \(\$ USD\)/g, "السعر الحالي / سعر الدخول ($ USD)"],
  [/según Niveles de Apalancamiento/g, "حسب مستويات الرافعة المالية"],
  [/Saldo de la Cuenta \(\$ USD\)/g, "رصيد الحساب ($ USD)"],
  [/Saldo de la Cuenta/g, "رصيد الحساب"],
  [/Tamaño de Posición Recomendado/g, "حجم الصفقة الموصى به"],
  [/Tamaño de Posición según Niveles de Riesgo \(\$\{account\.toLocaleString\(\)\} account\)/g, "حجم الصفقة حسب مستويات المخاطرة (حساب بقيمة $${account.toLocaleString()})"],
  [/Tamaño de Posición/g, "حجم الصفقة"],
  [/Tenencias Actuales de BTC/g, "كمية البيتكوين الحالية المملوكة"],
  [/Tus Tenencias de BTC/g, "كمية البيتكوين التي تمتلكها"],
  [/Conversor de Monedas Bitcoin/g, "محول عملات البيتكوين العالمية"],
  [/Conversor de Divisas Bitcoin/g, "محول العملات والبيتكوين"],
  [/Convierte Bitcoin a cualquier divisa mundial al instante con cotizaciones en tiempo real\. Enter BTC or fiat amount &mdash; both fields sync automatically\./g,
   "حوّل البيتكوين إلى أي عملة عالمية فورياً بأسعار السوق المباشرة. أدخل كمية BTC أو المبلغ بالعملة وسيتم التحديث تلقائياً."],
  [/Consultando cotizaciones\.\.\./g, "جاري الاستعلام عن أسعار الصرف..."],
  [/Error al obtener tasas/g, "تعذر جلب أسعار الصرف"],
  [/Cotizaciones en vivo/g, "أسعار صرف حية ومباشرة"],
  [/Cotizaciones en Todas las Monedas/g, "أسعار الصرف لجميع العملات العالمية"],
  [/Cotizaciones en Todas las Divisas/g, "أسعار الصرف لجميع العملات العالمية"],
  [/Updating\.\.\./g, "جاري التحديث..."],
  [/No parece ser una dirección válida de la red Bitcoin\./g, "لا يبدو أن هذا العنوان يمثل عنوان بيتكوين صالحاً على الشبكة."],
  [/Territorio de Burbuja Máxima/g, "منطقة الفقاعة القصوى (ذروة الشراء)"],
  [/SELL! This is an extreme bubble\. Take profits immediately\./g, "إشارة بيع قوية! السوق في فقاعة قصوى، ينصح بجني الأرباح فوراً."],
  [/¿Es una burbuja\?/g, "هل السوق في فقاعة؟"],
  [/Elevated valuations\. Good time to consider gradual profit-taking\./g, "تقييمات مرتفعة. وقت ملائم لجني الأرباح التدريجي."],
  [/Auténtica Liquidación de Regalo/g, "منطقة تصفية وفرصة تاريخية (قاع السوق)"],
  [/Extreme undervaluation\. Maximum buying opportunity\./g, "انخفاض شديد في التقييم. أفضل فرصة للشراء والتجميع."],
  [/Alcanzado en enero 2025 • En Vivo BTC:/g, "تم بلوغه في يناير 2025 • مباشر BTC:"],
  [/Bitcoin superó a la inflación por un/g, "تفوق البيتكوين على التضخم بنسبة:"],
  [/Historial de Halvings de Bitcoin — Datos Históricos/g, "سجل تنصيفات البيتكوين السابقة — بيانات تاريخية"],
  [/Movimiento de Precio/g, "حركة السعر"],
  [/Tarifa de financiamiento est\. \(diaria\)/g, "معدل التمويل اليومي المقدر (Funding)"],
  [/Variación de Precio/g, "التغير في السعر"],
  [/Tu Compra en Cajero ATM/g, "شراء البيتكوين عبر صراف آلي (ATM)"],
  [/Operador del Cajero \(o ingresa una comisión personalizada\)/g, "مشغل الصراف الآلي (أو أدخل عمولة مخصصة)"],
  [/BTC en exchange \(comisión 0\.5%\)/g, "البيتكوين عبر المنصة (عمولة 0.5%)"],
  [/Sobrecosto del cajero vs exchange/g, "التكلفة الإضافية للصراف الآلي مقارنة بالمنصة"],
  [/more expensive/g, "أكثر تكلفة"],
  [/Monto en Efectivo \(\$ USD\)/g, "المبلغ النقدي ($ USD)"],
  [/Total de Direcciones de Bitcoin/g, "إجمالي عناوين شبكة البيتكوين"],
  [/Tu percentil de riqueza/g, "مرتبتك في ثروة حاملي البيتكوين عالمياً"],
  [/Hitos de Riqueza en Bitcoin — Clasificación Global/g, "مراتب الثروة في البيتكوين — التصنيف العالمي"],
  [/`✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia`/g, "`✅ أنت حالياً في ربح قدره +${fmt(Math.abs(breakEvenDist), 1)}%`"],
  [/`📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`/g, "`📉 تحتاج لصعود +${fmt(Math.abs(breakEvenDist), 1)}% للوصول إلى نقطة التعادل`"],
  [/Costo Medio de Compra/g, "متوسط سعر الشراء"],
  [/Calculadora para Promediar a la Baja \/ Objetivo de Precio Promedio/g, "حاسبة تعديل المتوسط السعري / السعر المستهدف"],
  [/Tipo de Comisión/g, "نوع العمولة"],
  [/Edad de Jubilación:/g, "عمر التقاعد:"],
  [/Inversión Mensual en Bitcoin \(\$ USD\)/g, "الاستثمار الشهري في البيتكوين ($ USD)"],
  [/Ingreso Pasivo Mensual \(Regla del 4%\)/g, "الدخل السلبي الشهري (قاعدة 4%)"],
  [/Total BTC en la Jubilación/g, "إجمالي البيتكوين المتراكم عند التقاعد"],
  [/Tasa de Crecimiento Utilizada/g, "معدل النمو السنوي المركب المعتمد"],
  [/`\$\{growthRate\}%\/year`/g, "`معدل نمو سنوي \${growthRate}%`"],
  [/`\$\{years\} years`/g, "`\${years} سنوات`"],
  [/Años de Inversión/g, "سنوات الاستثمار"],
  [/Acumulación Año por Año \(\$\$\{monthly\}\/mo @ \{growthRate\}% growth\)/g, "التراكم سنة بعد سنة (استثمار $${monthly}/شهرياً @ نمو ${growthRate}%)"],
  [/\+25% de ganancia/g, "+25% ربح"],
  [/\+50% de ganancia/g, "+50% ربح"],
  [/Precio de Entrada \(\$ USD\) — lo que pagaste por BTC/g, "سعر الدخول ($ USD) — السعر الذي دفعته لشراء البيتكوين"],
  [/Precio Actual de BTC \(\$ USD\)/g, "سعر البيتكوين الحالي ($ USD)"],
  [/Tipo de Meta de Beneficio/g, "نوع هدف جني الأرباح"],
  [/Valor Objetivo del Portafolio/g, "القيمة المستهدفة للمحفظة"],
  [/Todos los Hitos de Beneficio — \$\{fmt\(inv\)\} invested @ \$\{fmt\(entry, 0\)\} entry/g, "جميع مراحل جني الأرباح — استثمار $${fmt(inv)} @ دخول بسعر $${fmt(entry, 0)}"],
  [/Todos los Hitos de Beneficio/g, "جميع مراحل جني الأرباح"],
  [/>From Current</g, ">من السعر الحالي<"],
  [/Reset to 1 BTC/g, "إعادة تعيين إلى 1 BTC"],

  // UI & Actions
  [/Precio de Compra/g, "سعر الشراء"],
  [/Precio de compra/g, "سعر الشراء"],
  [/Precio de Venta/g, "سعر البيع"],
  [/Precio de venta/g, "سعر البيع"],
  [/Precio de Entrada/g, "سعر الدخول"],
  [/Precio de entrada \(Entry\)/g, "سعر الدخول (Entry)"],
  [/Precio de entrada/g, "سعر الدخول"],
  [/Precio de Salida/g, "سعر الخروج"],
  [/Precio de salida \(Exit\)/g, "سعر الخروج (Exit)"],
  [/Precio de salida/g, "سعر الخروج"],
  [/Monto de Inversión/g, "مبلغ الاستثمار"],
  [/Monto de inversión/g, "مبلغ الاستثمار"],
  [/Cantidad Invertida/g, "إجمالي المبلغ المستثمر"],
  [/Cantidad invertida/g, "المبلغ المستثمر"],
  [/Comisión de Compra/g, "عمولة الشراء"],
  [/Comisión de compra/g, "عمولة الشراء"],
  [/Comisión de Venta/g, "عمولة البيع"],
  [/Comisión de venta/g, "عمولة البيع"],
  [/Comisión de Entrada/g, "عمولة الدخول"],
  [/Comisión de Salida/g, "عمولة الخروج"],
  [/Comisión del Pool/g, "عمولة مجمع التعدين (Pool)"],
  [/Comisiones de Cambio/g, "رسوم المنصة"],
  [/Comisiones Totales/g, "إجمالي العمولات والرسوم"],
  [/Comisiones totales/g, "إجمالي العمولات والرسوم"],
  [/Comisiones/g, "العمولات"],
  [/Comisión/g, "العمولة"],
  [/Calcular Ganancia/g, "احسب الأرباح"],
  [/Calcular Ganancias/g, "احسب الأرباح"],
  [/Calcular Resultados DCA/g, "احسب نتائج الاستثمار الدوري"],
  [/>Calcular</g, ">احسب الآن<"],
  [/>Restablecer</g, ">إعادة ضبط<"],
  [/>Reiniciar</g, ">إعادة تعيين<"],
  [/>Compartir</g, ">مشاركة<"],
  [/Copiar enlace/g, "نسخ الرابط"],
  [/Enlace copiado/g, "تم نسخ الرابط!"],
  [/¡Copiado!/g, "تم النسخ!"],
  [/Copiado al portapapeles/g, "تم النسخ إلى الحافظة"],
  [/Exportar CSV/g, "تصدير CSV"],
  [/>Resultados</g, ">النتائج<"],
  [/>Resumen</g, ">الملخص<"],
  [/Publicidad/g, "إعلان"],
  [/>Actualizar</g, ">تحديث<"],
  [/Fijar compra/g, "تثبيت الشراء"],
  [/Fijar venta/g, "تثبيت البيع"],
  [/Precio actual de/g, "السعر الحالي لـ"],
  [/>Detalles</g, ">التفاصيل<"],
  [/>Configuración</g, ">الإعدادات<"],
  [/Opciones avanzadas/g, "خيارات متقدمة"],

  // Financial Metrics
  [/Beneficio Neto \/ Pérdida/g, "صافي الربح / الخسارة"],
  [/Beneficio Neto/g, "صافي الربح"],
  [/Beneficio neto/g, "صافي الربح"],
  [/Pérdida Neta/g, "صافي الخسارة"],
  [/Pérdida neta/g, "صافي الخسارة"],
  [/Ganancia Total/g, "إجمالي الربح"],
  [/Ganancia total/g, "إجمالي الربح"],
  [/Pérdida Total/g, "إجمالي الخسارة"],
  [/Retorno de Inversión/g, "العائد على الاستثمار (ROI)"],
  [/Retorno total/g, "إجمالي العائد"],
  [/Múltiplo de Retorno/g, "مضاعف العائد"],
  [/Multiplicador/g, "المضاعف"],
  [/Valor Final/g, "القيمة النهائية"],
  [/Valor final/g, "القيمة النهائية"],
  [/Retorno Anualizado/g, "العائد السنوي المركب"],
  [/Monto Total Invertido/g, "إجمالي المبلغ المستثمر"],
  [/Total Invertido/g, "إجمالي المستثمر"],
  [/Total invertido/g, "إجمالي المستثمر"],
  [/Total de BTC Acumulado/g, "إجمالي البيتكوين المتراكم"],
  [/BTC Acumulado/g, "البيتكوين المتراكم"],
  [/Total BTC Comprado/g, "إجمالي البيتكوين المشتري"],
  [/Costo promedio por BTC/g, "متوسط التكلفة لكل BTC"],
  [/Precio de Liquidación/g, "سعر التصفية (الليكودا)"],
  [/Precio de liquidación/g, "سعر التصفية (الليكودا)"],
  [/Distancia a la Liquidación/g, "المسافة إلى التصفية"],
  [/Margen Requerido/g, "الهامش المطلوب"],
  [/Margen Inicial/g, "الهامش الأولي"],
  [/Margen de Mantenimiento/g, "هامش الصيانة"],
  [/Apalancamiento/g, "الرافعة المالية"],
  [/Posición Larga \(Long\)/g, "صفقة شراء (Long)"],
  [/Posición Corta \(Short\)/g, "صفقة بيع (Short)"],
  [/Largo \(Long\)/g, "شراء (Long)"],
  [/Corto \(Short\)/g, "بيع (Short)"],
  [/Frecuencia de Compra/g, "دورية الشراء"],
  [/Diario/g, "يومي"],
  [/Diaria/g, "يومي"],
  [/Semanal/g, "أسبوعي"],
  [/Quincenal/g, "نصف شهري"],
  [/Mensual/g, "شهري"],
  [/Fecha de Inicio/g, "تاريخ البدء"],
  [/Fecha de Fin/g, "تاريخ الانتهاء"],
  [/Ganancia \/ Pérdida/g, "الربح / الخسارة"],
  [/Rendimiento/g, "العائد"],
  [/Ganancia no realizada/g, "أرباح غير محققة"],
  [/Ganancias no realizadas/g, "أرباح غير محققة"],
  [/Pérdida no realizada/g, "خسائر غير محققة"],
  [/Ganancia realizada/g, "أرباح محققة"],
  [/Precio Objetivo/g, "السعر المستهدف"],
  [/Precio Stop Loss/g, "سعر وقف الخسارة"],
  [/Precio de Stop Loss/g, "سعر وقف الخسارة"],
  [/Ratio Riesgo\/Beneficio/g, "نسبة العائد إلى المخاطرة (R/R)"],
  [/Ratio R\/B/g, "نسبة العائد/المخاطرة"],
  [/Capital Inicial/g, "رأس المال المبدئي"],
  [/Tasa Anual \(APR\)/g, "العائد السنوي البسيط (APR)"],
  [/Tasa Anual Efectiva \(APY\)/g, "العائد السنوي المركب (APY)"],
  [/Frecuencia de Capitalización/g, "دورية احتساب العائد المركب"],
  [/Consumo de Energía \(W\)/g, "استهلاك الطاقة (واط)"],
  [/Costo Eléctrico \(\$\/kWh\)/g, "تكلفة الكهرباء ($/كيلوواط ساعة)"],
  [/Costo de Electricidad/g, "تكلفة الكهرباء"],
  [/Potencia de Minado \(Hashrate\)/g, "قوة الهاش (Hashrate)"],
  [/Dificultad de Red/g, "صعوبة الشبكة"],
  [/Recompensa por Bloque/g, "مكافأة البلوك"],
  [/Ganancia Diaria/g, "الربح اليومي"],
  [/Ganancia Mensual/g, "الربح الشهري"],
  [/Ganancia Anual/g, "الربح السنوي"],
  [/Días para Recuperar Inversión/g, "أيام استرداد الاستثمار"],
  [/Días para ROI/g, "الأيام حتى تحقيق العائد"],
  [/Prioridad Alta/g, "أولوية عالية (تأكيد فوري)"],
  [/Prioridad Media/g, "أولوية متوسطة (عادي)"],
  [/Prioridad Baja/g, "أولوية منخفضة (اقتصادي)"],
  [/sats\/vB/g, "sat/vB"],
  [/Tarifa Estimada/g, "الرسوم المقدرة"],
  [/Tarifa Recomendada/g, "الرسوم الموصى بها"],
  [/Tamaño de Transacción/g, "حجم المعاملة"],
  [/Entradas/g, "المدخلات (Inputs)"],
  [/Salidas/g, "المخرجات (Outputs)"],
  [/Valor en Satoshis/g, "القيمة بالساتوشي"],
  [/Conversión a USD/g, "التحويل إلى دولار (USD)"],
  [/Conversión a EUR/g, "التحويل إلى يورو (EUR)"],
  [/Conversión a JPY/g, "التحويل إلى ين ياباني (JPY)"],
  [/Conversión a KRW/g, "التحويل إلى وون كوري (KRW)"],
  [/Conversión a VND/g, "التحويل إلى دونغ فيتنامي (VND)"],
];

for (const m of SLUG_MAP) {
  const SLUG = m.arSlug;
  const esSlug = m.esSlug;
  const arToolDir = path.join("src/app/ar/adawat", SLUG);
  const esClientPath = path.join("src/app/es/herramientas", esSlug, "client.tsx");

  if (!fs.existsSync(arToolDir)) {
    fs.mkdirSync(arToolDir, { recursive: true });
  }

  // 1. Generate page.tsx (Server-Side Component with SEO schemas & educational content)
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_AR, buildMetadataAr, buildWebAppSchemaAr, buildBreadcrumbSchemaAr } from "@/lib/tool-seo-ar";
import { buildFAQSchemaAr } from "@/lib/tool-faq-ar";
import ToolEducationalAr from "@/components/ToolEducationalAr";
import ToolFaqAr from "@/components/ToolFaqAr";
import RelatedToolsAr from "@/components/RelatedToolsAr";
import ToolClient from "./client";

const SLUG = "${SLUG}";

export async function generateMetadata(): Promise<Metadata> {
  const meta = TOOL_SEO_AR[SLUG];
  if (!meta) return { title: "${m.nameAr} — BTCCO" };
  return buildMetadataAr(SLUG, meta);
}

export default function ToolPage() {
  const seo = TOOL_SEO_AR[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaAr(SLUG, mName(seo.title), seo.description) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaAr(SLUG, mName(seo.title)) : null;
  const faqSchema = buildFAQSchemaAr(SLUG);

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
      <div className="max-w-4xl mx-auto px-4 pb-12 text-right" dir="rtl">
        <ToolEducationalAr slug={SLUG} />
        <ToolFaqAr slug={SLUG} />
        <RelatedToolsAr currentSlug={SLUG} />
      </div>
    </>
  );
}

function mName(title: string): string {
  return title.split("—")[0].trim();
}
`;
  fs.writeFileSync(path.join(arToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Spanish client and translate to Arabic
  let arClientCode = fs.readFileSync(esClientPath, "utf-8");

  // Safeguard identifiers: normalize export function and internal handlers/types
  arClientCode = arClientCode.replace(/export default function \w+\(/g, "export default function ToolClient(");
  arClientCode = arClientCode.replace(/handleCompartir/g, "handleShare");
  arClientCode = arClientCode.replace(/handleReiniciar/g, "handleReset");
  arClientCode = arClientCode.replace(/handleRestablecer/g, "handleReset");
  arClientCode = arClientCode.replace(/handleCopiar/g, "handleCopy");
  arClientCode = arClientCode.replace(/setFrecuencia/g, "setFrequency");
  arClientCode = arClientCode.replace(/<Frecuencia>/g, "<Frequency>");
  arClientCode = arClientCode.replace(/\bas Frecuencia\b/g, "as Frequency");
  arClientCode = arClientCode.replace(/type Frecuencia =/g, "type Frequency =");
  arClientCode = arClientCode.replace(/: Frecuencia/g, ": Frequency");

  // Apply translations
  for (const [pattern, replacement] of arTranslations) {
    arClientCode = arClientCode.replace(pattern, replacement);
  }

  // Replace Spanish tool title and description on top of client with Arabic
  arClientCode = arClientCode.replace(
    new RegExp(`<h1 className="text-3xl font-bold mb-2"[^>]*>[^<]+</h1>`),
    `<h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>${m.icon} ${m.nameAr}</h1>`
  );
  arClientCode = arClientCode.replace(
    new RegExp(`<p className="mb-6"[^>]*>[^<]+</p>`),
    `<p className="mb-6" style={{ color: "var(--muted)" }}>${m.descAr}</p>`
  );

  fs.writeFileSync(path.join(arToolDir, "client.tsx"), arClientCode, "utf-8");
}

console.log("Successfully generated all 35 Arabic tool pages & clients!");
