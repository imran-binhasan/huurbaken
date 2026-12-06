import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "About & How It Works — Huurbaken",
  description:
    "Learn how Huurbaken buys rented apartments, homes, and residential buildings directly from owners across Germany.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar variant="solid" />
      <main className="flex-1">
        <AboutContent />
      </main>
      <Footer />
    </div>
  );
}
