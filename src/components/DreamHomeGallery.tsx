"use client";

import Image from "next/image";
import { DREAM_HOME_IMAGES } from "@/data/landing";
import { useLocale } from "./LocaleProvider";

export function DreamHomeGallery() {
  const { t } = useLocale();

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 md:py-24 lg:px-[72px]"
    >
      {/* Unified responsive grid: 2-col mini-bento on mobile, 12-col asymmetric editorial on md+ with zero duplicate images */}
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-12 md:grid-rows-[auto_1fr] md:gap-8 items-start">
        {/* Heading + intro copy */}
        <div className="col-span-2 md:col-span-5 md:col-start-1 md:row-start-1">
          <h2
            id="gallery-heading"
            className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--foreground)]"
          >
            {t.gallery.headingLine1}
            <br />
            {t.gallery.headingLine2}
          </h2>
          <p className="mt-4 sm:mt-5 max-w-[440px] text-[14px] sm:text-[15px] leading-[1.68] text-[var(--muted)]">
            {t.gallery.description}
          </p>
        </div>

        {/* Left / tall editorial photo */}
        <div className="col-span-1 self-center md:self-start md:col-span-5 md:col-start-1 md:row-start-2 md:mt-6 lg:mt-8 relative aspect-[4/4.4] md:aspect-[4/4.15] w-full overflow-hidden rounded-[6px] md:rounded-[8px] bg-[var(--surface)]">
          <Image
            src={DREAM_HOME_IMAGES.left.src}
            alt={DREAM_HOME_IMAGES.left.alt}
            fill
            quality={90}
            placeholder="blur"
            sizes="(max-width: 767px) 45vw, (max-width: 1024px) 42vw, 520px"
            className="object-cover"
          />
        </div>

        {/* Right column: stacked large portrait + smaller landscape photo */}
        <div className="col-span-1 flex flex-col gap-3 md:gap-6 lg:gap-8 md:col-span-7 md:col-start-6 md:row-start-1 md:row-span-2 md:pl-2 lg:pl-4">
          <div className="relative aspect-[1/1.08] md:aspect-[1/1.02] w-full overflow-hidden rounded-[6px] md:rounded-[8px] bg-[var(--surface)]">
            <Image
              src={DREAM_HOME_IMAGES.topRight.src}
              alt={DREAM_HOME_IMAGES.topRight.alt}
              fill
              quality={90}
              placeholder="blur"
              sizes="(max-width: 767px) 45vw, (max-width: 1024px) 55vw, 720px"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[16/10] w-[78%] md:w-[67%] overflow-hidden rounded-[6px] md:rounded-[8px] bg-[var(--surface)]">
            <Image
              src={DREAM_HOME_IMAGES.bottomRight.src}
              alt={DREAM_HOME_IMAGES.bottomRight.alt}
              fill
              quality={90}
              placeholder="blur"
              sizes="(max-width: 767px) 36vw, (max-width: 1024px) 38vw, 480px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
