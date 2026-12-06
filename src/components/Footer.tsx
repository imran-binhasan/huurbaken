"use client";

import Link from "next/link";
import { HuurbakenLogo } from "./HuurbakenLogo";
import { useLocale } from "./LocaleProvider";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="mt-auto w-full bg-[var(--surface)] border-t border-[var(--border-subtle)] text-[var(--foreground)]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[72px]">
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-12 md:gap-8 md:py-16">
          <div className="md:col-span-5">
            <HuurbakenLogo variant="dark" />
            <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.6] text-[var(--muted)]">
              {t.footer.taglineLine1}
              <br />
              {t.footer.taglineLine2}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-8 md:col-span-6 md:col-start-7 md:gap-12">
            {t.footer.columns.map((col) => (
              <div key={col.id}>
                <h2 className="font-display text-[14px] sm:text-[15px] font-medium text-[var(--foreground)]">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[13.5px] sm:text-[14px] text-[var(--muted)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] rounded-xs"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[var(--border-subtle)] py-6 md:py-7 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-[13px] sm:text-[13.5px] text-[var(--muted)]">
          <p>{t.footer.copyright}</p>
          <ul className="flex flex-wrap items-center gap-6 md:gap-7">
            {t.footer.legalLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] rounded-xs"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
