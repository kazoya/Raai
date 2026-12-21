"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useLang } from "@/components/language";
import { Card, Notice, Stat } from "@/components/ui";
import { WATER_SERIES } from "@/lib/farm";

export default function FeedPage() {
  const { t } = useLang();
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-bold">{t("التغذية والمياه", "Feed and water")}</h1>
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label={t("علف الشعير المتبقي", "Barley left")} value={t("1.8 طن", "1.8 t")} hint={t("إدخال يدوي للمحاكاة", "Manual demo entry")} />
        <Stat label={t("تبن", "Straw")} value={t("3.1 طن", "3.1 t")} hint={t("إدخال يدوي", "Manual entry")} />
        <Stat label={t("أيام العلف المتوقعة", "Expected feed days")} value="11" hint={t("تقدير من الاستهلاك المسجل يدوياً", "Estimate from manually logged use")} />
      </div>
      <Card>
        <h2 className="font-bold">{t("مرور المشرب خلال اليوم — محاكاة", "Water-point passages through the day — simulated")}</h2>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={WATER_SERIES}>
              <CartesianGrid stroke="#e7e0d2" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="liters" name={t("مؤشر مرور", "Passage index")} fill="#2f4a34" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Notice>
        {t(
          "انخفاض المرور عند المشرب قد يعني عطل مضخة أو حرارة أو مرضاً. المنصة تطلب فحص الماء أولاً، ولا تحسب ربح العلف كحقيقة.",
          "A drop at the water point can mean a pump fault, heat, or illness. The platform asks for a water check first, and does not treat feed profit as a fact.",
        )}
      </Notice>
    </div>
  );
}
