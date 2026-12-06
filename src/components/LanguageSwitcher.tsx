"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/data/translations";
import { useLocale } from "./LocaleProvider";

function FlagIcon({ locale }: { locale: Locale }) {
  if (locale === "nl") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 18 12"
        className="h-3 w-[18px] shrink-0 rounded-[2px] ring-1 ring-black/10"
      >
        <rect width="18" height="4" y="0" fill="#AE1C28" />
        <rect width="18" height="4" y="4" fill="#FFFFFF" />
        <rect width="18" height="4" y="8" fill="#21468B" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 12"
      className="h-3 w-[18px] shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10"
    >
      <rect width="18" height="12" fill="#012169" />
      <path d="M0 0L18 12M18 0L0 12" stroke="#FFFFFF" strokeWidth="2.4" />
      <path d="M0 0L18 12M18 0L0 12" stroke="#C8102E" strokeWidth="1.2" />
      <path d="M9 0V12M0 6H18" stroke="#FFFFFF" strokeWidth="3.8" />
      <path d="M9 0V12M0 6H18" stroke="#C8102E" strokeWidth="2.2" />
    </svg>
  );
}

const OPTIONS: { code: Locale; label: string }[] = [
  { code: "en", label: "English" },
  { code: "nl", label: "Nederlands" },
];

export function LanguageSwitcher({
  bordered = false,
}: {
  bordered?: boolean;
}) {
  const { locale, setLocale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`${locale.toUpperCase()} — ${t.nav.languageAria}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 md:px-4 md:py-2.5 text-[13px] md:text-[14px] font-medium text-[var(--foreground)] shadow-xs transition-transform duration-150 hover:scale-[1.02] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ${
          bordered
            ? "border border-[var(--border-subtle)] focus-visible:outline-[var(--accent)]"
            : "focus-visible:outline-white"
        }`}
      >
        <FlagIcon locale={locale} />
        <span>{locale.toUpperCase()}</span>
        <svg
          aria-hidden="true"
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          className={`transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        >
          <path
            d="M1 1L5 5L9 1"
            stroke="#1B1B1B"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.nav.languageAria}
          className="absolute right-0 mt-2 w-[156px] rounded-[12px] border border-[var(--border-subtle)] bg-white p-1.5 shadow-lg z-30"
        >
          {OPTIONS.map((option) => {
            const isSelected = option.code === locale;
            return (
              <li key={option.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    setLocale(option.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2.5 rounded-[8px] px-3 py-2 text-left text-[13.5px] transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[var(--surface)] font-medium text-[var(--foreground)]"
                      : "text-[var(--muted)] hover:bg-[var(--surface)]/60 hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <FlagIcon locale={option.code} />
                    <span>{option.label}</span>
                  </span>
                  <span className="text-[11px] font-medium text-[#8A8A8A]">
                    {option.code.toUpperCase()}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
