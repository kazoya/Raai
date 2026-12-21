"use client";

import Link from "next/link";
import { useFarm } from "@/components/farm-state";
import { ActivityChart } from "@/components/activity-chart";
import { useLang } from "@/components/language";
import { Badge, Card, Notice, Stat } from "@/components/ui";
import { SPECIES_META } from "@/lib/farm";
import { SCENARIOS } from "@/lib/scenarios";

export default function DashboardPage() {
  const { t } = useLang();
  const { animals, alerts, run, reset, running } = useFarm();
  const open = alerts.filter((alert) => !alert.acknowledged).length;
  const offline = animals.filter((animal) => !animal.online).length;
  return (
    <div className="grid gap-5">
      <div>
        <Badge tone="warn">{t("مزرعة افتراضية — ليست قراءات حقيقية", "Virtual farm — not live readings")}</Badge>
        <h1 className="mt-3 text-3xl font-bold">{t("لوحة مربي مزرعة المفرق التجريبية", "Simulated Mafraq farm board")}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
          {t("12 رأساً ظاهرة تمثل قطيعاً أكبر. شغّل حالة لترى التنبيه على اللوحة.", "Twelve visible animals stand in for a larger flock. Run a case to see the alert on the board.")}
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label={t("رؤوس ظاهرة", "Visible heads")} value={String(animals.length)} />
        <Stat label={t("تنبيهات مفتوحة", "Open alerts")} value={String(open)} />
        <Stat label={t("أجهزة بلا اتصال", "Offline devices")} value={String(offline)} />
        <Stat label={t("حالات حمل مسجلة يدوياً", "Manually recorded pregnancies")} value={String(animals.filter((a) => a.pregnant).length)} />
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <h2 className="font-bold">{t("نشاط آخر 7 أيام — محاكاة", "Last 7 days of activity — simulated")}</h2>
          <ActivityChart />
        </Card>
        <Card>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-bold">{t("تشغيل حالة", "Run a case")}</h2>
            <button type="button" className="min-h-11 rounded-full border border-line px-3 text-xs font-bold" onClick={reset}>
              {t("إعادة الضبط", "Reset")}
            </button>
          </div>
          <div className="mt-3 grid gap-2">
            {SCENARIOS.map((scenario) => (
              <button
                key={scenario.id}
                type="button"
                className="min-h-11 rounded-xl bg-[#f7f3ea] px-3 text-start text-sm font-bold hover:bg-sand"
                onClick={() => run(scenario.id)}
              >
                {t(scenario.titleAr, scenario.titleEn)}
                {running === scenario.id ? " ·" : ""}
              </button>
            ))}
          </div>
        </Card>
      </div>
      <Card>
        <h2 className="font-bold">{t("آخر التنبيهات", "Latest alerts")}</h2>
        <ul className="mt-3 divide-y divide-line">
          {alerts.slice(0, 5).map((alert) => {
            const animal = animals.find((item) => item.id === alert.animalId);
            return (
              <li key={alert.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                <div>
                  <p className="font-bold">{animal ? t(animal.nameAr, animal.nameEn) : alert.animalId}</p>
                  <p className="text-muted-foreground">{t(alert.reasonAr, alert.reasonEn)}</p>
                </div>
                <Badge tone="clay">{Math.round(alert.confidence * 100)}%</Badge>
              </li>
            );
          })}
        </ul>
        <Link href="/health" className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-clay">{t("كل التنبيهات", "All alerts")}</Link>
      </Card>
      <Notice>
        {t(
          `التوزيع الظاهر: ${Object.entries(SPECIES_META).map(([key, meta]) => `${t(meta.ar, meta.en)} ${animals.filter((a) => a.species === key).length}`).join(" · ")}. القرار البيطري غير مؤتمت.`,
          "Species mix is simulated. Veterinary decisions are not automated.",
        )}
      </Notice>
    </div>
  );
}
