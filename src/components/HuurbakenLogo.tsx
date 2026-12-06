import Image from "next/image";
import Link from "next/link";

interface HuurbakenLogoProps {
  variant?: "light" | "dark";
  preload?: boolean;
  className?: string;
}

/**
 * Official Huurbaken wordmark rendered from /public/logo.svg.
 */
export function HuurbakenLogo({
  variant = "light",
  preload = false,
  className = "",
}: HuurbakenLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Huurbaken Home"
      className={`inline-flex items-center select-none rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 ${
        variant === "light"
          ? "focus-visible:outline-white"
          : "focus-visible:outline-[var(--accent)]"
      } ${className}`}
    >
      <Image
        src="/logo.svg"
        alt="Huurbaken"
        width={147}
        height={30}
        preload={preload}
        className={`h-[24px] sm:h-[26px] w-auto ${
          variant === "light" ? "brightness-0 invert" : ""
        }`}
      />
    </Link>
  );
}
