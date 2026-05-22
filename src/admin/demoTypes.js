import bilpleieTemplate from "../data/businesses/bilpleieTemplate";
import { withBilpleieDefaultImages } from "../data/businesses/bilpleieImageDefaults";
import { compactObject, serializeModule, slugify, toEmailHref, toModuleIdentifier, toPhoneHref } from "./utils";

function createEmptyService() {
  return { title: "", price: "", description: "" };
}

function createEmptyPrice() {
  return { title: "", price: "", description: "" };
}

function createEmptyReview() {
  return { name: "", quote: "" };
}

function createEmptyScreenshotGroup() {
  return [];
}

function getReviewSourceLabel(reviewSource) {
  const labels = {
    Google: "Google",
    Facebook: "Facebook",
    Trustpilot: "Trustpilot",
    Tripadvisor: "Tripadvisor",
    Custom: "kundeanmeldelser",
  };

  return labels[reviewSource] ?? "kundeanmeldelser";
}

function splitBrandName(name) {
  const normalized = (name ?? "").trim();
  if (!normalized) {
    return {
      brandPrefix: "",
      brandAccent: "Bilpleie",
    };
  }

  if (normalized.toLowerCase().endsWith(" bilpleie")) {
    return {
      brandPrefix: normalized.slice(0, -" bilpleie".length),
      brandAccent: "Bilpleie",
    };
  }

  return {
    brandPrefix: normalized,
    brandAccent: "Bilpleie",
  };
}

function formatReviewSummary(reviewSource, googleRating, reviewCount) {
  const resolvedSource = reviewSource || "Google";
  const sourceLabel = getReviewSourceLabel(resolvedSource);
  const prefix = resolvedSource === "Google" ? "Google rating" : `Fra ${sourceLabel}`;

  if (!googleRating && !reviewCount) {
    return resolvedSource === "Custom" ? undefined : prefix;
  }

  if (googleRating && reviewCount) {
    return `${googleRating} ★ ${prefix} basert på ${reviewCount} anmeldelser`;
  }

  if (googleRating) {
    return `${googleRating} ★ ${prefix}`;
  }

  return `${prefix} basert på ${reviewCount} anmeldelser`;
}

function normalizeRowItems(items = []) {
  if (!Array.isArray(items)) {
    return [];
  }

  return items.filter((item) => item && typeof item === "object" && Object.values(item).some((value) => `${value ?? ""}`.trim() !== ""));
}

function createBilpleieDraft() {
  return {
    demoType: "bilpleie",
    businessName: "",
    slug: "",
    city: "",
    area: "",
    phone: "",
    email: "",
    address: "",
    website: "",
    facebook: "",
    googleRating: "",
    reviewCount: "",
    reviewSource: "Google",
    logoPath: "",
    logoUpload: null,
    heroImagePath: "",
    heroImageUpload: null,
    heroHeadline: "",
    heroSubtext: "",
    heroKicker: "",
    services: [createEmptyService()],
    prices: [createEmptyPrice()],
    reviews: [createEmptyReview()],
    internalNotes: "",
    screenshots: {
      reviews: createEmptyScreenshotGroup(),
      prices: createEmptyScreenshotGroup(),
      website: createEmptyScreenshotGroup(),
      contact: createEmptyScreenshotGroup(),
    },
  };
}

function buildBilpleieBusinessData(draft) {
  const slug = slugify(draft.slug || draft.businessName);
  const path = slug ? `/bilpleie/${slug}` : "/bilpleie/";
  const businessName = draft.businessName.trim();
  const cityOrArea = draft.area.trim() || draft.city.trim();
  const { brandPrefix, brandAccent } = splitBrandName(businessName);
  const services = normalizeRowItems(draft.services);
  const prices = normalizeRowItems(draft.prices);
  const reviews = normalizeRowItems(draft.reviews);
  const reviewSource = draft.reviewSource || "Google";
  const reviewSummary = formatReviewSummary(reviewSource, draft.googleRating.trim(), draft.reviewCount.trim());
  const seoTitle = businessName && cityOrArea ? `${businessName} | Bilpleie i ${cityOrArea}` : businessName || "Bilpleie demo";
  const seoDescription = draft.heroSubtext.trim();
  const contactLocation = draft.address.trim() || cityOrArea;
  const phoneDisplay = draft.phone.trim();
  const emailDisplay = draft.email.trim();
  const primaryContactLabel = phoneDisplay || emailDisplay;
  const primaryContactHref = phoneDisplay ? toPhoneHref(phoneDisplay) : toEmailHref(emailDisplay);
  const hasPhone = Boolean(phoneDisplay);
  const logoSrc = draft.logoUpload?.publicPath || draft.logoPath.trim();
  const heroImageSrc = draft.heroImageUpload?.publicPath || draft.heroImagePath.trim();

  const template = structuredClone(bilpleieTemplate);
  const serviceItems = services.length ? services : template.servicesSection.items;
  const pricingItems = prices.length ? prices : template.pricingSection.items;
  const reviewItems = reviews.length ? reviews : template.reviewsSection.items;

  const businessData = {
    ...template,
    demoType: "bilpleie",
    slug,
    path,
    aliases: [],
    seo: {
      title: seoTitle,
      description: seoDescription,
    },
    navigation: {
      ...template.navigation,
      brandPrefix,
      brandAccent,
      quoteLinkLabel: template.navigation.quoteLinkLabel,
      quoteLinkHref: template.navigation.quoteLinkHref,
      callLabel: hasPhone ? `Ring ${phoneDisplay}` : emailDisplay ? "Send e-post" : "",
      mobileCallLabel: hasPhone ? `Ring ${phoneDisplay}` : emailDisplay ? "Send e-post" : "",
      ...(logoSrc
        ? {
            logo: {
              src: logoSrc,
              alt: businessName || "Bilpleie logo",
            },
          }
        : {}),
    },
    business: {
      name: businessName,
      city: cityOrArea,
      website: draft.website.trim(),
    },
    contact: {
      phoneDisplay: primaryContactLabel,
      phoneHref: primaryContactHref,
      locationDisplay: contactLocation,
    },
    hero: {
      ...template.hero,
      kicker: draft.heroKicker.trim() || template.hero.kicker,
      title: draft.heroHeadline.trim(),
      description: draft.heroSubtext.trim(),
      highlights: [cityOrArea, phoneDisplay ? "Rask kontakt" : "", draft.googleRating.trim() ? `${draft.googleRating.trim()} ★` : ""].filter(Boolean),
      ...(heroImageSrc
        ? {
            image: {
              src: heroImageSrc,
              alt: businessName ? `${businessName} hero-bilde` : "Bilpleie hero-bilde",
            },
          }
        : {}),
    },
    reviewsSection: {
      ...template.reviewsSection,
      source: reviewSource,
      sourceLabel: getReviewSourceLabel(reviewSource),
      summary: reviewSummary,
      items: reviewItems,
    },
    servicesSection: {
      ...template.servicesSection,
      items: serviceItems,
    },
    pricingSection: {
      ...template.pricingSection,
      items: pricingItems,
    },
    whyChooseUsSection: template.whyChooseUsSection,
    gallerySection: template.gallerySection,
    contactSection: {
      ...template.contactSection,
      availabilityNote: cityOrArea ? `${businessName || "Denne aktoren"} holder til i ${cityOrArea}.` : template.contactSection.availabilityNote,
      formNote: draft.email.trim()
        ? `Kunden kan folges opp pa ${draft.email.trim()} eller telefon.`
        : template.contactSection.formNote,
      phoneLabel: hasPhone ? template.contactSection.phoneLabel : "E-post",
      phoneDescription: hasPhone ? template.contactSection.phoneDescription : "Raskeste vei til kontakt",
    },
  };

  return compactObject(businessData);
}

function validateBilpleieDraft(draft) {
  const messages = [];

  if (!draft.businessName.trim()) {
    messages.push("Mangler bedriftsnavn.");
  }

  if (!slugify(draft.slug || draft.businessName)) {
    messages.push("Mangler gyldig slug.");
  }

  if (!draft.city.trim() && !draft.area.trim()) {
    messages.push("Mangler by eller omrade.");
  }

  if (!draft.phone.trim() && !draft.email.trim()) {
    messages.push("Mangler telefon eller e-post.");
  }

  return messages;
}

function createBilpleieOutput(draft) {
  const data = buildBilpleieBusinessData(draft);
  const variableName = toModuleIdentifier(data.slug || draft.businessName, "newBilpleieDemo");
  const moduleCode = serializeModule(variableName, data);

  return {
    variableName,
    fileName: `${data.slug || "new-demo"}.js`,
    moduleCode,
    importCode: `import ${variableName} from "./${data.slug || "new-demo"}";`,
    registerCode: `withBilpleieDefaultImages(${variableName})`,
    data,
  };
}

export const demoTypeRegistry = {
  bilpleie: {
    id: "bilpleie",
    label: "Bilpleie",
    routePrefix: "/bilpleie/",
    createDraft: createBilpleieDraft,
    validateDraft: validateBilpleieDraft,
    buildPreviewData: (draft) => withBilpleieDefaultImages(buildBilpleieBusinessData(draft)),
    createOutput: createBilpleieOutput,
    createEmptyService,
    createEmptyPrice,
    createEmptyReview,
  },
};

export const supportedDemoTypes = Object.values(demoTypeRegistry).map(({ id, label }) => ({ id, label }));
