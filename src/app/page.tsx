import { ContactSection } from "@/components/ContactSection";
import { DreamHomeGallery } from "@/components/DreamHomeGallery";
import { FaqSection } from "@/components/FaqSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { InteriorCarousel } from "@/components/InteriorCarousel";
import { IntroSection } from "@/components/IntroSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <HeroSection />
        <InteriorCarousel bottom={<FeaturesSection />}>
          <IntroSection />
        </InteriorCarousel>
        <DreamHomeGallery />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
