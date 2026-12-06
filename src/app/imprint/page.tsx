import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { LegalPageContent } from "@/components/LegalPageContent";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Imprint — Huurbaken",
  description:
    "Corporate and regulatory imprint (Impressum) for Huurbaken GmbH.",
};

export default function ImprintPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar variant="solid" />
      <main className="flex-1">
        <LegalPageContent pageKey="imprint" />
      </main>
      <Footer />
    </div>
  );
}
