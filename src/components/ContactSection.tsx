"use client";

import { useState, type FormEvent } from "react";
import { useLocale } from "./LocaleProvider";

interface ContactSectionProps {
  asPageHeading?: boolean;
}

export function ContactSection({ asPageHeading = false }: ContactSectionProps) {
  const { t } = useLocale();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [address, setAddress] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !contact.trim() || !address.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setContact("");
    setAddress("");
    setPropertyType("");
    setSubmitted(false);
  };

  const HeadingTag = asPageHeading ? "h1" : "h2";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={`mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[72px] ${
        asPageHeading
          ? "pt-12 pb-12 md:pt-20 md:pb-16"
          : "pt-4 pb-20 md:pt-8 md:pb-28"
      }`}
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8 items-start">
        <div className="lg:col-span-5">
          <HeadingTag
            id="contact-heading"
            className="font-display text-balance text-[30px] sm:text-[36px] lg:text-[40px] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--foreground)]"
          >
            {t.contact.headingLine1}
            <br />
            {t.contact.headingLine2}
          </HeadingTag>
          <p className="mt-4 max-w-[420px] text-[14px] sm:text-[15px] leading-[1.68] text-[var(--muted)]">
            {t.contact.description}
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-[12px] border border-[var(--accent)]/25 bg-[var(--surface)] p-6 sm:p-8"
            >
              <h3 className="font-display text-[18px] font-medium text-[var(--accent)]">
                {t.contact.successTitle}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[var(--muted)]">
                {t.contact.successBody}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] cursor-pointer"
              >
                {t.contact.resetButton}
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-[12px] border border-[var(--border-subtle)] bg-white p-6 sm:p-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="owner-name"
                  className="block text-[13.5px] font-medium text-[var(--foreground)]"
                >
                  {t.contact.nameLabel}
                </label>
                <input
                  id="owner-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.namePlaceholder}
                  className="mt-2 w-full rounded-[8px] border border-[var(--border-subtle)] bg-white px-4 py-3 text-[14px] text-[var(--foreground)] placeholder:text-[#98968F] focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/20 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="owner-contact"
                  className="block text-[13.5px] font-medium text-[var(--foreground)]"
                >
                  {t.contact.contactLabel}
                </label>
                <input
                  id="owner-contact"
                  name="contact"
                  type="text"
                  autoComplete="email"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={t.contact.contactPlaceholder}
                  className="mt-2 w-full rounded-[8px] border border-[var(--border-subtle)] bg-white px-4 py-3 text-[14px] text-[var(--foreground)] placeholder:text-[#98968F] focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/20 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
                <div>
                  <label
                    htmlFor="owner-address"
                    className="block text-[13.5px] font-medium text-[var(--foreground)]"
                  >
                    {t.contact.addressLabel}
                  </label>
                  <input
                    id="owner-address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={t.contact.addressPlaceholder}
                    className="mt-2 w-full rounded-[8px] border border-[var(--border-subtle)] bg-white px-4 py-3 text-[14px] text-[var(--foreground)] placeholder:text-[#98968F] focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="owner-property-type"
                    className="block text-[13.5px] font-medium text-[var(--foreground)]"
                  >
                    {t.contact.propertyTypeLabel}
                  </label>
                  <input
                    id="owner-property-type"
                    name="propertyType"
                    type="text"
                    autoComplete="off"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    placeholder={t.contact.propertyTypePlaceholder}
                    className="mt-2 w-full rounded-[8px] border border-[var(--border-subtle)] bg-white px-4 py-3 text-[14px] text-[var(--foreground)] placeholder:text-[#98968F] focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/20 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] cursor-pointer"
              >
                {t.contact.submitButton}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
