import type { FeatureItem, FaqItem, FooterColumn, StatItem } from "./landing";

export type Locale = "en" | "nl";

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface LegalPageData {
  heading: string;
  lead: string;
  sections: {
    title: string;
    paragraphs: string[];
  }[];
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    menu: string;
    openMenuAria: string;
    closeMenuAria: string;
    contactUs: string;
    aboutUs: string;
    drawerLinks: { label: string; href: string }[];
    drawerTagline: string;
    drawerSubcopy: string;
    languageAria: string;
  };
  hero: {
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  intro: {
    headingLine1: string;
    headingLine2: string;
    description: string;
    stats: StatItem[];
  };
  features: FeatureItem[];
  gallery: {
    headingLine1: string;
    headingLine2: string;
    description: string;
  };
  faq: {
    headingLine1: string;
    headingLine2: string;
    subtitleLine1: string;
    subtitleLine2: string;
    items: FaqItem[];
  };
  contact: {
    headingLine1: string;
    headingLine2: string;
    description: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    propertyTypeLabel: string;
    propertyTypePlaceholder: string;
    submitButton: string;
    successTitle: string;
    successBody: string;
    resetButton: string;
  };
  aboutPage: {
    heading: string;
    lead: string;
    processHeading: string;
    steps: ProcessStep[];
    criteriaHeading: string;
    criteriaBody: string;
    cities: string[];
    ctaHeading: string;
    ctaBody: string;
    ctaButton: string;
  };
  contactPage: {
    deskHeading: string;
    officeLabel: string;
    officeValue: string;
    emailLabel: string;
    emailValue: string;
    phoneLabel: string;
    phoneValue: string;
    slaLabel: string;
    slaValue: string;
  };
  legalPages: {
    imprint: LegalPageData;
    privacy: LegalPageData;
    terms: LegalPageData;
  };
  footer: {
    taglineLine1: string;
    taglineLine2: string;
    columns: FooterColumn[];
    copyright: string;
    legalLinks: { label: string; href: string }[];
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: {
    meta: {
      title: "Huurbaken — Direct Buyer of Rented Property in Germany",
      description:
        "Huurbaken acquires tenanted homes and residential buildings across Germany directly from owners. Request a confidential valuation within 48 hours.",
    },
    nav: {
      menu: "Menu",
      openMenuAria: "Open navigation menu",
      closeMenuAria: "Close navigation menu",
      contactUs: "Contact Us",
      aboutUs: "About Us",
      drawerLinks: [
        { label: "Home", href: "/" },
        { label: "About & How It Works", href: "/about" },
        { label: "Property Showcase", href: "/#showcase" },
        { label: "Target Assets", href: "/#gallery" },
        { label: "FAQ", href: "/#faq" },
        { label: "Request an Offer", href: "/contact" },
        { label: "Imprint", href: "/imprint" },
      ],
      drawerTagline: "Direct buyer of rented real estate.",
      drawerSubcopy: "Homes and residential buildings across Germany.",
      languageAria: "Select language",
    },
    hero: {
      titleLine1: "Sell Your Rented Home",
      titleLine2: "Simply and Directly.",
      subtitle:
        "Own a tenanted home or building in Germany? Share a few details to receive a fair, direct offer from Huurbaken.",
      primaryCta: "Get an Offer",
      secondaryCta: "How It Works",
      imageAlt:
        "Modern timber-and-glass residential home with garden walkway acquired by Huurbaken",
    },
    intro: {
      headingLine1: "A Direct Buyer for",
      headingLine2: "Tenanted Real Estate",
      description:
        "Huurbaken acquires rented apartments, houses, and multi-family buildings across Germany using committed principal capital. You sell directly in as-is condition—without broker commissions, public listings, or financing contingencies.",
      stats: [
        { value: "48h", label: "Valuation Turnaround" },
        { value: "0%", label: "Agent Commission" },
        { value: "180+", label: "Properties Acquired" },
      ],
    },
    features: [
      {
        title: "Principal Capital, Zero Fees",
        description:
          "We purchase directly on our own balance sheet—eliminating brokerage commissions, protracted viewings, and third-party bank financing delays.",
      },
      {
        title: "Continuity for Every Tenant",
        description:
          "All existing residential leases transfer intact under German tenancy law. Your tenants keep their homes undisturbed while our team assumes ongoing management.",
      },
      {
        title: "Tailored, Discreet Closing",
        description:
          "From a single tenanted flat to entire apartment blocks in Berlin, Hamburg, Munich, or NRW—we align notary scheduling and handover dates to your timeline.",
      },
    ],
    gallery: {
      headingLine1: "Residential Assets",
      headingLine2: "We Acquire",
      description:
        "We focus on well-located rented homes, condominiums, and multi-family buildings across Germany—regardless of remaining lease duration or upcoming modernization needs.",
    },
    faq: {
      headingLine1: "Frequently Asked",
      headingLine2: "Questions",
      subtitleLine1: "Straightforward answers for owners",
      subtitleLine2: "considering a direct sale.",
      items: [
        {
          id: "how-it-works",
          question: "How does selling a rented property to Huurbaken work?",
          answer:
            "Share your contact details and property address in the form below. Our acquisitions team reviews the rental profile, delivers an initial valuation within 48 hours, and coordinates a clean notary closing if you choose to proceed.",
        },
        {
          id: "regions",
          question: "Which cities and regions in Germany do you acquire in?",
          answer:
            "Huurbaken buys tenanted homes and apartment buildings across Germany's primary metropolitan areas and growth corridors, including Berlin, Hamburg, Munich, Frankfurt, Cologne, Düsseldorf, and surrounding commuter belts.",
        },
        {
          id: "property-types",
          question: "What types of rented properties does Huurbaken buy?",
          answer:
            "We acquire rented condominiums, single-family rental homes, duplexes, and multi-family residential buildings—whether newly modernized or requiring future capital expenditure.",
        },
        {
          id: "tenants",
          question: "What happens to my current tenants after the sale?",
          answer:
            "Under German tenancy law, every existing lease agreement remains unchanged upon transfer. Your tenants remain in their homes under identical terms with zero disruption.",
        },
      ],
    },
    contact: {
      headingLine1: "Request a Confidential",
      headingLine2: "Property Valuation",
      description:
        "Share your details and property address below. Our acquisitions team will review your asset and follow up within 48 hours.",
      nameLabel: "Full Name",
      namePlaceholder: "Lukas Weber",
      contactLabel: "Email or Phone",
      contactPlaceholder: "lukas@example.de or +49 170 1234567",
      addressLabel: "Property Address",
      addressPlaceholder: "Torstraße 48, 10119 Berlin",
      propertyTypeLabel: "Property Type",
      propertyTypePlaceholder: "Rented home or 6-unit building",
      submitButton: "Request Valuation",
      successTitle: "Inquiry received",
      successBody:
        "Thank you. A Huurbaken acquisitions specialist will contact you within 48 hours to discuss your property.",
      resetButton: "Submit another property",
    },
    aboutPage: {
      heading: "Direct Acquisition, Built Around Owners",
      lead: "Huurbaken buys rented residential properties across Germany with committed principal capital—giving owners a discreet, reliable exit without disturbing existing tenants.",
      processHeading: "How Selling to Huurbaken Works",
      steps: [
        {
          step: "01",
          title: "Share Your Property Details",
          description:
            "Leave your name, contact details, and the property address in our short form. No formal dossier or floor plans are needed to start.",
        },
        {
          step: "02",
          title: "48-Hour Principal Valuation",
          description:
            "Our German acquisitions desk reviews current rental income, location fundamentals, and building condition to present a transparent direct offer.",
        },
        {
          step: "03",
          title: "Smooth Notary Closing",
          description:
            "Once terms are agreed, we coordinate directly with a local notary on your preferred timeline. Existing leases remain completely intact.",
        },
      ],
      criteriaHeading: "Target Markets & Asset Profile",
      criteriaBody:
        "We acquire rented single-family homes, condominiums, and multi-family apartment buildings in established German residential markets—even with long-term below-market leases or upcoming CapEx.",
      cities: [
        "Berlin & Brandenburg",
        "Hamburg",
        "Munich",
        "Frankfurt / Rhine-Main",
        "Cologne & Düsseldorf",
        "Leipzig & Dresden",
      ],
      ctaHeading: "Considering a Direct Sale?",
      ctaBody:
        "Leave your details and receive a no-obligation initial offer within 48 hours.",
      ctaButton: "Get an Offer",
    },
    contactPage: {
      deskHeading: "Direct Acquisition Desk",
      officeLabel: "Berlin Office (Test Data)",
      officeValue: "Friedrichstraße 114A, 10117 Berlin, Germany",
      emailLabel: "Acquisitions Email",
      emailValue: "acquisitions@huurbaken.de",
      phoneLabel: "Owner Desk Phone",
      phoneValue: "+49 30 0000 0000",
      slaLabel: "Response Time",
      slaValue: "Within 48 hours on business days",
    },
    legalPages: {
      imprint: {
        heading: "Imprint (Impressum)",
        lead: "Corporate and regulatory information for Huurbaken GmbH in Germany.",
        sections: [
          {
            title: "Company Details",
            paragraphs: [
              "Huurbaken GmbH (Fictional Assessment Entity)",
              "Friedrichstraße 114A, 10117 Berlin, Germany",
            ],
          },
          {
            title: "Contact & Representation",
            paragraphs: [
              "Email: acquisitions@huurbaken.de | Telephone: +49 30 0000 0000",
              "Managing Directors: Test Management Board | Commercial Register: Amtsgericht Charlottenburg (Test Data).",
            ],
          },
          {
            title: "Scope of Business",
            paragraphs: [
              "Direct principal acquisition and long-term residential holding of tenanted homes, apartments, and multi-family buildings across Germany.",
            ],
          },
        ],
      },
      privacy: {
        heading: "Privacy Policy",
        lead: "How Huurbaken handles property owner inquiries and valuation submissions.",
        sections: [
          {
            title: "1. Information You Provide",
            paragraphs: [
              "When you submit our valuation request form, we ask only for your name, preferred email or telephone contact, property address, and optional property type.",
              "We request minimal fields so you can initiate a confidential conversation without sharing sensitive tenant documents upfront.",
            ],
          },
          {
            title: "2. Purpose of Processing",
            paragraphs: [
              "Submitted details are used solely to prepare an initial property valuation and follow up with you regarding a direct acquisition.",
              "In this assessment environment, form entries stay strictly client-side in your browser session and are not shared with third-party advertising networks.",
            ],
          },
          {
            title: "3. Inquiries & Deletion",
            paragraphs: [
              "For questions regarding owner data handling or deletion requests, contact acquisitions@huurbaken.de.",
            ],
          },
        ],
      },
      terms: {
        heading: "Terms of Use",
        lead: "General conditions governing the use of the Huurbaken website and indicative valuations.",
        sections: [
          {
            title: "1. Non-Binding Indications",
            paragraphs: [
              "Metrics, indicative 48-hour valuation timelines, and overview materials presented on this website are for general informational purposes and do not constitute a binding offer to purchase real estate.",
            ],
          },
          {
            title: "2. Notarized Purchase Agreements",
            paragraphs: [
              "Under German real estate law, any property acquisition becomes legally binding only upon formal execution before a German notary.",
            ],
          },
          {
            title: "3. Intellectual Property",
            paragraphs: [
              "The Huurbaken name, logo files, and bilingual site copy are provided strictly for this assessment build.",
            ],
          },
        ],
      },
    },
    footer: {
      taglineLine1: "Direct buyer of rented",
      taglineLine2: "real estate in Germany.",
      columns: [
        {
          id: "company",
          title: "Company",
          links: [
            { label: "Home", href: "/" },
            { label: "About & Process", href: "/about" },
            { label: "FAQ", href: "/#faq" },
            { label: "Contact", href: "/contact" },
          ],
        },
        {
          id: "acquisitions",
          title: "Acquisitions",
          links: [
            { label: "Rented Homes", href: "/#gallery" },
            { label: "Apartment Buildings", href: "/#showcase" },
            { label: "Request Valuation", href: "/contact" },
          ],
        },
      ],
      copyright: "© 2026 Huurbaken GmbH. All rights reserved.",
      legalLinks: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "Imprint", href: "/imprint" },
      ],
    },
  },
  nl: {
    meta: {
      title: "Huurbaken — Directe Koper van Verhuurd Vastgoed in Duitsland",
      description:
        "Huurbaken koopt verhuurde woningen en gebouwen in heel Duitsland rechtstreeks van eigenaren. Vraag binnen 48 uur een vertrouwelijke waardebepaling aan.",
    },
    nav: {
      menu: "Menu",
      openMenuAria: "Navigatiemenu openen",
      closeMenuAria: "Navigatiemenu sluiten",
      contactUs: "Contact",
      aboutUs: "Over ons",
      drawerLinks: [
        { label: "Home", href: "/" },
        { label: "Over ons & Werkwijze", href: "/about" },
        { label: "Vastgoedoverzicht", href: "/#showcase" },
        { label: "Type Panden", href: "/#gallery" },
        { label: "Veelgestelde vragen", href: "/#faq" },
        { label: "Bod Aanvragen", href: "/contact" },
        { label: "Colofon", href: "/imprint" },
      ],
      drawerTagline: "Directe koper van verhuurd vastgoed.",
      drawerSubcopy: "Woningen en gebouwen in heel Duitsland.",
      languageAria: "Taal kiezen",
    },
    hero: {
      titleLine1: "Verhuurd Vastgoed",
      titleLine2: "Eenvoudig Verkocht.",
      subtitle:
        "Heeft u een verhuurde woning of gebouw in Duitsland? Deel kort uw gegevens en ontvang een eerlijk, rechtstreeks bod van Huurbaken.",
      primaryCta: "Ontvang een Bod",
      secondaryCta: "Hoe Het Werkt",
      imageAlt:
        "Moderne woning van hout en glas met tuinpad aangekocht door Huurbaken",
    },
    intro: {
      headingLine1: "Directe Overname van",
      headingLine2: "Verhuurd Vastgoed",
      description:
        "Huurbaken koopt verhuurde woningen, appartementen en meergezinswoningen in Duitsland met eigen kapitaal. U verkoopt rechtstreeks in de huidige staat—zonder makelaarskosten, openbare advertenties of financieringsvoorbehouden.",
      stats: [
        { value: "48u", label: "Eerste Waardering" },
        { value: "0%", label: "Makelaarscourtage" },
        { value: "180+", label: "Panden Aangekocht" },
      ],
    },
    features: [
      {
        title: "Eigen Kapitaal, Geen Courtage",
        description:
          "Wij kopen rechtstreeks voor eigen rekening—zonder makelaarskosten, eindeloze bezichtigingen of vertraging door bankfinanciering.",
      },
      {
        title: "Zekerheid voor Elke Huurder",
        description:
          "Alle bestaande huurovereenkomsten blijven onder het Duitse huurrecht volledig intact. Uw huurders wonen ongestoord door terwijl wij het beheer overnemen.",
      },
      {
        title: "Discrete Overdracht op Maat",
        description:
          "Van één verhuurd appartement tot complete wooncomplexen in Berlijn, Hamburg, München of NRW—wij stemmen de notariële overdracht volledig af op uw planning.",
      },
    ],
    gallery: {
      headingLine1: "Woningen en Complexen",
      headingLine2: "Die Wij Kopen",
      description:
        "Wij richten ons op verhuurde eengezinswoningen, appartementen en meergezinswoningen op sterke Duitse locaties—ongeacht de huidige huurtermijn of onderhoudsstatus.",
    },
    faq: {
      headingLine1: "Veelgestelde",
      headingLine2: "Vragen",
      subtitleLine1: "Heldere antwoorden voor eigenaren",
      subtitleLine2: "die directe verkoop overwegen.",
      items: [
        {
          id: "how-it-works",
          question:
            "Hoe werkt het verkopen van een verhuurde woning aan Huurbaken?",
          answer:
            "Deel uw contactgegevens en het adres van uw pand via het formulier hieronder. Ons aankoopteam beoordeelt de huursituatie, stuurt binnen 48 uur een eerste waardebepaling en regelt bij akkoord een vlotte notariële overdracht.",
        },
        {
          id: "regions",
          question:
            "In welke Duitse steden en regio's koopt Huurbaken vastgoed?",
          answer:
            "Huurbaken koopt verhuurde woningen en appartementencomplexen in Duitse grootstedelijke regio's, waaronder Berlijn, Hamburg, München, Frankfurt, Keulen, Düsseldorf en omliggende groeigebieden.",
        },
        {
          id: "property-types",
          question: "Welke soorten verhuurd vastgoed koopt Huurbaken aan?",
          answer:
            "Wij kopen verhuurde appartementen, eengezinswoningen, twee-onder-een-kapwoningen en meergezinswoningen—zowel gemoderniseerde panden als vastgoed met toekomstig onderhoud.",
        },
        {
          id: "tenants",
          question: "Wat gebeurt er met mijn huidige huurders na de verkoop?",
          answer:
            "Volgens het Duitse huurrecht gaan alle bestaande huurcontracten ongewijzigd over op Huurbaken. Uw huurders blijven onder precies dezelfde voorwaarden wonen.",
        },
      ],
    },
    contact: {
      headingLine1: "Vraag een Vrijblijvende",
      headingLine2: "Waardebepaling Aan",
      description:
        "Laat hieronder uw gegevens en het adres van uw pand achter. Ons aankoopteam neemt binnen 48 uur vertrouwelijk contact met u op.",
      nameLabel: "Volledige naam",
      namePlaceholder: "Lukas Weber",
      contactLabel: "E-mail of telefoonnummer",
      contactPlaceholder: "lukas@voorbeeld.de of +49 170 1234567",
      addressLabel: "Adres van het pand",
      addressPlaceholder: "Torstraße 48, 10119 Berlijn",
      propertyTypeLabel: "Type pand",
      propertyTypePlaceholder: "Verhuurde woning of meergezinswoning",
      submitButton: "Waardebepaling Aanvragen",
      successTitle: "Aanvraag ontvangen",
      successBody:
        "Bedankt. Een aankoopspecialist van Huurbaken neemt binnen 48 uur contact met u op om uw pand te bespreken.",
      resetButton: "Nog een pand aanmelden",
    },
    aboutPage: {
      heading: "Directe Aankoop, Afgestemd op Eigenaren",
      lead: "Huurbaken koopt verhuurd residentieel vastgoed in heel Duitsland met eigen kapitaal—voor een discrete, betrouwbare verkoop zonder overlast voor zittende huurders.",
      processHeading: "Hoe Verkopen aan Huurbaken Werkt",
      steps: [
        {
          step: "01",
          title: "Deel Uw Pandgegevens",
          description:
            "Laat uw naam, contactgegevens en het adres achter in ons korte formulier. Een compleet verkoopdossier is vooraf niet nodig.",
        },
        {
          step: "02",
          title: "Waardering Binnen 48 Uur",
          description:
            "Ons Duitse aankoopteam analyseert de huurstroom, locatie en staat van het pand en doet een transparant rechtstreeks bod.",
        },
        {
          step: "03",
          title: "Vlotte Notariële Overdracht",
          description:
            "Na akkoord stemmen wij de overdracht af met een lokale notaris volgens uw planning. Bestaande huurcontracten blijven volledig intact.",
        },
      ],
      criteriaHeading: "Doelregio's & Aankoopcriteria",
      criteriaBody:
        "Wij kopen verhuurde eengezinswoningen, appartementen en meergezinswoningen in sterke Duitse woonmarkten—ook bij langlopende huurcontracten of aankomend onderhoud.",
      cities: [
        "Berlijn & Brandenburg",
        "Hamburg",
        "München",
        "Frankfurt / Rijn-Main",
        "Keulen & Düsseldorf",
        "Leipzig & Dresden",
      ],
      ctaHeading: "Overweegt u Directe Verkoop?",
      ctaBody:
        "Laat uw gegevens achter en ontvang binnen 48 uur een vrijblijvend eerste voorstel.",
      ctaButton: "Ontvang een Bod",
    },
    contactPage: {
      deskHeading: "Aankoopdesk Duitsland",
      officeLabel: "Kantoor Berlijn (Testgegevens)",
      officeValue: "Friedrichstraße 114A, 10117 Berlijn, Duitsland",
      emailLabel: "E-mail Aankoopteam",
      emailValue: "acquisitions@huurbaken.de",
      phoneLabel: "Telefoon Eigenaren",
      phoneValue: "+49 30 0000 0000",
      slaLabel: "Reactietijd",
      slaValue: "Binnen 48 uur op werkdagen",
    },
    legalPages: {
      imprint: {
        heading: "Colofon (Impressum)",
        lead: "Bedrijfs- en contactgegevens van Huurbaken GmbH in Duitsland.",
        sections: [
          {
            title: "Bedrijfsgegevens",
            paragraphs: [
              "Huurbaken GmbH (Fictieve Assessment-Entiteit)",
              "Friedrichstraße 114A, 10117 Berlijn, Duitsland",
            ],
          },
          {
            title: "Contact & Directie",
            paragraphs: [
              "E-mail: acquisitions@huurbaken.de | Telefoon: +49 30 0000 0000",
              "Directie: Testdirectie | Handelsregister: Amtsgericht Charlottenburg (Testgegevens).",
            ],
          },
          {
            title: "Bedrijfsactiviteiten",
            paragraphs: [
              "Rechtstreekse aankoop en langetermijnbeheer van verhuurde woningen, appartementen en meergezinswoningen in heel Duitsland.",
            ],
          },
        ],
      },
      privacy: {
        heading: "Privacybeleid",
        lead: "Hoe Huurbaken omgaat met aanvragen van vastgoedeigenaren.",
        sections: [
          {
            title: "1. Gegevens Die U Deelt",
            paragraphs: [
              "Wanneer u ons formulier invult, vragen wij alleen naar uw naam, e-mailadres of telefoonnummer, het adres van het pand en optioneel het type pand.",
              "Wij houden het formulier bewust kort zodat u vertrouwelijk contact kunt leggen zonder vooraf huurcontracten te hoeven delen.",
            ],
          },
          {
            title: "2. Doel van de Verwerking",
            paragraphs: [
              "Uw gegevens worden uitsluitend gebruikt om een eerste waardering op te stellen en contact met u op te nemen over directe aankoop.",
              "In deze assessment-omgeving blijven ingevulde gegevens lokaal in uw browser en worden niet gedeeld met externe trackingpartijen.",
            ],
          },
          {
            title: "3. Vragen & Verwijdering",
            paragraphs: [
              "Voor vragen over privacy of verwijdering van gegevens kunt u mailen naar acquisitions@huurbaken.de.",
            ],
          },
        ],
      },
      terms: {
        heading: "Gebruiksvoorwaarden",
        lead: "Algemene voorwaarden voor het gebruik van de website en indicatieve waarderingen van Huurbaken.",
        sections: [
          {
            title: "1. Vrijblijvende Indicaties",
            paragraphs: [
              "Cijfers, richttijden van 48 uur en overige informatie op deze website zijn uitsluitend informatief en vormen geen bindend koopaanbod.",
            ],
          },
          {
            title: "2. Notariële Vastlegging",
            paragraphs: [
              "Onder het Duitse vastgoedrecht komt een koopovereenkomst pas rechtsgeldig tot stand na ondertekening bij een Duitse notaris.",
            ],
          },
          {
            title: "3. Intellectueel Eigendom",
            paragraphs: [
              "De naam Huurbaken, logobestanden en tweetalige teksten zijn specifiek samengesteld voor deze assessment-opdracht.",
            ],
          },
        ],
      },
    },
    footer: {
      taglineLine1: "Directe koper van verhuurd",
      taglineLine2: "vastgoed in Duitsland.",
      columns: [
        {
          id: "company",
          title: "Bedrijf",
          links: [
            { label: "Home", href: "/" },
            { label: "Over ons & Werkwijze", href: "/about" },
            { label: "Veelgestelde vragen", href: "/#faq" },
            { label: "Contact", href: "/contact" },
          ],
        },
        {
          id: "acquisitions",
          title: "Aankoop",
          links: [
            { label: "Verhuurde Woningen", href: "/#gallery" },
            { label: "Woongebouwen", href: "/#showcase" },
            { label: "Waardebepaling Aanvragen", href: "/contact" },
          ],
        },
      ],
      copyright: "© 2026 Huurbaken GmbH. Alle rechten voorbehouden.",
      legalLinks: [
        { label: "Privacybeleid", href: "/privacy" },
        { label: "Voorwaarden", href: "/terms" },
        { label: "Colofon", href: "/imprint" },
      ],
    },
  },
};
