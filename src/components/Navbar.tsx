"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HuurbakenLogo } from "./HuurbakenLogo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLocale } from "./LocaleProvider";

interface NavbarProps {
  variant?: "hero" | "solid";
}

export function Navbar({ variant = "hero" }: NavbarProps) {
  const { t } = useLocale();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isSolid = variant === "solid";

  useEffect(() => {
    if (!menuOpen) return;

    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const menuButton = (
    <button
      type="button"
      onClick={() => setMenuOpen(true)}
      aria-label={`${t.nav.menu} — ${t.nav.openMenuAria}`}
      aria-expanded={menuOpen}
      aria-controls="huurbaken-drawer"
      className={`inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 md:px-5 md:py-2.5 text-[13px] md:text-[14px] font-medium text-[var(--foreground)] shadow-xs transition-transform duration-150 hover:scale-[1.02] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ${
        isSolid
          ? "border border-[var(--border-subtle)] focus-visible:outline-[var(--accent)]"
          : "focus-visible:outline-white"
      }`}
    >
      <svg
        aria-hidden="true"
        width="16"
        height="12"
        viewBox="0 0 16 12"
        fill="none"
        className="shrink-0"
      >
        <path
          d="M1 1.5H15M1 6H15M1 10.5H15"
          stroke="#1B1B1B"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span>{t.nav.menu}</span>
    </button>
  );

  const navLinkClass = (href: string) => {
    const isActive = pathname === href;
    if (isSolid) {
      return `whitespace-nowrap rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
        isActive
          ? "font-medium text-[var(--accent)] underline underline-offset-8 decoration-[1.5px]"
          : "text-[var(--muted)] hover:text-[var(--foreground)]"
      }`;
    }
    return `whitespace-nowrap rounded-sm transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
      isActive
        ? "font-medium text-white underline underline-offset-8 decoration-[1.5px]"
        : "text-white/95 hover:opacity-75"
    }`;
  };

  return (
    <>
      <div
        className={
          isSolid
            ? "w-full border-b border-[var(--border-subtle)] bg-white"
            : "w-full"
        }
      >
        <header
          className={`relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[72px] ${
            isSolid ? "py-5 lg:py-6" : "pt-6 lg:pt-9"
          }`}
        >
          {/* Mobile header: logo left, Language switcher + Menu pill right */}
          <div className="flex items-center justify-between gap-2 md:hidden">
            <HuurbakenLogo variant={isSolid ? "dark" : "light"} preload />
            <div className="flex items-center gap-2">
              <LanguageSwitcher bordered={isSolid} />
              {menuButton}
            </div>
          </div>

          {/* Desktop header: Menu pill left, centered logo, nav links + Language switcher right */}
          <div className="hidden md:grid md:grid-cols-3 md:items-center">
            <div className="justify-self-start">{menuButton}</div>
            <div className="justify-self-center">
              <HuurbakenLogo variant={isSolid ? "dark" : "light"} preload />
            </div>
            <nav
              aria-label="Primary navigation"
              className="flex items-center justify-end gap-6 lg:gap-8 text-[14px] font-normal"
            >
              <Link
                href="/contact"
                aria-current={pathname === "/contact" ? "page" : undefined}
                className={navLinkClass("/contact")}
              >
                {t.nav.contactUs}
              </Link>
              <Link
                href="/about"
                aria-current={pathname === "/about" ? "page" : undefined}
                className={navLinkClass("/about")}
              >
                {t.nav.aboutUs}
              </Link>
              <LanguageSwitcher bordered={isSolid} />
            </nav>
          </div>
        </header>
      </div>

      {/* Slide-over Navigation Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
        >
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity"
            onClick={() => setMenuOpen(false)}
          />
          <aside
            id="huurbaken-drawer"
            className="relative z-10 flex h-full w-full max-w-[340px] flex-col justify-between bg-white px-7 py-8 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-8 border-b border-[var(--border-subtle)]">
                <span id="drawer-title">
                  <HuurbakenLogo variant="dark" />
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={t.nav.closeMenuAria}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] cursor-pointer"
                >
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                  >
                    <path
                      d="M1 1L13 13M13 1L1 13"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              <nav aria-label="Drawer navigation" className="mt-8">
                <ul className="space-y-4">
                  {t.nav.drawerLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={pathname === item.href ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={`font-display block py-1.5 text-[18px] font-medium transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded-sm ${
                          pathname === item.href
                            ? "text-[var(--accent)]"
                            : "text-[var(--foreground)]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-6">
              <p className="text-[13px] leading-[1.6] text-[var(--muted)]">
                {t.nav.drawerTagline}
              </p>
              <p className="mt-1 text-[12px] text-[var(--muted)]/80">
                {t.nav.drawerSubcopy}
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
