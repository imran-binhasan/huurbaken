import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { LegalPageContent } from "@/components/LegalPageContent";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Terms of Use — Huurbaken",
  description:
    "General terms governing the Huurbaken website and indicative property valuations.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar variant="solid" />
      <main className="flex-1">
        <LegalPageContent pageKey="terms" />
      </main>
      <Footer />
    </div>
  );
}
