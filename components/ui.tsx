import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("rounded-xl border border-line bg-card p-5 shadow-[0_10px_30px_rgba(47,74,52,0.05)]", className)}>
      {children}
    </section>
  );
}

export function Badge({
  children,
  tone = "olive",
}: {
  children: React.ReactNode;
  tone?: "olive" | "clay" | "warn" | "danger" | "sand";
}) {
  const tones = {
    olive: "bg-[#e5efe4] text-olive",
    clay: "bg-[#f8e7df] text-clay",
    warn: "bg-[#f8efd8] text-warn",
    danger: "bg-[#f8e4e1] text-danger",
    sand: "bg-sand text-ink",
  };
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold", tones[tone])}>
      {children}
    </span>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span className="font-bold text-ink">{label}</span>
      {children}
    </label>
  );
}

export const controlClass =
  "min-h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink";

export function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-xl bg-[#f7f3ea] p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-bold text-olive">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-clay/50 bg-[#fff7f2] px-4 py-3 text-sm leading-7 text-[#6d3b28]">
      {children}
    </p>
  );
}
