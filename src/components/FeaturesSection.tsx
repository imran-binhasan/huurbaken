"use client";

import { useLocale } from "./LocaleProvider";

export function FeaturesSection() {
  const { t } = useLocale();

  return (
    <section
      id="features"
      aria-label="Housing advantages"
      className="mx-auto w-full max-w-[1440px] px-5 pt-10 pb-14 sm:px-8 md:pt-16 md:pb-24 lg:px-[72px]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-9 sm:space-y-11 lg:col-span-6 lg:col-start-7">
          {t.features.map((feature) => (
            <article key={feature.title}>
              <h3 className="font-display text-[18px] sm:text-[20px] font-medium leading-[1.3] tracking-[-0.01em] text-[var(--foreground)]">
                {feature.title}
              </h3>
              <p className="mt-2.5 sm:mt-3 text-[14px] sm:text-[15px] leading-[1.68] text-[var(--muted)]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
