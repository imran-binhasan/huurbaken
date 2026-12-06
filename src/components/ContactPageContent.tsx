"use client";

import { ContactSection } from "./ContactSection";
import { useLocale } from "./LocaleProvider";

export function ContactPageContent() {
  const { t } = useLocale();

  const deskDetails = [
    { label: t.contactPage.officeLabel, value: t.contactPage.officeValue },
    { label: t.contactPage.emailLabel, value: t.contactPage.emailValue },
    { label: t.contactPage.phoneLabel, value: t.contactPage.phoneValue },
    { label: t.contactPage.slaLabel, value: t.contactPage.slaValue },
  ];

  return (
    <div>
      <ContactSection asPageHeading />

      <section
        aria-labelledby="desk-heading"
        className="mx-auto w-full max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-[72px]"
      >
        <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-6 sm:p-8">
          <h2
            id="desk-heading"
            className="font-display text-[18px] sm:text-[20px] font-medium text-[var(--foreground)]"
          >
            {t.contactPage.deskHeading}
          </h2>
          <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {deskDetails.map((item) => (
              <div key={item.label}>
                <dt className="text-[12.5px] font-medium text-[var(--muted)]">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-[14px] sm:text-[14.5px] font-medium text-[var(--foreground)]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
