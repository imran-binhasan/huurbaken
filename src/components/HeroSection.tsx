"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "./LocaleProvider";
import { Navbar } from "./Navbar";

export function HeroSection() {
  const { t } = useLocale();

  return (
    <section
      id="top"
      className="relative flex flex-col w-full overflow-hidden bg-[#1D2A36] h-[650px] sm:h-[740px] md:h-[840px] lg:h-[910px] xl:h-[940px]"
    >
      <Image
        src="/hero.jpeg"
        alt={t.hero.imageAlt}
        fill
        preload
        quality={90}
        sizes="100vw"
        className="object-cover object-center pointer-events-none select-none"
      />

      {/* Top atmospheric scrim ensuring crisp white navbar and headline contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[58%] bg-gradient-to-b from-[#16222E]/72 via-[#16222E]/38 to-transparent"
      />

      {/* Bottom white fade blending hero cleanly into page body */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-b from-transparent via-white/80 via-65% to-white"
      />

      <Navbar />

      {/* Vertically centered Hero Copy & CTAs */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-5 pb-12 sm:pb-20 lg:pb-24 text-center">
        <h1 className="font-display mx-auto max-w-[330px] sm:max-w-[780px] text-balance text-[34px] sm:text-[50px] lg:text-[60px] font-medium leading-[1.14] tracking-[-0.025em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.3)]">
          {t.hero.titleLine1}
          <br />
          {t.hero.titleLine2}
        </h1>
        <p className="mx-auto mt-4 max-w-[310px] sm:max-w-[560px] text-[14px] sm:text-[16px] font-normal leading-[1.6] tracking-[0.005em] text-white/95 drop-shadow-[0_1px_8px_rgba(0,0,0,0.34)]">
          {t.hero.subtitle}
        </p>

        <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
          <a
            href="#contact"
            className="inline-flex w-full max-w-[220px] sm:w-auto sm:max-w-none items-center justify-center rounded-full bg-white px-7 py-3 text-[14px] font-medium text-[var(--foreground)] shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.hero.primaryCta}
          </a>
          <Link
            href="/about"
            className="inline-flex w-full max-w-[220px] sm:w-auto sm:max-w-none items-center justify-center rounded-full border border-white/65 bg-[#141414]/30 backdrop-blur-xs px-7 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#141414]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.hero.secondaryCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
