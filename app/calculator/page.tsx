"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/components/language";
import { Card, Field, Notice, Stat, controlClass } from "@/components/ui";
import {
  applyPackage,
  calculate,
  defaultInput,
  suggestedGateways,
  type CalculatorInput,
  type Connectivity,
  type PackageId,
  type Species,
} from "@/lib/calculator";
import { formatJod, formatUsd } from "@/lib/utils";

export default function CalculatorPage() {
  const { t } = useLang();
  const [input, setInput] = useState<CalculatorInput>(() => applyPackage(defaultInput(), "smart"));
  const result = useMemo(() => calculate(input), [input]);

  function patch(partial: Partial<CalculatorInput>) {
    setInput((current) => ({ ...current, ...partial }));
  }

  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-bold">{t("حاسبة التكاليف", "Cost calculator")}</h1>
      <Notice>
        {t(
          "كل رقم هنا افتراض قابل للتعديل. الوفورات المحتملة ليست ربحاً مضموناً، وفترة الاسترداد تختفي إذا لم تغطِّ الوفورات تكلفة التشغيل.",
          "Every figure here is an editable assumption. Potential savings are not guaranteed profit, and payback disappears if savings do not cover operating cost.",
        )}
      </Notice>
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="grid gap-3">
          <Field label={t("نوع الماشية", "Livestock type")}>
            <select className={controlClass} value={input.species} onChange={(e) => patch({ species: e.target.value as Species })}>
              <option value="sheep">{t("ضأن", "Sheep")}</option>
              <option value="goats">{t("ماعز", "Goats")}</option>
              <option value="cattle">{t("أبقار", "Cattle")}</option>
              <option value="camels">{t("إبل", "Camels")}</option>
            </select>
          </Field>
          <Field label={t("عدد الرؤوس", "Head count")}>
            <input className={controlClass} type="number" min={1} value={input.heads} onChange={(e) => {
              const heads = Number(e.target.value);
              patch({ heads, devices: heads, gateways: suggestedGateways(input.areaDunum, input.connectivity) });
            }} />
          </Field>
          <Field label={t("مساحة المزرعة بالدونم", "Farm area in dunums")}>
            <input className={controlClass} type="number" min={1} value={input.areaDunum} onChange={(e) => {
              const areaDunum = Number(e.target.value);
              patch({ areaDunum, gateways: input.packageId === "economy" ? 0 : suggestedGateways(areaDunum, input.connectivity) });
            }} />
          </Field>
          <Field label={t("الاتصال", "Connectivity")}>
            <select className={controlClass} value={input.connectivity} onChange={(e) => {
              const connectivity = e.target.value as Connectivity;
              patch({ connectivity, gateways: input.packageId === "economy" ? 0 : suggestedGateways(input.areaDunum, connectivity) });
            }}>
              <option value="rfid">{t("تعريف فقط", "Identification only")}</option>
              <option value="lora">LoRaWAN</option>
              <option value="cellular">{t("خلوي", "Cellular")}</option>
              <option value="hybrid">{t("هجين", "Hybrid")}</option>
            </select>
          </Field>
          <Field label={t("الباقة", "Package")}>
            <select className={controlClass} value={input.packageId} onChange={(e) => setInput(applyPackage(input, e.target.value as PackageId))}>
              <option value="economy">{t("اقتصادي", "Economy")}</option>
              <option value="smart">{t("ذكي", "Smart")}</option>
              <option value="pro">{t("احترافي", "Professional")}</option>
            </select>
          </Field>
          <Field label={t("عدد الأجهزة", "Device count")}>
            <input className={controlClass} type="number" min={0} value={input.devices} onChange={(e) => patch({ devices: Number(e.target.value) })} />
          </Field>
          <Field label={t("عدد البوابات", "Gateway count")}>
            <input className={controlClass} type="number" min={0} value={input.gateways} onChange={(e) => patch({ gateways: Number(e.target.value) })} />
          </Field>
          <Field label={t("نسبة المراقبة المتقدمة", "Advanced monitoring share")}>
            <input className={controlClass} type="number" min={0} max={1} step={0.05} value={input.advancedShare} onChange={(e) => patch({ advancedShare: Number(e.target.value) })} />
          </Field>
          <Field label={t("الاشتراك الشهري", "Monthly subscription")}>
            <input className={controlClass} type="number" min={0} value={input.monthlySubJod} onChange={(e) => patch({ monthlySubJod: Number(e.target.value) })} />
          </Field>
          <Field label={t("علف سنوي", "Annual feed")}>
            <input className={controlClass} type="number" min={0} value={input.annualFeedJod} onChange={(e) => patch({ annualFeedJod: Number(e.target.value) })} />
          </Field>
          <Field label={t("رعاية بيطرية سنوية", "Annual veterinary care")}>
            <input className={controlClass} type="number" min={0} value={input.annualVetJod} onChange={(e) => patch({ annualVetJod: Number(e.target.value) })} />
          </Field>
          <Field label={t("خسائر سنوية مقدرة", "Estimated annual losses")}>
            <input className={controlClass} type="number" min={0} value={input.annualLossJod} onChange={(e) => patch({ annualLossJod: Number(e.target.value) })} />
          </Field>
          <Field label={t("سعر العلامة", "Tag price")}>
            <input className={controlClass} type="number" min={0} step={0.1} value={input.tagJod} onChange={(e) => patch({ tagJod: Number(e.target.value) })} />
          </Field>
          <Field label={t("نسبة استرداد الخسارة المفترضة", "Assumed loss recovery")}>
            <input className={controlClass} type="number" min={0} max={0.8} step={0.05} value={input.lossRecovery} onChange={(e) => patch({ lossRecovery: Number(e.target.value) })} />
          </Field>
        </Card>
        <div className="grid gap-3 content-start">
          <div className="grid gap-3 sm:grid-cols-2">
            <Stat label={t("التكلفة الأولية", "Upfront cost")} value={formatJod(result.capexJod)} hint={formatUsd(result.capexUsd)} />
            <Stat label={t("التكلفة الشهرية", "Monthly cost")} value={formatJod(result.monthlyJod, 1)} />
            <Stat label={t("التكلفة السنوية", "Annual cost")} value={formatJod(result.annualOpexJod)} hint={formatUsd(result.annualOpexUsd)} />
            <Stat label={t("تكلفة الرأس سنوياً على 5 سنوات", "Per head per year over 5 years")} value={formatJod(result.costPerAnimalJod, 1)} />
            <Stat label={t("وفورات محتملة سنوياً", "Possible yearly savings")} value={formatJod(result.potentialSavingsJod)} />
            <Stat label={t("فترة الاسترداد", "Payback")} value={result.paybackMonths ? `${result.paybackMonths.toFixed(1)} ${t("شهر", "months")}` : t("غير محسومة", "Unresolved")} />
          </div>
          <Card>
            <h2 className="font-bold">{t("تفصيل الحساب", "Calculation detail")}</h2>
            <ul className="mt-3 space-y-2 text-sm leading-7">
              <li>{t("رؤوس معرّفة", "Identified heads")}: {result.identifiedHeads}</li>
              <li>{t("مراقبة متقدمة", "Advanced monitoring")}: {result.advancedHeads}</li>
              <li>{t("أجهزة موقع", "Location devices")}: {result.gpsHeads}</li>
              <li>{t("عتاد", "Hardware")}: {formatJod(result.hardwareJod)}</li>
              <li>{t("بوابات", "Gateways")}: {formatJod(result.gatewayTotalJod)}</li>
              <li>{t("تركيب", "Install")}: {formatJod(result.installTotalJod)}</li>
              <li>{t("ملكية 5 سنوات", "5-year ownership")}: {formatJod(result.tco5Jod)} · {formatUsd(result.tco5Usd)}</li>
              <li>{t("نقطة تعادل تقريبية بعدد رؤوس تُحمى قيمتها", "Rough break-even in heads whose value is protected")}: {result.breakEvenHeads ?? "—"}</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
