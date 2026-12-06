"use client";

import { useState } from "react";
import { useLocale } from "./LocaleProvider";

export function FaqSection() {
  const { t } = useLocale();
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto w-full max-w-[1440px] px-5 pt-12 pb-20 sm:px-8 md:pt-16 md:pb-24 lg:px-[72px]"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8 items-start">
        <div className="lg:col-span-5">
          <h2
            id="faq-heading"
            className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--foreground)]"
          >
            {t.faq.headingLine1}
            <br />
            {t.faq.headingLine2}
          </h2>
          <p className="mt-4 text-[14px] leading-[1.65] text-[var(--muted)]">
            {t.faq.subtitleLine1}
            <br />
            {t.faq.subtitleLine2}
          </p>
        </div>

        <div className="space-y-4 lg:col-span-6 lg:col-start-7">
          {t.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-[10px] border bg-white transition-colors ${
                  isOpen
                    ? "border-[var(--accent)]/30"
                    : "border-[var(--border-subtle)]"
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4.5 sm:px-6 sm:py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] rounded-[10px] cursor-pointer"
                  >
                    <span className="font-display text-[15px] sm:text-[16px] font-medium leading-[1.45] text-[var(--foreground)]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-5 w-5 shrink-0 items-center justify-center text-[var(--accent)]"
                    >
                      {isOpen ? (
                        <svg width="12" height="2" viewBox="0 0 12 2" fill="none">
                          <path
                            d="M1 1H11"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      ) : (
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M6 1V11M1 6H11"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className={isOpen ? "px-5 pb-5 sm:px-6 sm:pb-5" : "hidden"}
                >
                  <p className="text-[13.5px] sm:text-[14px] leading-[1.68] text-[var(--muted)]">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
