"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/components/language";
import { Card, Notice, Stat } from "@/components/ui";
import { applyPackage, calculate, defaultInput, jodToUsd } from "@/lib/calculator";
import { COMPANY_SCENARIOS, MARKET, SOURCES, STARTUP_COSTS } from "@/lib/research";
import { formatJod, formatUsd } from "@/lib/utils";

const SIZES = [10, 50, 100, 250, 500, 1000, 5000];

export default function FeasibilityPage() {
  const { t } = useLang();
  const [scenario, setScenario] = useState<keyof typeof COMPANY_SCENARIOS>("base");
  const startup = STARTUP_COSTS.reduce((sum, row) => sum + row[1], 0);
  const company = COMPANY_SCENARIOS[scenario];
  const mrr = company.farmsY1 * company.arpu;
  const ltv = company.arpu * (1 / company.churn) * 12;
  const rows = useMemo(
    () =>
      SIZES.map((heads) => {
        const result = calculate(applyPackage(defaultInput({ heads, devices: heads, annualLossJod: heads * 35 }), "smart"));
        return { heads, result };
      }),
    [],
  );

  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-bold">{t("دراسة الجدوى", "Feasibility study")}</h1>
      <Notice>
        {t(
          "هذه دراسة تصور بتاريخ 21 كانون الأول 2026. أرقام السوق الموثقة مفصولة عن افتراضات التكلفة والادخار. الوفورات المحتملة ليست أرباحاً مضمونة.",
          "This is a concept study dated 21 December 2026. Documented market figures are separated from cost and savings assumptions. Potential savings are not guaranteed profit.",
        )}
      </Notice>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label={t("ضأن الأردن", "Jordan sheep")} value={`${MARKET.sheep2025k}k`} hint="DOS 1 Oct 2025" />
        <Stat label={t("ماعز", "Goats")} value={`${MARKET.goats2025k}k`} hint="DOS 1 Oct 2025" />
        <Stat label={t("أبقار", "Cattle")} value={`${MARKET.cattle2025k}k`} hint="DOS 1 Oct 2025" />
        <Stat label={t("تأسيس الشركة حتى التجربة", "Company setup through trial")} value={formatJod(startup)} hint={formatUsd(jodToUsd(startup))} />
      </div>
      <Card>
        <h2 className="font-bold">{t("تكاليف تأسيس المشروع نفسه", "Cost of starting the company itself")}</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {STARTUP_COSTS.map(([name, amount, note]) => (
            <li key={name} className="flex justify-between gap-3 border-b border-line py-2">
              <span>{name} <span className="text-muted-foreground">({note})</span></span>
              <strong>{formatJod(amount)}</strong>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm leading-7">
          {t(
            "البنود تشمل البحث، النموذج، البرمجيات، الاستضافة، التجربة، الاعتماد، والتسويق. التشغيل السنوي بعد الإطلاق يعتمد على عدد المزارع، ولم يُقس بعد.",
            "The lines cover research, prototype, software, hosting, the trial, approval, and marketing. Annual operating cost after launch depends on farm count and has not been measured.",
          )}
        </p>
      </Card>
      <Card className="overflow-x-auto">
        <h2 className="font-bold">{t("سيناريو الباقة الذكية للمزارع", "Smart package for a farm")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t("خسارة سنوية مفترضة 35 د.أ للرأس، واسترداد محتمل 35% من تلك الخسارة. افتراض، لا نتيجة حقل.", "Assumed annual loss of JOD 35 per head, and a possible 35% recovery of that loss. An assumption, not a field result.")}</p>
        <table className="mt-3 w-full min-w-[860px] text-sm">
          <thead>
            <tr className="text-muted-foreground">
              <th className="py-2 text-start">{t("رؤوس", "Heads")}</th>
              <th>{t("تأسيس", "CAPEX")}</th>
              <th>{t("تشغيل سنوي", "OPEX")}</th>
              <th>{t("ملكية 5 سنوات", "5y TCO")}</th>
              <th>{t("للرأس/سنة", "Per head/year")}</th>
              <th>{t("استرداد", "Payback")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ heads, result }) => (
              <tr key={heads} className="border-t border-line">
                <td className="py-2">{heads}</td>
                <td>{formatJod(result.capexJod)}</td>
                <td>{formatJod(result.annualOpexJod)}</td>
                <td>{formatJod(result.tco5Jod)}</td>
                <td>{formatJod(result.costPerAnimalJod, 1)}</td>
                <td>{result.paybackMonths ? `${result.paybackMonths.toFixed(1)} ${t("شهر", "mo")}` : t("غير محسوم", "Unresolved")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(COMPANY_SCENARIOS) as Array<keyof typeof COMPANY_SCENARIOS>).map((key) => (
            <button key={key} type="button" className={`min-h-11 rounded-full px-4 text-sm font-bold ${scenario === key ? "bg-olive text-white" : "bg-[#f7f3ea]"}`} onClick={() => setScenario(key)}>
              {key === "conservative" ? t("متحفظ", "Conservative") : key === "base" ? t("متوسط", "Base") : t("متفائل", "Optimistic")}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label={t("مزارع السنة الأولى", "Farms in year 1")} value={String(company.farmsY1)} />
          <Stat label="MRR" value={formatJod(mrr)} hint={formatUsd(jodToUsd(mrr))} />
          <Stat label="CAC" value={formatJod(company.cac)} />
          <Stat label="LTV" value={formatJod(ltv)} hint={t("اشتراك فقط، بلا هامش عتاد", "Subscription only, no hardware margin")} />
        </div>
        <p className="mt-3 text-sm leading-7">
          {t(
            `نقطة تعادل الشركة التقريبية: تأسيس ${formatJod(startup)} مقسوماً على هامش الاشتراك الشهري. إذا بقي الهامش بعد الدعم 12 د.أ للمزرعة، يلزم نحو ${Math.ceil(startup / 12)} مزرعة-شهر. هذا حساب افتراضي.`,
            `Rough company break-even: setup ${formatJod(startup)} divided by monthly subscription margin. If margin after support stays at JOD 12 per farm, about ${Math.ceil(startup / 12)} farm-months are needed. This is an assumed calculation.`,
          )}
        </p>
      </Card>
      <Card>
        <h2 className="font-bold">{t("مصادر السوق", "Market sources")}</h2>
        <ul className="mt-3 space-y-2 text-sm leading-7">
          <li><a className="underline" href={SOURCES.dos2025.url}>{SOURCES.dos2025.label}</a></li>
          <li><a className="underline" href={SOURCES.jordanTimesEid.url}>{SOURCES.jordanTimesEid.label}</a> — {t(`سعر قائم متوقع ${MARKET.liveWeightJod} د.أ/كغ`, `expected live weight ${MARKET.liveWeightJod} JOD/kg`)}</li>
          <li><a className="underline" href={SOURCES.faoCamels.url}>{SOURCES.faoCamels.label}</a></li>
          <li><a className="underline" href={SOURCES.saraya.url}>{SOURCES.saraya.label}</a> — {t("حادثة منشورة، وليست إحصاء سرقات وطنياً.", "A published incident, not a national theft statistic.")}</li>
        </ul>
      </Card>
    </div>
  );
}
