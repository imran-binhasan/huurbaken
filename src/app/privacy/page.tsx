import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { LegalPageContent } from "@/components/LegalPageContent";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Privacy Policy — Huurbaken",
  description:
    "How Huurbaken GmbH handles property owner inquiries and valuation submissions.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar variant="solid" />
      <main className="flex-1">
        <LegalPageContent pageKey="privacy" />
      </main>
      <Footer />
    </div>
  );
}
