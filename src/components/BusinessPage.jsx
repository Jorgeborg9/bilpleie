import { useEffect, useMemo, useRef, useState } from "react";

const trustBadgeIcons = {
  star: (
    <path
      d="M12 17.75 5.83 21l1.18-6.88L2 9.24l6.91-1L12 2l3.09 6.24 6.91 1-5.01 4.88L18.17 21z"
      fill="currentColor"
    />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7.8v4.6l3 1.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  price: (
    <>
      <path d="M5 7.5h14M5 12h14M5 16.5h9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="18" cy="16.5" r="2.25" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v5c0 4.64-3.18 8.84-7 10-3.82-1.16-7-5.36-7-10V6z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="m9.5 12 1.8 1.8 3.7-4.1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" fill="none">
      {trustBadgeIcons[name] ?? trustBadgeIcons.star}
    </svg>
  );
}

function SectionHeading({ kicker, title, description, align = "left", invert = false }) {
  const alignClass = align === "center" ? "mx-auto text-center" : "";
  const titleClass = invert ? "text-white" : "text-[var(--color-copy)]";
  const descriptionClass = invert ? "text-white/70" : "text-[var(--color-copy-muted)]";

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      <span className="section-kicker">{kicker}</span>
      <h2 className={`font-[var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl ${titleClass}`}>
        {title}
      </h2>
      <p className={`mt-4 text-base leading-7 sm:text-lg ${descriptionClass}`}>{description}</p>
    </div>
  );
}

function Button({ href, children, variant = "primary" }) {
  const className = variant === "primary" ? "btn-primary" : "btn-secondary";
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

function ServiceCard({ title, description, ctaText }) {
  return (
    <article className="card-hover panel relative overflow-hidden p-7">
      <div className="absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/65 to-transparent" />
      <h3 className="text-2xl font-bold text-[var(--color-copy)]">{title}</h3>
      <p className="mt-4 text-[15px] leading-7 text-[var(--color-copy-muted)]">{description}</p>
      <a
        href="#kontakt"
        className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--color-copy)] transition duration-300 hover:text-[var(--color-accent)]"
      >
        {ctaText}
        <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}

function TestimonialCard({ name, quote, source, horizontal }) {
  const [expanded, setExpanded] = useState(false);
  const safeQuote = typeof quote === "string" ? quote.trim() : "";
  const safeName = typeof name === "string" && name.trim() ? name.trim() : "Kunde";
  const safeSource = typeof source === "string" ? source.trim() : "";

  if (!safeQuote) {
    console.warn("BusinessPage received a testimonial without usable quote text.", { name, quote, source });
    return null;
  }

  const isLongReview = safeQuote.length > 180;

  return (
    <article
      className={`review-rail-card panel flex flex-col p-5 ${horizontal ? "w-[min(82vw,24rem)] shrink-0 snap-start sm:w-[22rem] lg:w-[24rem]" : "w-full"}`}
    >
      <div className="flex gap-1 text-[var(--color-accent)]" aria-label="5 av 5 stjerner">
        {Array.from({ length: 5 }).map((_, index) => (
          <svg key={index} viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current sm:h-5 sm:w-5">
            <path d="M12 17.75 5.83 21l1.18-6.88L2 9.24l6.91-1L12 2l3.09 6.24 6.91 1-5.01 4.88L18.17 21z" />
          </svg>
        ))}
      </div>
      <p className={`${expanded ? "" : "review-clamp-compact"} mt-3 text-[15px] leading-6 text-[var(--color-copy)]`}>“{safeQuote}”</p>
      {isLongReview ? (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="mt-3 w-fit text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-accent)] transition duration-300 hover:text-[var(--color-copy)]"
        >
          {expanded ? "Vis mindre" : "Les mer"}
        </button>
      ) : null}
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-copy-muted)]">{safeName}</p>
        {safeSource ? (
          <span className="rounded-full border border-black/6 bg-[var(--color-soft)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--color-copy-muted)]">
            Fra {safeSource}
          </span>
        ) : null}
      </div>
    </article>
  );
}

function PricingRow({ title, price, description }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-[1.5rem] border border-black/6 bg-white/70 p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 pr-4">
          <h3 className="text-base font-bold leading-6 text-[var(--color-copy)] sm:text-lg">{title}</h3>
          {description ? <p className="mt-2 text-sm leading-5 text-[var(--color-copy-muted)]">{description}</p> : null}
        </div>
        <div className="shrink-0 pt-0.5 text-right text-sm font-bold text-[var(--color-accent)] sm:text-base">
          {price}
        </div>
      </div>
    </article>
  );
}

function safeArray(items, label) {
  if (Array.isArray(items)) {
    return items;
  }

  if (items !== undefined) {
    console.warn(`BusinessPage expected an array for ${label}, but received`, items);
  }

  return [];
}

export default function BusinessPage({ business }) {
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const reviewsRailRef = useRef(null);

  const navigationCallLabel = useMemo(
    () => business.navigation.callLabel ?? `Ring ${business.contact.phoneDisplay}`,
    [business.contact.phoneDisplay, business.navigation.callLabel],
  );
  const navigationLinks = safeArray(business.navigation.links, "navigation.links");
  const heroSecondaryCtaHref = business.hero.secondaryCtaHref ?? "#tjenester";
  const brandLogo = business.navigation.logo;
  const heroHighlights = safeArray(business.hero.highlights, "hero.highlights");
  const trustBadges = safeArray(business.trustBadges, "trustBadges");
  const reviewItems = safeArray(business.reviewsSection?.items, "reviewsSection.items");
  const serviceItems = safeArray(business.servicesSection?.items, "servicesSection.items");
  const whyChooseUsItems = safeArray(business.whyChooseUsSection?.items, "whyChooseUsSection.items");
  const galleryItems = safeArray(business.gallerySection?.items, "gallerySection.items");
  const pricingItems = safeArray(business.pricingSection?.items, "pricingSection.items");
  const reviewsHorizontal = business.reviewsSection.layout === "horizontal" || reviewItems.length > 3;
  const whyChooseUsVisual = business.whyChooseUsSection.variant === "visual";
  const galleryEditorial = business.gallerySection.variant === "editorial";
  const pricingRows = business.pricingSection
    ? Array.from({ length: Math.ceil(pricingItems.length / 2) }, (_, index) => [
        pricingItems[index * 2],
        pricingItems[index * 2 + 1],
      ].filter(Boolean))
    : [];

  useEffect(() => {
    if (!reviewsHorizontal || !business.reviewsSection.autoScroll) {
      return undefined;
    }

    const rail = reviewsRailRef.current;
    if (!rail) {
      return undefined;
    }

    let frameId = 0;
    let pauseUntil = 0;
    let direction = 1;
    const speed = business.reviewsSection.autoScrollSpeed ?? 0.2;

    const pause = () => {
      pauseUntil = Date.now() + 4000;
    };

    const tick = () => {
      const maxScroll = rail.scrollWidth - rail.clientWidth;

      if (maxScroll > 0 && Date.now() > pauseUntil) {
        const nextLeft = rail.scrollLeft + direction * speed;

        if (nextLeft <= 0) {
          direction = 1;
          rail.scrollLeft = 0;
        } else if (nextLeft >= maxScroll) {
          direction = -1;
          rail.scrollLeft = maxScroll;
        } else {
          rail.scrollLeft = nextLeft;
        }
      }

      frameId = window.requestAnimationFrame(tick);
    };

    const events = ["mouseenter", "touchstart", "pointerdown", "wheel", "focusin"];
    events.forEach((eventName) => rail.addEventListener(eventName, pause, { passive: true }));
    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      events.forEach((eventName) => rail.removeEventListener(eventName, pause));
    };
  }, [business.reviewsSection.autoScroll, business.reviewsSection.autoScrollSpeed, reviewsHorizontal]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/80 backdrop-blur-xl">
        <div className="shell flex items-center justify-between py-4">
          <a href="#top" className="flex items-center text-xl font-bold tracking-wide text-[var(--color-copy)]">
            {brandLogo ? (
              <img
                src={brandLogo.src}
                alt={brandLogo.alt}
                className="h-9 w-auto object-contain sm:h-10 lg:h-11"
              />
            ) : (
              <>
                {business.navigation.brandPrefix} <span className="text-[var(--color-accent)]">{business.navigation.brandAccent}</span>
              </>
            )}
          </a>
          <div className="hidden items-center gap-6 lg:flex">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-[var(--color-copy-muted)] transition duration-300 hover:text-[var(--color-copy)]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            <a href={business.navigation.quoteLinkHref ?? "#kontakt"} className="text-sm font-semibold text-[var(--color-copy-muted)] transition duration-300 hover:text-[var(--color-copy)]">
              {business.navigation.quoteLinkLabel}
            </a>
            <a
              href={business.contact.phoneHref}
              className="rounded-full border border-[var(--color-accent)]/12 bg-white px-5 py-3 text-sm font-bold text-[var(--color-copy)] shadow-[0_10px_30px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--color-accent)]/30 hover:text-[var(--color-accent)]"
            >
              {navigationCallLabel}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={business.hero.image.src}
              alt={business.hero.image.alt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09111d]/86 via-[#0d1724]/64 to-[#0f172a]/24" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(225,29,46,0.14),transparent_28%)]" />
          </div>

          <div className="shell relative z-10 flex min-h-[78vh] items-center py-24 sm:min-h-[82vh] sm:py-28 lg:py-32">
            <div className="max-w-3xl">
              <span className="section-kicker border-white/18 bg-white/10 text-white/90">{business.hero.kicker}</span>
              <h1 className="display-title max-w-2xl text-white">{business.hero.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">{business.hero.description}</p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button href="#kontakt">{business.hero.primaryCtaText}</Button>
                {business.hero.secondaryCtaText ? (
                  <a
                    href={heroSecondaryCtaHref}
                    className="inline-flex items-center justify-center rounded-full border border-white/22 bg-white/10 px-7 py-4 text-base font-bold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/16"
                  >
                    {business.hero.secondaryCtaText}
                  </a>
                ) : null}
              </div>
              {heroHighlights.length ? (
                <div className="mt-8 flex flex-wrap gap-3">
                  {heroHighlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex rounded-full border border-white/16 bg-white/10 px-4 py-2 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(15,23,42,0.18)] backdrop-blur-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              ) : null}
              {business.hero.disclaimer ? (
                <p className="mt-5 max-w-2xl text-sm leading-6 text-white/72 sm:text-base">{business.hero.disclaimer}</p>
              ) : null}
            </div>
          </div>
        </section>

        <section className="section pb-0 pt-10">
          <div className="shell">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {trustBadges.map((item) => (
                <div
                  key={item.title}
                  className="panel flex items-center gap-4 rounded-[1.75rem] px-5 py-5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-accent)]/8">
                    <Icon name={item.icon} />
                  </div>
                  <p className="text-sm font-semibold text-[var(--color-copy)] sm:text-base">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="anmeldelser" className="section py-12 sm:py-16">
          <div className="shell">
            <SectionHeading {...business.reviewsSection.heading} align="center" />
            {business.reviewsSection.summary ? (
              <div className="mt-8 flex justify-center">
                <div className="inline-flex items-center gap-3 rounded-full border border-black/6 bg-white px-5 py-3 text-sm font-semibold text-[var(--color-copy)] shadow-[0_16px_36px_rgba(15,23,42,0.08)]">
                  <span className="text-[var(--color-accent)]" aria-hidden="true">
                    ★★★★★
                  </span>
                  <span>{business.reviewsSection.summary}</span>
                </div>
              </div>
            ) : null}
            <div
              ref={reviewsRailRef}
              className={`review-rail mt-8 flex gap-4 overflow-x-auto pb-2 sm:gap-5 sm:pb-3 ${reviewsHorizontal ? "snap-x snap-mandatory" : "flex-wrap"}`}
            >
              {reviewItems.map((testimonial) => (
                <TestimonialCard
                  key={testimonial.name}
                  {...testimonial}
                  horizontal={reviewsHorizontal}
                  source={testimonial.source ?? business.reviewsSection.sourceLabel}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="tjenester" className="section pt-0">
          <div className="shell">
            <SectionHeading {...business.servicesSection.heading} />
            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {serviceItems.map((service) => (
                <ServiceCard key={service.title} {...service} ctaText={business.servicesSection.cardCtaText} />
              ))}
            </div>
          </div>
        </section>

        {business.pricingSection ? (
          <section id="priser" className="section pt-0">
            <div className="shell">
              <SectionHeading {...business.pricingSection.heading} />
              <div className="panel mt-12 p-6 sm:p-8">
                <div className="grid gap-4">
                  {pricingRows.map((row, rowIndex) => (
                    <div key={rowIndex} className="grid gap-4 lg:grid-cols-2">
                      {row.map((item) => (
                        <PricingRow key={item.title} {...item} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              {business.pricingSection.note ? (
                <p className="mt-6 text-sm leading-6 text-[var(--color-copy-muted)]">{business.pricingSection.note}</p>
              ) : null}
            </div>
          </section>
        ) : null}

        <section className="section">
          <div className="shell">
            {whyChooseUsVisual ? (
              <div className="relative overflow-hidden rounded-[2.25rem] border border-black/6">
                <div className="absolute inset-0">
                  <img
                    src={business.whyChooseUsSection.image.src}
                    alt={business.whyChooseUsSection.image.alt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#08101b]/88 via-[#0c1420]/72 to-[#111827]/58" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(225,29,46,0.18),transparent_28%)]" />
                </div>
                <div className="relative z-10 p-6 sm:p-8 lg:p-10">
                  <SectionHeading {...business.whyChooseUsSection.heading} align="center" invert />
                  <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {whyChooseUsItems.map((reason) => (
                      <article
                        key={reason.title}
                        className="rounded-[1.6rem] border border-white/14 bg-white/10 p-5 backdrop-blur-md shadow-[0_18px_40px_rgba(15,23,42,0.18)]"
                      >
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/12 text-sm font-bold text-white">
                          {reason.badge ?? reason.title[0]}
                        </div>
                        <h3 className="text-lg font-bold text-white">{reason.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-white/78">{reason.description}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <>
                <SectionHeading {...business.whyChooseUsSection.heading} align="center" />
                <div className={`mt-12 grid gap-6 ${whyChooseUsItems.length > 3 ? "md:grid-cols-2 xl:grid-cols-4" : "lg:grid-cols-3"}`}>
                  {whyChooseUsItems.map((reason) => (
                    <article key={reason.title} className="card-hover panel p-7">
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent)]/8 text-lg font-bold text-[var(--color-accent)]">
                        {reason.badge ?? reason.title[0]}
                      </div>
                      <h3 className="text-xl font-bold text-[var(--color-copy)]">{reason.title}</h3>
                      <p className="mt-4 text-[15px] leading-7 text-[var(--color-copy-muted)]">{reason.description}</p>
                    </article>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        <section className="section bg-white/55">
          <div className="shell">
            <SectionHeading {...business.gallerySection.heading} align="center" />
            {galleryEditorial && galleryItems[0] ? (
              <div className="mt-12 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
                <article className="group relative overflow-hidden rounded-[2rem] border border-black/6 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
                  <img
                    src={galleryItems[0].image}
                    alt={galleryItems[0].imageAlt ?? `${galleryItems[0].label} ${galleryItems[0].title}`}
                    className="h-[22rem] w-full object-cover transition duration-300 group-hover:scale-105 sm:h-[28rem]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08101b]/82 via-[#08101b]/18 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                      <span className="inline-flex rounded-full border border-white/14 bg-white/12 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white">
                      {galleryItems[0].label}
                    </span>
                    <p className="mt-4 max-w-md text-2xl font-bold text-white sm:text-3xl">{galleryItems[0].title}</p>
                  </div>
                </article>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                  {galleryItems.slice(1).map((item) => (
                    <article
                      key={`${item.label}-${item.title}`}
                      className="group relative overflow-hidden rounded-[1.75rem] border border-black/6 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt ?? `${item.label} ${item.title}`}
                        className="h-60 w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1220]/82 via-[#0a1220]/24 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <span className="inline-flex rounded-full border border-white/14 bg-white/12 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white">
                          {item.label}
                        </span>
                        <p className="mt-3 text-lg font-bold text-white">{item.title}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {galleryItems.map((item) => (
                  <article
                    key={`${item.label}-${item.title}`}
                    className="group relative overflow-hidden rounded-[1.75rem] border border-black/6 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt ?? `${item.label} ${item.title}`}
                      className="h-72 w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c1424]/55 via-transparent to-transparent opacity-70 transition duration-300 group-hover:opacity-90" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                      <div>
                        <span className="inline-flex rounded-full bg-white/92 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                          {item.label}
                        </span>
                        <p className="mt-3 text-lg font-bold text-white">{item.title}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="kontakt" className="section pt-0">
          <div className="shell">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <SectionHeading {...business.contactSection.heading} />
                <div className="mt-8 space-y-5">
                  <div className="panel rounded-[1.75rem] p-6">
                    <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-copy-muted)]">{business.contactSection.phoneLabel}</p>
                    <a href={business.contact.phoneHref} className="mt-2 block text-2xl font-bold text-[var(--color-copy)]">
                      {business.contact.phoneDisplay}
                    </a>
                    <p className="mt-2 text-sm text-[var(--color-copy-muted)]">{business.contactSection.phoneDescription}</p>
                  </div>
                  <div className="panel rounded-[1.75rem] p-6">
                    <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-copy-muted)]">{business.contactSection.locationLabel}</p>
                    <p className="mt-2 text-lg font-semibold text-[var(--color-copy)]">{business.contact.locationDisplay}</p>
                  </div>
                  <p className="text-sm text-[var(--color-copy-muted)]">{business.contactSection.availabilityNote}</p>
                </div>
              </div>

              <form
                className="panel p-7 sm:p-8"
                onSubmit={(event) => {
                  event.preventDefault();
                  setContactSubmitted(true);
                }}
              >
                <div className="grid gap-5">
                  <p className="text-sm text-[var(--color-copy-muted)]">{business.contactSection.formNote}</p>
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-[var(--color-copy)]">Navn</span>
                    <input
                      type="text"
                      placeholder="Ditt navn"
                      className="rounded-2xl border border-black/8 bg-[var(--color-soft)] px-4 py-4 text-[var(--color-copy)] outline-none transition duration-300 placeholder:text-slate-400 focus:border-[var(--color-accent)]"
                    />
                  </label>

                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-[var(--color-copy)]">Telefon</span>
                    <input
                      type="tel"
                      placeholder="Telefonnummer"
                      className="rounded-2xl border border-black/8 bg-[var(--color-soft)] px-4 py-4 text-[var(--color-copy)] outline-none transition duration-300 placeholder:text-slate-400 focus:border-[var(--color-accent)]"
                    />
                  </label>

                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-[var(--color-copy)]">Melding</span>
                    <textarea
                      rows="5"
                      placeholder={business.contactSection.messagePlaceholder}
                      className="rounded-2xl border border-black/8 bg-[var(--color-soft)] px-4 py-4 text-[var(--color-copy)] outline-none transition duration-300 placeholder:text-slate-400 focus:border-[var(--color-accent)]"
                    />
                  </label>

                  <button type="submit" className="btn-primary w-full border-0">
                    {business.contactSection.submitLabel}
                  </button>
                  <p className="text-sm text-[var(--color-copy-muted)]">{business.contactSection.disclaimer}</p>
                  {contactSubmitted ? (
                    <p className="text-sm text-[var(--color-copy)]">{business.contactSection.submittedMessage}</p>
                  ) : null}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed inset-x-4 bottom-4 z-50 sm:hidden">
        <a
          href={business.contact.phoneHref}
          className="btn-primary flex w-full items-center justify-center shadow-[0_20px_40px_rgba(225,29,46,0.32)]"
        >
          {business.navigation.mobileCallLabel}
        </a>
      </div>
    </div>
  );
}
