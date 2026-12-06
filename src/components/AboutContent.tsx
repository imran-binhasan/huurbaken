"use client";

import Link from "next/link";
import { useLocale } from "./LocaleProvider";

export function AboutContent() {
  const { t } = useLocale();

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 md:py-20 lg:px-[72px]">
      {/* Page Hero Intro */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8 pb-14 md:pb-20 border-b border-[var(--border-subtle)]">
        <div className="lg:col-span-6">
          <h1 className="font-display text-balance text-[30px] sm:text-[36px] lg:text-[40px] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--foreground)]">
            {t.aboutPage.heading}
          </h1>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-between">
          <p className="text-[15px] sm:text-[16px] leading-[1.68] text-[var(--muted)]">
            {t.aboutPage.lead}
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-6">
            {t.intro.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-[28px] sm:text-[34px] font-medium tracking-[-0.02em] text-[var(--accent)]">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-[12.5px] sm:text-[13px] text-[var(--muted)]">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* 3-Step Process */}
      <section
        aria-labelledby="process-heading"
        className="py-14 md:py-20 border-b border-[var(--border-subtle)]"
      >
        <h2
          id="process-heading"
          className="font-display text-[28px] sm:text-[34px] font-medium tracking-[-0.02em] text-[var(--foreground)]"
        >
          {t.aboutPage.processHeading}
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.aboutPage.steps.map((item) => (
            <article
              key={item.step}
              className="rounded-[12px] border border-[var(--border-subtle)] bg-white p-6 sm:p-7"
            >
              <span className="font-display inline-block text-[13px] font-semibold tracking-wide text-[var(--accent)]">
                {item.step}
              </span>
              <h3 className="font-display mt-3 text-[18px] sm:text-[20px] font-medium text-[var(--foreground)]">
                {item.title}
              </h3>
              <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.65] text-[var(--muted)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Target Regions & Criteria */}
      <section aria-labelledby="criteria-heading" className="py-14 md:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8 items-start">
          <div className="lg:col-span-5">
            <h2
              id="criteria-heading"
              className="font-display text-[28px] sm:text-[34px] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--foreground)]"
            >
              {t.aboutPage.criteriaHeading}
            </h2>
            <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.68] text-[var(--muted)]">
              {t.aboutPage.criteriaBody}
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {t.aboutPage.cities.map((city) => (
                <li
                  key={city}
                  className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface)] px-5 py-4 text-[14.5px] font-medium text-[var(--foreground)]"
                >
                  {city}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface)] p-8 sm:p-10 md:flex md:items-center md:justify-between gap-8">
        <div>
          <h2 className="font-display text-[24px] sm:text-[28px] font-medium tracking-[-0.02em] text-[var(--foreground)]">
            {t.aboutPage.ctaHeading}
          </h2>
          <p className="mt-2 text-[14px] sm:text-[15px] text-[var(--muted)]">
            {t.aboutPage.ctaBody}
          </p>
        </div>
        <Link
          href="/contact"
          className="mt-6 md:mt-0 inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          {t.aboutPage.ctaButton}
        </Link>
      </section>
    </div>
  );
}
