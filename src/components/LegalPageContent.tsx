"use client";

import { useLocale } from "./LocaleProvider";

export type LegalPageKey = "imprint" | "privacy" | "terms";

interface LegalPageContentProps {
  pageKey: LegalPageKey;
}

export function LegalPageContent({ pageKey }: LegalPageContentProps) {
  const { t } = useLocale();
  const page = t.legalPages[pageKey];

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 md:py-20 lg:px-[72px]">
      <div className="max-w-[760px] pb-10 border-b border-[var(--border-subtle)]">
        <h1 className="font-display text-balance text-[30px] sm:text-[36px] lg:text-[40px] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--foreground)]">
          {page.heading}
        </h1>
        <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.68] text-[var(--muted)]">
          {page.lead}
        </p>
      </div>

      <div className="mt-10 max-w-[760px] space-y-10">
        {page.sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-[20px] sm:text-[22px] font-medium tracking-[-0.015em] text-[var(--foreground)]">
              {section.title}
            </h2>
            <div className="mt-3 space-y-3">
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[14.5px] sm:text-[15px] leading-[1.7] text-[var(--muted)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
