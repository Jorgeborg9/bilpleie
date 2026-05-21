// Copy this file to create the next bilpleie demo, for example:
// src/data/businesses/acmeBilpleie.js
//
// The shared page layout lives in `src/components/BusinessPage.jsx`.
// The shared fallback images live in `src/data/businesses/bilpleieImageDefaults.js`.
// Leave image fields empty unless the business needs custom local images.

const bilpleieTemplate = {
  demoType: "bilpleie",
  slug: "new-demo-slug",
  path: "/bilpleie/new-demo-slug",
  aliases: [],
  seo: {
    title: "Business Name | Bilpleie i By",
    description: "Kort SEO-beskrivelse av bilpleiebedriften og tjenestene.",
  },
  navigation: {
    brandPrefix: "Business",
    brandAccent: "Bilpleie",
    // Optional logo override:
    // logo: {
    //   src: "/images/bilpleie/custom-logo.png",
    //   alt: "Business Bilpleie",
    // },
    links: [
      { label: "Tjenester", href: "#tjenester" },
      { label: "Priser", href: "#priser" },
      { label: "Anmeldelser", href: "#anmeldelser" },
      { label: "Kontakt", href: "#kontakt" },
    ],
    quoteLinkLabel: "Få pris og forslag",
    quoteLinkHref: "#kontakt",
    callLabel: "Ring 90 00 00 00",
    mobileCallLabel: "Ring 90 00 00 00",
  },
  business: {
    name: "Business Bilpleie",
    city: "Oslo",
    website: "https://example.com",
  },
  contact: {
    phoneDisplay: "90 00 00 00",
    phoneHref: "tel:+4790000000",
    locationDisplay: "Gate 1, 0000 By",
  },
  hero: {
    kicker: "BILPLEIE I BY",
    title: "Bilpleie med tydelige priser og synlige resultater",
    description: "Innvendig og utvendig vask, rens, polering og lakkbeskyttelse for kunder som vil ha en renere og mer velholdt bil.",
    primaryCtaText: "Få pris og forslag",
    secondaryCtaText: "Se tjenester",
    secondaryCtaHref: "#tjenester",
    highlights: ["Lokalt", "Raskt svar", "Tydelige priser"],
    disclaimer: "Uforpliktende henvendelse",
    // Optional custom image:
    // image: {
    //   src: "/images/bilpleie/custom-hero.jpg",
    //   alt: "Ren familiebil med blank lakk",
    // },
  },
  trustBadges: [
    { title: "Lokalt tilbud", icon: "star" },
    { title: "Rask respons", icon: "clock" },
    { title: "Tydelige priser", icon: "price" },
    { title: "Grundig arbeid", icon: "shield" },
  ],
  reviewsSection: {
    source: "Google",
    sourceLabel: "Google",
    heading: {
      kicker: "Anmeldelser",
      title: "Kunder merker forskjellen",
      description: "Korte, troverdige anmeldelser som bygger tillit til resultat og opplevelse.",
    },
    items: [
      {
        name: "Kunde 1",
        quote: "Kort anmeldelse om god service og godt resultat.",
      },
      {
        name: "Kunde 2",
        quote: "Kort anmeldelse om enkel prosess og tydelig pris.",
      },
      {
        name: "Kunde 3",
        quote: "Kort anmeldelse om synlig forskjell etter behandlingen.",
      },
    ],
  },
  servicesSection: {
    heading: {
      kicker: "Tjenester",
      title: "Velg behandlingen som passer bilen best",
      description: "Beskriv tjenestene enkelt og konkret, med fokus på hva kunden faktisk oppnår.",
    },
    cardCtaText: "Få pris og forslag",
    items: [
      {
        title: "Utvendig vask",
        price: "fra 599 kr",
        description: "Kort beskrivelse av nytte og resultat.",
      },
      {
        title: "Innvendig vask",
        price: "fra 899 kr",
        description: "Kort beskrivelse av nytte og resultat.",
      },
      {
        title: "Polering",
        price: "fra 2 490 kr",
        description: "Kort beskrivelse av nytte og resultat.",
      },
      {
        title: "Full pakke",
        price: "fra 3 490 kr",
        description: "Kort beskrivelse av nytte og resultat.",
      },
    ],
  },
  pricingSection: {
    heading: {
      kicker: "Priser",
      title: "Priser på vanlige behandlinger",
      description: "Et tydelig utvalg av priser som gjør det enklere å forstå nivået før kontakt.",
    },
    items: [
      {
        title: "Utvendig vask",
        price: "fra 599 kr",
        description: "Kort beskrivelse.",
      },
      {
        title: "Innvendig vask",
        price: "fra 899 kr",
        description: "Kort beskrivelse.",
      },
      {
        title: "Polering",
        price: "fra 2 490 kr",
      },
      {
        title: "Full pakke",
        price: "fra 3 490 kr",
      },
    ],
    note: "Prisene kan variere etter biltype og behov.",
  },
  whyChooseUsSection: {
    variant: "visual",
    // Optional custom image:
    // image: {
    //   src: "/images/bilpleie/custom-support.jpg",
    //   alt: "Ren bil klar for henting",
    // },
    heading: {
      kicker: "Hvorfor velge oss",
      title: "Tre eller fire grunner som reduserer tvil",
      description: "Denne delen skal gjøre det enklere å velge, med konkrete fordeler og lite fluff.",
    },
    items: [
      {
        title: "Tydelig prosess",
        description: "Forklar fordelen kort og konkret.",
        badge: "1",
      },
      {
        title: "Synlig resultat",
        description: "Forklar fordelen kort og konkret.",
        badge: "2",
      },
      {
        title: "Rask respons",
        description: "Forklar fordelen kort og konkret.",
        badge: "3",
      },
      {
        title: "Enkel levering",
        description: "Forklar fordelen kort og konkret.",
        badge: "4",
      },
    ],
  },
  gallerySection: {
    variant: "editorial",
    heading: {
      kicker: "Bilpleie",
      title: "Vis fram resultater og bilpleiearbeid",
      description: "Gallery-seksjonen bruker lokale standardbilder automatisk hvis du ikke oppgir egne.",
    },
    items: [
      {
        label: "Utvendig",
        title: "Renere finish og bedre helhetsinntrykk",
        // Optional custom image:
        // image: "/images/bilpleie/custom-gallery-1.jpg",
      },
      {
        label: "Innvendig",
        title: "Friskere kupé og renere flater",
      },
      {
        label: "Polering",
        title: "Mer glans og klarhet i lakken",
      },
      {
        label: "Detaljer",
        title: "Detaljer som løfter helhetsinntrykket",
      },
    ],
  },
  contactSection: {
    heading: {
      kicker: "Kontakt",
      title: "Få pris og forslag for bilen din",
      description: "Send en kort forespørsel eller ring direkte for å avklare behandling og prisnivå.",
    },
    phoneLabel: "Telefon",
    phoneDescription: "Raskeste vei til pris og bestilling",
    locationLabel: "Adresse",
    availabilityNote: "Skriv en kort tilgjengelighetsbeskjed her.",
    formNote: "Forklar kort hva kunden bør sende inn.",
    messagePlaceholder: "Hva ønsker du hjelp med?",
    submitLabel: "Få pris og forslag",
    disclaimer: "Uforpliktende henvendelse",
    submittedMessage: "Takk! Vi tar kontakt med forslag og pris.",
  },
};

export default bilpleieTemplate;
