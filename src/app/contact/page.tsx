import type { Metadata } from "next";
import { ContactPageContent } from "@/components/ContactPageContent";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Request a Valuation — Huurbaken",
  description:
    "Leave your details and property address to receive a confidential direct offer from Huurbaken within 48 hours.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar variant="solid" />
      <main className="flex-1">
        <ContactPageContent />
      </main>
      <Footer />
    </div>
  );
}
