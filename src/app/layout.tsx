import type { Metadata } from "next";
import { IBM_Plex_Sans, Manrope } from "next/font/google";
import { LocaleProvider } from "@/components/LocaleProvider";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://huurbaken.de";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Huurbaken — Direct Buyer of Rented Property in Germany",
  description:
    "Huurbaken acquires tenanted homes and residential buildings across Germany directly from owners. Request a confidential valuation within 48 hours.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Huurbaken",
    "Sell Rented Property",
    "Germany Real Estate Buyer",
    "Tenanted Homes",
    "Direct Property Acquisition",
  ],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Huurbaken — Direct Buyer of Rented Property in Germany",
    description:
      "We acquire tenanted homes and apartment buildings across Germany—directly from owners.",
    siteName: "Huurbaken",
    type: "website",
    locale: "en_US",
    alternateLocale: ["nl_NL"],
    images: [
      {
        url: "/hero.jpeg",
        width: 1920,
        height: 960,
        alt: "Modern residential property acquired by Huurbaken",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Huurbaken — Direct Buyer of Rented Property in Germany",
    description:
      "Own a tenanted home or building in Germany? Share a few details to receive a fair, direct offer from Huurbaken.",
    images: ["/hero.jpeg"],
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Huurbaken GmbH",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  description:
    "Direct principal buyer acquiring rented homes and residential buildings across Germany.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Friedrichstraße 114A",
    addressLocality: "Berlin",
    postalCode: "10117",
    addressCountry: "DE",
  },
  areaServed: {
    "@type": "Country",
    name: "Germany",
  },
  email: "acquisitions@huurbaken.de",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${ibmPlexSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)] flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA),
          }}
        />
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
