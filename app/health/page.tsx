"use client";

import Link from "next/link";
import { useFarm } from "@/components/farm-state";
import { useLang } from "@/components/language";
import { Badge, Card, Notice } from "@/components/ui";

export default function HealthPage() {
  const { t } = useLang();
  const { alerts, animals, acknowledge } = useFarm();
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-bold">{t("الصحة والتنبيهات", "Health and alerts")}</h1>
      <Notice>
        {t(
          "التنبيه الصحي هنا اشتباه يحتاج فحصاً. لا يوجد تشخيص مرض، ولا تأكيد حمل، ولا وصفة دواء.",
          "A health alert here is a suspicion that needs an exam. There is no disease diagnosis, no pregnancy confirmation, and no prescription.",
        )}
      </Notice>
      <div className="grid gap-3">
        {alerts.map((alert) => {
          const animal = animals.find((item) => item.id === alert.animalId);
          return (
            <Card key={alert.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link href={`/animals/${alert.animalId}`} className="font-bold">
                  {animal ? t(animal.nameAr, animal.nameEn) : alert.animalId}
                </Link>
                <div className="flex gap-2">
                  <Badge tone="clay">{t("ثقة", "Confidence")} {Math.round(alert.confidence * 100)}%</Badge>
                  <Badge tone="sand">{alert.evidence.map((item) => (item === "sensor" ? t("مستشعر", "Sensor") : item === "manual" ? t("يدوي", "Manual") : t("استنتاج", "Inference"))).join(" · ")}</Badge>
                </div>
              </div>
              <p className="mt-3 text-sm leading-7">{t(alert.reasonAr, alert.reasonEn)}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                {t("البيانات المستند إليها معروضة في السبب أعلاه. المربي أو الطبيب يعتمد أو يتجاهل.", "The supporting data is in the reason above. The keeper or veterinarian accepts or ignores it.")}
              </p>
              {!alert.acknowledged ? (
                <button type="button" className="mt-3 min-h-11 rounded-full bg-olive px-4 text-sm font-bold text-white" onClick={() => acknowledge(alert.id)}>
                  {t("تعليم كمقروء", "Mark as seen")}
                </button>
              ) : (
                <p className="mt-3 text-xs">{t("مقروء", "Seen")}</p>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
