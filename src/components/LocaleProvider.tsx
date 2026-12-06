"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { DICTIONARIES, type Dictionary, type Locale } from "@/data/translations";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

const ROUTE_TITLES: Record<Locale, Record<string, string>> = {
  en: {
    "/": "Huurbaken — Direct Buyer of Rented Property in Germany",
    "/about": "About & How It Works — Huurbaken",
    "/contact": "Request a Valuation — Huurbaken",
    "/imprint": "Imprint — Huurbaken",
    "/privacy": "Privacy Policy — Huurbaken",
    "/terms": "Terms of Use — Huurbaken",
  },
  nl: {
    "/": "Huurbaken — Directe Koper van Verhuurd Vastgoed in Duitsland",
    "/about": "Over ons & Werkwijze — Huurbaken",
    "/contact": "Waardebepaling Aanvragen — Huurbaken",
    "/imprint": "Colofon — Huurbaken",
    "/privacy": "Privacybeleid — Huurbaken",
    "/terms": "Gebruiksvoorwaarden — Huurbaken",
  },
};

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = locale;
    const nextTitle = ROUTE_TITLES[locale][pathname];
    if (nextTitle) {
      document.title = nextTitle;
    }
  }, [locale, pathname]);

  return (
    <LocaleContext.Provider
      value={{
        locale,
        setLocale,
        t: DICTIONARIES[locale],
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
}
