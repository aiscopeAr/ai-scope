import Link from "next/link";

/**
 * Rich, indexable SEO content for the BMI tool page. The page itself was
 * near-empty prose (H1 + one line + calculator + FAQ), which left it buried
 * (~pos 73) despite heavy demand. This section gives Google substantive
 * content for the informational query cluster: حساب كتلة الجسم / الوزن المثالي
 * / طريقة الحساب / حسب العمر / للنساء، and links internally for authority.
 */
export default function BmiCalculatorContent() {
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
        ما هو مؤشر كتلة الجسم (BMI)؟
      </h2>
      <p className="mb-4 text-[15px]">
        مؤشر كتلة الجسم (Body Mass Index) هو مقياس بسيط وعالميّ يربط بين وزنك وطولك
        ليعطيك فكرة سريعة عمّا إذا كان وزنك ضمن النطاق الصحّي. تعتمده منظمة الصحة
        العالمية ووزارات الصحة حول العالم كأداة فرز أولى، لأنه سهل الحساب ولا يحتاج
        أجهزة — فقط رقمين تعرفهما عن نفسك: وزنك وطولك.
      </p>

      <h2
        className="mb-4 mt-8 text-2xl font-bold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}
      >
        كيف يُحسب مؤشر كتلة الجسم؟ (المعادلة)
      </h2>
      <p className="mb-4 text-[15px]">
        طريقة حساب مؤشر كتلة الجسم مباشرة: اقسم وزنك بالكيلوغرام على{" "}
        <strong>مربّع طولك بالمتر</strong>. أي:
      </p>
      <p
        className="mb-4 rounded-lg px-4 py-3 text-center text-base font-semibold"
        style={{ background: "var(--surface-2, rgba(125,125,125,0.08))", color: "var(--text-primary)" }}
      >
        مؤشر كتلة الجسم = الوزن (كغ) ÷ (الطول بالمتر × الطول بالمتر)
      </p>
      <p className="mb-4 text-[15px]">
        مثال عملي: شخص وزنه 70 كغ وطوله 170 سم (أي 1.70 متر) يكون مؤشره = 70 ÷
        (1.70 × 1.70) = 70 ÷ 2.89 ≈ <strong>24.2</strong>، أي ضمن الوزن الطبيعي.
        الحاسبة في الأعلى تقوم بكل ذلك فورًا — أدخل وزنك وطولك فقط لتعرف قيمتك
        وتصنيفك ووزنك الصحّي مباشرة في متصفّحك دون حفظ أي بيانات.
      </p>

      <h2
        className="mb-4 mt-8 text-2xl font-bold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}
      >
        جدول تصنيفات مؤشر كتلة الجسم
      </h2>
      <p className="mb-4 text-[15px]">
        وفق تصنيف منظمة الصحة العالمية، تُقرأ نتيجتك هكذا:
      </p>
      <div className="mb-4 overflow-x-auto">
        <table className="w-full border-collapse text-[15px]">
          <thead>
            <tr style={{ background: "var(--surface-2, rgba(125,125,125,0.08))", color: "var(--text-primary)" }}>
              <th className="border px-3 py-2 text-right font-semibold" style={{ borderColor: "var(--border, rgba(125,125,125,0.25))" }}>قيمة المؤشر</th>
              <th className="border px-3 py-2 text-right font-semibold" style={{ borderColor: "var(--border, rgba(125,125,125,0.25))" }}>التصنيف</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["أقل من 18.5", "نقص في الوزن"],
              ["18.5 – 24.9", "وزن طبيعي (صحّي)"],
              ["25 – 29.9", "زيادة في الوزن"],
              ["30 – 34.9", "سمنة من الدرجة الأولى"],
              ["35 – 39.9", "سمنة من الدرجة الثانية"],
              ["40 فأكثر", "سمنة مفرطة"],
            ].map(([range, label]) => (
              <tr key={range}>
                <td className="border px-3 py-2" style={{ borderColor: "var(--border, rgba(125,125,125,0.25))", color: "var(--text-primary)" }}>{range}</td>
                <td className="border px-3 py-2" style={{ borderColor: "var(--border, rgba(125,125,125,0.25))" }}>{label}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2
        className="mb-4 mt-8 text-2xl font-bold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}
      >
        ما هو الوزن المثالي حسب الطول؟
      </h2>
      <p className="mb-4 text-[15px]">
        النطاق الصحّي للوزن هو ما يجعل مؤشرك بين 18.5 و24.9. لإيجاد وزنك المثالي
        التقريبي، اضرب 18.5 ثم 24.9 في مربّع طولك بالمتر. مثلًا لطول 1.70 متر يكون
        النطاق الصحّي بين نحو 53 و72 كغ. الحاسبة أعلاه تعرض لك هذا النطاق تلقائيًّا
        مع نتيجتك، فتعرف كم كيلوغرامًا يفصلك عن الوزن الصحّي إن كنت خارجه.
      </p>

      <h2
        className="mb-4 mt-8 text-2xl font-bold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}
      >
        هل يختلف المؤشر للنساء والرجال وحسب العمر؟
      </h2>
      <p className="mb-4 text-[15px]">
        المعادلة نفسها للرجال والنساء وللبالغين عمومًا — لا يتغيّر الحساب بالجنس.
        لكن التفسير يختلف قليلًا: فالنساء تميل نسبة الدهون لديهنّ لأن تكون أعلى
        طبيعيًّا، وكبار السنّ قد تنخفض كتلتهم العضلية، لذا قد يقلّل المؤشر من تقدير
        الدهون لديهم. للأطفال والمراهقين يُستخدم مخطّط خاص حسب العمر والجنس (مئويّات
        النموّ) لا هذا الحساب المباشر. اعتبر النتيجة دليلًا عامًّا للبالغين، وراجع
        طبيبك للتقييم الدقيق.
      </p>

      <h2
        className="mb-4 mt-8 text-2xl font-bold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}
      >
        محدوديّات مؤشر كتلة الجسم
      </h2>
      <p className="mb-4 text-[15px]">
        المؤشر مفيد لكنه ليس كاملًا: فهو لا يفرّق بين الكتلة العضلية والدهون، لذا قد
        يصنّف رياضيًّا مفتول العضلات على أنه "زائد الوزن" رغم لياقته. كما لا يأخذ
        توزيع الدهون أو محيط الخصر في الحسبان. استعمله كإشارة أولى للفرز، لا كتشخيص
        طبّي؛ وإذا كانت نتيجتك خارج النطاق الطبيعي، فالخطوة التالية استشارة مختصّ لا
        القلق من رقم واحد. ولمزيد من التفاصيل، اقرأ{" "}
        <Link href="/reviews/what-is-bmi-arabic-guide" className="underline" style={{ color: "var(--accent, #6366f1)" }}>
          دليل مؤشر كتلة الجسم الكامل
        </Link>
        .
      </p>

      <p className="mt-8 text-[15px]" style={{ color: "var(--text-muted)" }}>
        أدوات مجانية ذات صلة:{" "}
        <Link href="/tools/age-calculator" className="underline" style={{ color: "var(--accent, #6366f1)" }}>حاسبة العمر</Link>،{" "}
        <Link href="/tools/percentage-calculator" className="underline" style={{ color: "var(--accent, #6366f1)" }}>حاسبة النسبة المئوية</Link>،{" "}
        <Link href="/tools" className="underline" style={{ color: "var(--accent, #6366f1)" }}>كل الأدوات</Link>.
      </p>
    </section>
  );
}
