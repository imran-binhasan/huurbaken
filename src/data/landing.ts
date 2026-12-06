import type { StaticImageData } from "next/image";

import galleryDiningArt from "@/assets/images/gallery-dining-art.jpg";
import galleryLivingStairs from "@/assets/images/gallery-living-stairs.jpg";
import gallerySofaTerracotta from "@/assets/images/gallery-sofa-terracotta.jpg";
import interiorBathMinimal from "@/assets/images/interior-bath-minimal.jpg";
import interiorBathWindow from "@/assets/images/interior-bath-window.jpg";
import interiorBedroom from "@/assets/images/interior-bedroom.jpg";
import interiorLivingWood from "@/assets/images/interior-living-wood.jpg";

export interface StatItem {
  value: string;
  label: string;
}

export interface ShowcaseSlide {
  id: string;
  src: StaticImageData;
  alt: string;
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FooterColumn {
  id: "company" | "acquisitions";
  title: string;
  links: { label: string; href: string }[];
}

export const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: "living-wood",
    src: interiorLivingWood,
    alt: "Rented residential living space with wood slat paneling and warm lighting",
  },
  {
    id: "bath-window",
    src: interiorBathWindow,
    alt: "Modernized bathroom inside an acquired German residential apartment",
  },
  {
    id: "bedroom",
    src: interiorBedroom,
    alt: "Bright tenanted bedroom with tall windows and contemporary finishes",
  },
  {
    id: "bath-minimal",
    src: interiorBathMinimal,
    alt: "Updated bath suite in a multi-family residential building",
  },
];

export const DREAM_HOME_IMAGES = {
  left: {
    src: galleryDiningArt,
    alt: "Well-maintained dining and lounge area inside a rented apartment",
  },
  topRight: {
    src: gallerySofaTerracotta,
    alt: "Sunlit rented apartment living room overlooking green gardens",
  },
  bottomRight: {
    src: galleryLivingStairs,
    alt: "Multi-level residential interior acquired directly from its owner",
  },
} as const;
