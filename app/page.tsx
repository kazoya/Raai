"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLang } from "@/components/language";
import { Badge, Card } from "@/components/ui";
import { MARKET } from "@/lib/research";

export default function HomePage() {
  const { lang, t } = useLang();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  return (
    <div className="reveal grid gap-6">
      <section className="grid items-end gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <Badge tone="clay">{t("نظام تشغيل القطيع المتمحور حول الإنسان", "Human-centric livestock OS")}</Badge>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.35] text-olive sm:text-5xl">
            {t("القطيع يُدار من الحظيرة، لا من لوحة معقدة.", "The flock is managed from the pen, not from a complicated console.")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
            {t(
              "راعي يضع تعريفاً رخيصاً على كل رأس، وجهازاً أغلى فقط على الحيوان الذي يغيّر قرار اليوم: النعجة القائدة، البقرة الحلوب، أو الناقة في المرعى المفتوح.",
              "Raai puts a cheap identity on every head, and a costlier device only on the animal that changes today's decision: the lead ewe, the dairy cow, or the camel on open range.",
            )}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/dashboard" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-olive px-5 text-sm font-bold text-[#f6f1e7]">
              {t("افتح مزرعة المحاكاة", "Open the simulated farm")} <Arrow size={16} />
            </Link>
            <Link href="/calculator" className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-5 text-sm font-bold">
              {t("احسب تكلفة قطيعك", "Price your flock")}
            </Link>
          </div>
        </div>
        <Card className="bg-olive text-[#f6f1e7]">
          <p className="text-xs uppercase tracking-wide text-[#d7e4d4]">{t("السوق الأول", "First market")}</p>
          <p className="mt-2 text-3xl font-bold">{t("الأردن", "Jordan")}</p>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-[#e7f0e4]">
            <li>{t(`ضأن ${MARKET.sheep2025k} ألف رأس في 1 تشرين الأول 2025`, `${MARKET.sheep2025k}k sheep on 1 Oct 2025`)}</li>
            <li>{t(`ماعز ${MARKET.goats2025k} ألف`, `${MARKET.goats2025k}k goats`)}</li>
            <li>{t(`أبقار ${MARKET.cattle2025k} ألف`, `${MARKET.cattle2025k}k cattle`)}</li>
            <li>{t(`إبل نحو ${MARKET.camel2024k} ألف في تقدير FAOSTAT لعام 2024`, `About ${MARKET.camel2024k}k camels in the 2024 FAOSTAT vintage`)}</li>
          </ul>
          <p className="mt-4 text-xs text-[#c9d7c6]">{t("المصدر في صفحة الجدوى. ليست أرقاماً من أجهزة راعي.", "Sources are on the feasibility page. These are not Raai device readings.")}</p>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <h2 className="text-xl font-bold">{t("ما يُقاس، وما يُدخَل، وما يُستنتج", "What is measured, entered, and inferred")}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              [t("قياس مباشر", "Direct"), t("موقع، بطارية، مرور عند المشرب، قراءة بوابة.", "Location, battery, water-point passage, gateway reading.")],
              [t("إدخال يدوي", "Manual"), t("نسب، تطعيم، وزن ميزان، تأكيد حمل من الطبيب.", "Pedigree, vaccines, scale weight, a vet-confirmed pregnancy.")],
              [t("استنتاج احتمالي", "Probable"), t("شبق، خمول، اقتراب ولادة. بدرجة ثقة وسبب.", "Heat, lethargy, approaching birth. With a confidence score and a reason.")],
            ].map(([title, body]) => (
              <div key={title} className="rounded-xl bg-[#f7f3ea] p-4">
                <p className="font-bold text-olive">{title}</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card className="overflow-hidden p-0">
          <Image src="/concept-board.png" alt={t("لوحة التصور: طوق، علامة أذن، بوابة، ومنصة", "Concept board: collar, ear tag, gateway, and platform")} width={1200} height={800} className="h-full w-full object-cover" />
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="text-xl font-bold">{t("ثلاث باقات، قطيع واحد", "Three packages, one flock")}</h2>
          <ol className="mt-4 space-y-3 text-sm leading-7">
            <li><strong>{t("اقتصادي", "Economy")}</strong> — {t("علامة وسجل رقمي لكل رأس.", "A tag and a digital record for every head.")}</li>
            <li><strong>{t("ذكي", "Smart")}</strong> — {t("نشاط وموقع لحيوانات مختارة، وبوابة للمرعى.", "Activity and location for selected animals, plus a pasture gateway.")}</li>
            <li><strong>{t("احترافي", "Professional")}</strong> — {t("قواعد مفسّرة أولاً، ثم تعلم آلي حين تكفي بيانات الحقل.", "Explainable rules first, then machine learning once field data is enough.")}</li>
          </ol>
        </Card>
        <Card>
          <h2 className="text-xl font-bold">{t("القرار يبقى عند المربي", "The keeper keeps the decision")}</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            {t(
              "التنبيه يقول ماذا تغيّر ولماذا. الطبيب البيطري يؤكد المرض والحمل. المنصة لا تصرف دواء ولا تفتح بوابة ولا ترسل بلاغاً للشرطة.",
              "An alert says what changed and why. A veterinarian confirms disease and pregnancy. The platform does not dispense medicine, open a gate, or file a police report.",
            )}
          </p>
          <Link href="/health" className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-clay">
            {t("شاهد التنبيهات المحاكاة", "See the simulated alerts")}
          </Link>
        </Card>
      </section>
    </div>
  );
}
