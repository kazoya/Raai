"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ACTIVITY_SERIES } from "@/lib/farm";
import { useLang } from "./language";

export function ActivityChart() {
  const { t } = useLang();
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={ACTIVITY_SERIES}>
          <CartesianGrid stroke="#e7e0d2" />
          <XAxis dataKey="day" stroke="#5c6754" />
          <YAxis stroke="#5c6754" />
          <Tooltip />
          <Line type="monotone" dataKey="herd" name={t("القطيع", "Herd")} stroke="#2f4a34" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="cow" name={t("حليمة", "Halima")} stroke="#b8613a" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="sheep" name={t("نورة", "Noura")} stroke="#a36b16" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
