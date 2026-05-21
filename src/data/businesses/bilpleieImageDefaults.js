const bilpleieDefaultImageConfig = {
  hero: {
    src: "/images/bilpleie/mercedes-grey-scaled.jpg",
    alt: "Ren sedan med blank lakk parkert i bymiljo",
  },
  gallery: [
    {
      src: "/images/bilpleie/263308.jpeg",
      alt: "Rod familiebil med ren lakk pa landevei",
    },
    {
      src: "/images/bilpleie/360_F_216725667_yUoZOraKR7FVLI1ThPWX1kMUQBSCxQzl.jpg",
      alt: "Gul kompaktbil parkert i bygate etter vask",
    },
    {
      src: "/images/bilpleie/bilpleie2.jpeg",
      alt: "Bilpleier torker panser med mikrofiberklut",
    },
    {
      src: "/images/bilpleie/bilpleie.jpg",
      alt: "Naerbilde av polering pa mork bil",
    },
    {
      src: "/images/bilpleie/Tesla.jpeg",
      alt: "Gra personbil med ren finish",
    },
    {
      src: "/images/bilpleie/4531836819_d9ebaa7b2e_o.jpg",
      alt: "Blank svart bilside etter polering",
    },
  ],
  service: {
    src: "/images/bilpleie/bilpleie2.jpeg",
    alt: "Bilpleier torker bil med mikrofiberklut",
  },
  support: {
    src: "/images/bilpleie/Tesla.jpeg",
    alt: "Ren gra personbil klar etter bilpleie",
  },
  background: {
    src: "/images/bilpleie/mercedes-grey-scaled.jpg",
    alt: "Ren sedan med blank lakk i bymiljo",
  },
};

function resolveGalleryItems(items = []) {
  return items.map((item, index) => {
    const fallback = bilpleieDefaultImageConfig.gallery[index % bilpleieDefaultImageConfig.gallery.length];

    return {
      ...item,
      image: item.image ?? fallback.src,
      imageAlt: item.imageAlt ?? fallback.alt,
    };
  });
}

export function withBilpleieDefaultImages(business) {
  return {
    ...business,
    demoType: business.demoType ?? "bilpleie",
    hero: {
      ...business.hero,
      image: {
        ...bilpleieDefaultImageConfig.hero,
        ...(business.hero?.image ?? {}),
      },
    },
    gallerySection: business.gallerySection
      ? {
          ...business.gallerySection,
          items: resolveGalleryItems(business.gallerySection.items),
        }
      : business.gallerySection,
    whyChooseUsSection: business.whyChooseUsSection
      ? {
          ...business.whyChooseUsSection,
          image: {
            ...bilpleieDefaultImageConfig.support,
            ...(business.whyChooseUsSection.image ?? {}),
          },
        }
      : business.whyChooseUsSection,
    sharedDefaultImages: {
      ...bilpleieDefaultImageConfig,
    },
  };
}

export default bilpleieDefaultImageConfig;
