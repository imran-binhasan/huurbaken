"use client";

import { useLocale } from "./LocaleProvider";

export function IntroSection() {
  const { t } = useLocale();

  return (
    <section
      id="about"
      aria-labelledby="intro-heading"
      className="mx-auto w-full max-w-[1440px] px-5 pt-8 pb-8 sm:px-8 md:pt-12 md:pb-10 lg:px-[72px]"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2
            id="intro-heading"
            className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--foreground)]"
          >
            {t.intro.headingLine1}
            <br />
            {t.intro.headingLine2}
          </h2>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-[14px] sm:text-[15px] leading-[1.68] text-[var(--muted)]">
            {t.intro.description}
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-4 sm:gap-10 md:mt-10 md:flex md:gap-16 lg:gap-20">
            {t.intro.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-[28px] sm:text-[32px] lg:text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--accent)]">
                  {stat.value}
                </dt>
                <dd className="mt-1.5 text-[12px] sm:text-[13px] font-normal text-[var(--muted)]">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
