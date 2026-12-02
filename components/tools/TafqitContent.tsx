import Link from "next/link";

/**
 * Rich, indexable SEO content for the Tafqit tool page. The page was
 * near-empty prose (H1 + one line + calculator + FAQ), which left it at
 * ~pos 9.8 with 711 impressions and 0 clicks (the #2 page on the whole
 * site by impressions). This section gives Google substantive content for
 * the query cluster: تفقيط / تفقيط الأرقام / تحويل المبلغ إلى كتابة /
 * كتابة المبلغ بالحروف / تفقيط الشيكات، and links internally for authority.
 */
export default function TafqitContent() {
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
        ما هو تفقيط الأرقام؟
      </h2>
      <p className="mb-4 text-[15px]">
        تفقيط الأرقام هو كتابة الرقم أو المبلغ المالي بالحروف العربية بدل الأرقام،
        مثل تحويل <strong>1250</strong> إلى «ألف ومئتان وخمسون». تُستخدم هذه الكتابة
        في الفواتير والشيكات والعقود والسندات، لأن القانون والعُرف المحاسبي يطلبان
        ذكر المبلغ بالأرقام وبالحروف معًا — فالحروف يصعب التلاعب بها أو تعديل خانة
        فيها، على عكس الأرقام المجرّدة. أداة التفقيط في الأعلى تقوم بذلك فورًا: أدخل
        المبلغ لتحصل على صياغته الصحيحة بالحروف مباشرة في متصفّحك.
      </p>

      <h2
        className="mb-4 mt-8 text-2xl font-bold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}
      >
        كيف تحوّل المبلغ إلى كتابة بالحروف؟
      </h2>
      <p className="mb-4 text-[15px]">
        التحويل مع الأداة من خطوتين فقط: اكتب الرقم أو المبلغ في الحقل، ثم اختر
        العملة (أو «بدون عملة» إن أردت رقمًا مجرّدًا). ستظهر الكتابة بالحروف فورًا،
        ومع العملة يمكنك تفعيل صيغة الشيك الرسمية <strong>«فقط … لا غير»</strong>
        التي تُقفل المبلغ وتمنع أي إضافة بعده.
      </p>
      <p
        className="mb-4 rounded-lg px-4 py-3 text-center text-base font-semibold"
        style={{ background: "var(--surface-2, rgba(125,125,125,0.08))", color: "var(--text-primary)" }}
      >
        1500.75 ريال ← «فقط ألف وخمسمئة ريال وخمسة وسبعون هللة لا غير»
      </p>
      <p className="mb-4 text-[15px]">
        تلتزم الأداة بقواعد العدد والمعدود في العربية: التذكير والتأنيث، والمفرد
        والمثنى والجمع، والصيغ المنصوبة الضرورية مثل «أحد عشر ألفًا» و«خمس وسبعون
        هللة» — حتى تخرج الصياغة سليمة نحويًا وجاهزة للكتابة الرسمية دون تدقيق يدوي.
      </p>

      <h2
        className="mb-4 mt-8 text-2xl font-bold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}
      >
        العملات المدعومة ووحداتها الفرعية
      </h2>
      <p className="mb-4 text-[15px]">
        تدعم الأداة العملات العربية والعالمية الأكثر استخدامًا، مع وحداتها الفرعية
        بدقّة منزلتين عشريتين:
      </p>
      <ul className="mb-4 list-disc space-y-1.5 pr-5 text-[15px]">
        <li>الريال السعودي (هللة)</li>
        <li>الدرهم الإماراتي (فلس)</li>
        <li>الجنيه المصري (قرش)</li>
        <li>الدولار الأمريكي واليورو (سنت)</li>
        <li>الشيكل (أغورة)</li>
        <li>بدون عملة — لتفقيط رقم مجرّد</li>
      </ul>
      <p className="mb-4 text-[15px]">
        مع العملة تُقرّب المنازل الزائدة إلى أقرب وحدة فرعية (منزلتان، مع تقريب
        النصف للأعلى)، وبدون عملة تُقرأ الأرقام بعد الفاصلة رقمًا رقمًا مع الحفاظ
        على الأصفار.
      </p>

      <h2
        className="mb-4 mt-8 text-2xl font-bold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}
      >
        أين تحتاج التفقيط؟
      </h2>
      <p className="mb-4 text-[15px]">
        التفقيط ليس ترفًا لغويًا بل متطلّب عملي في مواضع كثيرة: تحرير{" "}
        <strong>الشيكات</strong> المصرفية حيث يُكتب المبلغ بالحروف لتأكيد الرقم،
        وإصدار <strong>الفواتير</strong> وسندات القبض والصرف، وصياغة{" "}
        <strong>العقود</strong> حيث تُذكر القيم المالية والمهور والأجور بالحروف
        منعًا للنزاع، وكذلك في المعاملات الحكومية والرواتب. في كل هذه الحالات تختصر
        الأداة دقائق من الكتابة اليدوية المعرّضة للخطأ إلى ثانية واحدة.
      </p>

      <h2
        className="mb-4 mt-8 text-2xl font-bold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}
      >
        هل التفقيط آمن على بياناتي؟
      </h2>
      <p className="mb-6 text-[15px]">
        نعم. التفقيط يجري بالكامل داخل متصفّحك عبر جافاسكربت، ولا يغادر أي رقم أو
        مبلغ تُدخله جهازك ولا يُرسل إلى أي خادم. يمكنك استخدام الأداة لمبالغ حسّاسة
        دون أي قلق على الخصوصية.
      </p>

      <p className="text-[15px]" style={{ color: "var(--text-muted)" }}>
        أدوات عربية أخرى مجانية:{" "}
        <Link href="/tools/percentage-calculator" className="underline hover:no-underline">
          حاسبة النسبة المئوية
        </Link>
        {" ، "}
        <Link href="/tools/age-calculator" className="underline hover:no-underline">
          حاسبة العمر
        </Link>
        {" ، "}
        <Link href="/tools/bmi-calculator" className="underline hover:no-underline">
          حاسبة كتلة الجسم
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
