"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type Lang = "ar" | "en";

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readLang(): Lang {
  const stored = window.localStorage.getItem("site-lang");
  return stored === "en" ? "en" : "ar";
}

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (ar: string, en: string) => string;
}>({
  lang: "ar",
  setLang: () => undefined,
  t: (ar) => ar,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => "ar" as const);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  function setLang(next: Lang) {
    window.localStorage.setItem("site-lang", next);
    emit();
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: (ar, en) => (lang === "ar" ? ar : en) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
