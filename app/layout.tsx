import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Shell } from "@/components/shell";
import { FarmProvider } from "@/components/farm-state";
import { LanguageProvider } from "@/components/language";
import { Toaster } from "sonner";
import "./globals.css";

const kufi = localFont({
  src: [
    { path: "./fonts/DroidArabicKufi-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/DroidArabicKufi-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-kufi",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "راعي — نظام تشغيل القطيع",
    template: "%s | راعي",
  },
  description:
    "تصور مستقل لمنصة أردنية منخفضة التكلفة لتتبع الماشية وإدارة صحتها وإنتاجيتها. البيانات التشغيلية محاكاة، والأسعار الموثقة مفصولة عن الافتراضات.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#2f4a34",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${kufi.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full font-sans antialiased">
        <LanguageProvider>
          <FarmProvider>
            <Shell>{children}</Shell>
            <Toaster position="top-center" richColors />
          </FarmProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
