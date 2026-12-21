"use client";

import Link from "next/link";
import { useFarm } from "@/components/farm-state";
import { useLang } from "@/components/language";
import { Badge, Notice } from "@/components/ui";

const COLORS = { sheep: "#2f4a34", cattle: "#b8613a", goats: "#a36b16", camels: "#3d5a80" };

export default function MapPage() {
  const { t } = useLang();
  const { animals } = useFarm();
  return (
    <div className="grid gap-4">
      <div>
        <Badge tone="warn">{t("مخطط محاكاة، وليس خريطة أقمار", "A simulation sketch, not a satellite map")}</Badge>
        <h1 className="mt-3 text-3xl font-bold">{t("مرعى المفرق التجريبي", "Simulated Mafraq pasture")}</h1>
      </div>
      <div className="relative overflow-hidden rounded-xl border border-line bg-[#e7f0df]" style={{ minHeight: 460 }}>
        <div className="absolute inset-6 rounded-[2rem] border-2 border-dashed border-olive/40" />
        <div className="absolute start-[18%] top-[62%] h-16 w-24 rounded-2xl bg-[#d5e4ef] text-center text-xs leading-16 text-[#24506d]">
          {t("مشرب", "Water")}
        </div>
        <div className="absolute start-[8%] bottom-8 text-xs text-olive">{t("حظيرة", "Pen")}</div>
        {animals.map((animal) => (
          <Link
            key={animal.id}
            href={`/animals/${animal.id}`}
            className="absolute grid h-11 min-w-11 place-items-center rounded-full px-2 text-[10px] font-bold text-white shadow"
            style={{
              background: animal.online ? COLORS[animal.species] : "#9b3b2f",
              insetInlineStart: `${animal.x}%`,
              top: `${animal.y}%`,
            }}
            title={t(animal.nameAr, animal.nameEn)}
          >
            {animal.id.split("-")[1]}
          </Link>
        ))}
      </div>
      <Notice>
        {t(
          "النقطة الحمراء جهاز بلا اتصال. السياج المتقطع حد جغرافي افتراضي داخل المحاكاة. الموقع يتحرك فقط عند تشغيل سيناريو.",
          "A red dot is an offline device. The dashed line is a simulated geofence. Positions move only when a scenario runs.",
        )}
      </Notice>
    </div>
  );
}
