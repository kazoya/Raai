"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "./language";
import { cn } from "@/lib/utils";

const NAV = [
  ["/", "الرئيسية", "Home"],
  ["/dashboard", "لوحة المزارع", "Dashboard"],
  ["/map", "الخريطة", "Map"],
  ["/animals", "الحيوانات", "Animals"],
  ["/health", "الصحة", "Health"],
  ["/reproduction", "التكاثر", "Breeding"],
  ["/feed", "التغذية", "Feed"],
  ["/vaccines", "التطعيم", "Vaccines"],
  ["/hardware", "الأجهزة", "Hardware"],
  ["/feasibility", "الجدوى", "Feasibility"],
  ["/packages", "الباقات", "Packages"],
  ["/architecture", "المعمارية", "Architecture"],
  ["/roadmap", "خارطة الطريق", "Roadmap"],
  ["/investors", "المستثمر", "Investors"],
  ["/calculator", "الحاسبة", "Calculator"],
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState("--:--");

  useEffect(() => {
    const tick = () =>
      setNow(
        new Intl.DateTimeFormat(lang === "ar" ? "ar-JO" : "en-JO", {
          timeZone: "Asia/Amman",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
      );
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, [lang]);

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-clay focus:px-4 focus:py-2 focus:text-white"
      >
        {t("تخطَّ إلى المحتوى", "Skip to content")}
      </a>
      <header className="sticky top-0 z-40 border-b border-line/80 bg-[#f4efe4]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-card lg:hidden"
            aria-label={t("فتح القائمة", "Open menu")}
            onClick={() => setOpen(true)}
          >
            <Menu size={18} />
          </button>
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-olive text-sm font-bold text-[#f6f1e7]">ر</span>
            <span>
              <span className="block text-lg font-bold leading-none">راعي</span>
              <span className="text-xs text-muted-foreground">Raai · RCTC</span>
            </span>
          </Link>
          <div className="ms-auto flex items-center gap-2">
            <span className="hidden text-xs text-muted-foreground sm:block" suppressHydrationWarning>
              {t("عمّان", "Amman")} {now}
            </span>
            <div className="flex rounded-full border border-line bg-card p-1">
              {(["ar", "en"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  className={cn(
                    "min-h-9 rounded-full px-3 text-xs font-bold",
                    lang === item ? "bg-olive text-[#f6f1e7]" : "text-muted-foreground",
                  )}
                  onClick={() => setLang(item)}
                >
                  {item === "ar" ? "عربي" : "EN"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-24 grid gap-1" aria-label={t("أقسام المنصة", "Platform sections")}>
            {NAV.map(([href, ar, en]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-3 py-2 text-sm",
                    path === href ? "bg-olive text-[#f6f1e7]" : "hover:bg-card",
                  )}
                >
                {t(ar, en)}
              </Link>
            ))}
          </nav>
        </aside>
        <main id="main" className="min-w-0">
          {children}
          <footer className="mt-10 border-t border-line pt-5 text-sm leading-7 text-muted-foreground">
            {t(
              "تصور مستقل تحت مظلة RCTC، وليس منتجاً تجارياً معتمداً ولا نظاماً بيطرياً تشخيصياً. أرقام القطيع والرسوم بيانات محاكاة. الأسعار الموثقة مفصولة عن الافتراضات الهندسية.",
              "An independent RCTC concept, not a certified commercial product and not a veterinary diagnostic system. Herd figures and charts are simulated. Documented prices are separated from engineering assumptions.",
            )}
          </footer>
        </main>
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 bg-ink/40 lg:hidden" onClick={() => setOpen(false)}>
          <nav
            className="h-full w-[min(100%,320px)] overflow-auto bg-[#f4efe4] p-4"
            onClick={(event) => event.stopPropagation()}
            aria-label={t("أقسام المنصة", "Platform sections")}
          >
            <button type="button" className="mb-4 grid h-11 w-11 place-items-center rounded-xl border border-line" onClick={() => setOpen(false)} aria-label={t("إغلاق", "Close")}>
              <X size={18} />
            </button>
            {NAV.map(([href, ar, en]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-sm hover:bg-card">
                {t(ar, en)}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
