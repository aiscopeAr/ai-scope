import Link from "next/link";

/**
 * Rich, indexable SEO content for the Age Calculator tool page. The page was
 * thin (H1 + calculator + FAQ), which left it at ~pos 6.4 on page 1 with 82
 * impressions and 0 clicks for "حاسبة العمر". This section gives Google
 * substantive content for the query cluster: حاسبة العمر / حساب العمر /
 * العمر بالهجري / حساب العمر بالهجري / كم عمري / العمر بالميلادي والهجري,
 * and links internally for authority. Mirrors TafqitContent / BmiCalculatorContent.
 */
export default function AgeCalculatorContent() {
  return (
    <section
      className="container mx-auto max-w-3xl px-4 py-12 leading-relaxed"
      dir="rtl"
      style={{ color: "var(--text-secondary)" }}
    >
      <h2
        className="mb-4 text-2xl font-bold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}
      >
        كيف تحسب عمرك بالضبط؟
      </h2>
      <p className="mb-4 text-[15px]">
        حساب العمر هو إيجاد الفرق بين تاريخ ميلادك وتاريخ اليوم بالسنوات والأشهر
        والأيام. الطريقة اليدوية بسيطة في ظاهرها لكنها تخطئ كثيرًا بسبب اختلاف عدد
        أيام الشهور والسنوات الكبيسة (فبراير 28 أو 29 يومًا). حاسبة العمر في الأعلى
        تتولّى ذلك بدقّة: أدخل تاريخ ميلادك فتظهر لك مدّة عمرك كاملةً في لحظة —
        بالسنوات والأشهر والأيام، بل وبالساعات أيضًا.
      </p>
      <p
        className="mb-4 rounded-lg px-4 py-3 text-center text-base font-semibold"
        style={{ background: "var(--surface-2, rgba(125,125,125,0.08))", color: "var(--text-primary)" }}
      >
        مواليد 1990/05/15 ← العمر اليوم: 36 سنة و6 أشهر و28 يومًا تقريبًا
      </p>

      <h2
        className="mb-4 mt-8 text-2xl font-bold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}
      >
        حساب العمر بالتقويم الهجري
      </h2>
      <p className="mb-4 text-[15px]">
        كثيرون يريدون معرفة أعمارهم بالتقويم <strong>الهجري</strong> لا الميلادي
        فقط، خاصةً للأغراض الرسمية والمناسبات الدينية. والفرق ليس مجرّد تحويل تاريخ:
        السنة الهجرية أقصر من الميلادية بنحو <strong>11 يومًا</strong> (354 يومًا
        مقابل 365)، لذلك يكون عمرك بالهجري أكبر بقليل من عمرك بالميلادي — بفارق سنة
        تقريبًا كل 33 عامًا. الأداة تعرض لك عمرك بالتقويمين معًا، فلا حاجة لأي
        تحويل يدوي.
      </p>

      <h2
        className="mb-4 mt-8 text-2xl font-bold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}
      >
        كم يتبقّى على عيد ميلادك القادم؟
      </h2>
      <p className="mb-4 text-[15px]">
        إلى جانب حساب العمر، تخبرك الأداة بعدد الأيام المتبقّية حتى عيد ميلادك
        القادم، وبأي يوم من أيام الأسبوع وُلدت (السبت، الأحد…). هذه تفاصيل صغيرة
        لكنها مفيدة للتخطيط للمناسبات أو لمجرّد الفضول عن يوم مولدك.
      </p>

      <h2
        className="mb-4 mt-8 text-2xl font-bold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}
      >
        متى تحتاج حساب العمر الدقيق؟
      </h2>
      <p className="mb-4 text-[15px]">
        حساب العمر بالأيام والأشهر ليس للفضول فقط؛ فهو مطلوب في{" "}
        <strong>المعاملات الرسمية</strong> وتعبئة النماذج، وفي{" "}
        <strong>الشروط العمرية</strong> للوظائف والمنح والتسجيل، وفي تتبّع نمو
        الأطفال والرضّع بالأشهر، وفي الحسابات الطبية التي تعتمد على العمر بدقّة.
        في كل هذه الحالات يصنع فرق الأيام القليلة اختلافًا حقيقيًا، لذا يُفضَّل
        الحساب الآلي على التقدير.
      </p>

      <h2
        className="mb-4 mt-8 text-2xl font-bold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}
      >
        هل الحاسبة آمنة على بياناتي؟
      </h2>
      <p className="mb-6 text-[15px]">
        نعم. يجري حساب العمر بالكامل داخل متصفّحك عبر جافاسكربت، ولا يغادر تاريخ
        ميلادك جهازك ولا يُرسَل إلى أي خادم. استخدم الأداة بحرّية دون أي قلق على
        الخصوصية — ومجانًا بالكامل.
      </p>

      <p className="text-[15px]" style={{ color: "var(--text-muted)" }}>
        أدوات عربية أخرى مجانية:{" "}
        <Link href="/tools/hijri-date-converter" className="underline hover:no-underline">
          محوّل التاريخ الهجري
        </Link>
        {" ، "}
        <Link href="/tools/bmi-calculator" className="underline hover:no-underline">
          حاسبة كتلة الجسم
        </Link>
        {" ، "}
        <Link href="/tools/percentage-calculator" className="underline hover:no-underline">
          حاسبة النسبة المئوية
        </Link>
        {" ، أو تصفّح "}
        <Link href="/tools" className="underline hover:no-underline">
          كل الأدوات
        </Link>
        .
      </p>
    </section>
  );
}
