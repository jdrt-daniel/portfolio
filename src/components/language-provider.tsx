"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  CONTENT,
  UI,
  type Locale,
  type LocalizedContent,
} from "@/data/resume";

const STORAGE_KEY = "portfolio-locale";
const LOCALE_EVENT = "portfolio-locale-change";

export const LOCALES: readonly Locale[] = ["es", "en"];

// Fallback for browsers where localStorage is unavailable.
let memoryLocale: Locale | null = null;

function isLocale(value: string | null): value is Locale {
  return value === "es" || value === "en";
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(LOCALE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(LOCALE_EVENT, onStoreChange);
  };
}

function getSnapshot(): Locale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLocale(stored) ? stored : "es";
  } catch {
    return memoryLocale ?? "es";
  }
}

function getServerSnapshot(): Locale {
  return "es";
}

function persistLocale(next: Locale) {
  memoryLocale = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage unavailable: memoryLocale keeps the selection for this session.
  }
  window.dispatchEvent(new Event(LOCALE_EVENT));
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  ui: (typeof UI)[Locale];
  content: LocalizedContent;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "es",
  setLocale: () => {},
  ui: UI.es,
  content: CONTENT.es,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const setLocale = useCallback((next: Locale) => {
    persistLocale(next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", CONTENT[locale].hero);
    }
  }, [locale]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      ui: UI[locale],
      content: CONTENT[locale],
    }),
    [locale, setLocale]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
