import { useEffect, useMemo, useState } from "react";
import BusinessPage from "./BusinessPage";
import { demoTypeRegistry, supportedDemoTypes } from "../admin/demoTypes";
import { slugify } from "../admin/utils";

const draftStorageKey = "bilpleie-demo-manager-draft";

const screenshotGroups = [
  { key: "website", label: "Website screenshots" },
  { key: "reviews", label: "Review screenshots" },
  { key: "prices", label: "Price screenshots" },
  { key: "contact", label: "Contact screenshots" },
];

function AdminSection({ title, description, children }) {
  return (
    <section className="panel p-4 sm:p-5">
      <div className="border-b border-black/6 pb-3">
        <h2 className="text-lg font-bold text-[var(--color-copy)]">{title}</h2>
        {description ? <p className="mt-1.5 text-sm leading-6 text-[var(--color-copy-muted)]">{description}</p> : null}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Field({ label, children, hint }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-copy-muted)]">{label}</span>
      {children}
      {hint ? <span className="text-xs leading-5 text-[var(--color-copy-muted)]">{hint}</span> : null}
    </label>
  );
}

function Input(props) {
  return (
    <input
      {...props}
      className={`rounded-2xl border border-black/8 bg-white px-4 py-2.5 text-sm text-[var(--color-copy)] outline-none transition duration-200 placeholder:text-slate-400 focus:border-[var(--color-accent)] ${props.className ?? ""}`}
    />
  );
}

function Textarea(props) {
  return (
    <textarea
      {...props}
      className={`rounded-2xl border border-black/8 bg-white px-4 py-2.5 text-sm text-[var(--color-copy)] outline-none transition duration-200 placeholder:text-slate-400 focus:border-[var(--color-accent)] ${props.className ?? ""}`}
    />
  );
}

function StickyActionBar({
  showPreview,
  onTogglePreview,
  onGenerate,
  onApplyAutofill,
  onDiscardExtraction,
  hasExtraction,
  autofillLoading,
}) {
  return (
    <div className="sticky top-3 z-30 mb-6 rounded-[1.5rem] border border-black/6 bg-white/88 p-3 shadow-[0_20px_40px_rgba(15,23,42,0.08)] backdrop-blur-xl">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="text-sm text-[var(--color-copy-muted)]">
          Viktige handlinger holdes synlige mens du jobber gjennom skjemaet.
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={onTogglePreview} className="btn-secondary px-5 py-2.5 text-sm">
            {showPreview ? "Skjul preview" : "Vis preview"}
          </button>
          {hasExtraction ? (
            <>
              <button type="button" onClick={onDiscardExtraction} className="btn-secondary px-5 py-2.5 text-sm">
                Forkast uttrekk
              </button>
              <button type="button" onClick={onApplyAutofill} disabled={autofillLoading} className="btn-secondary border-0 bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700">
                Apply autofill
              </button>
            </>
          ) : null}
          <button type="button" onClick={onGenerate} className="btn-primary px-5 py-2.5 text-sm">
            Generer business-fil
          </button>
        </div>
      </div>
    </div>
  );
}

function RowActions({ onRemove, disableRemove }) {
  return (
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onRemove}
        disabled={disableRemove}
        className="rounded-full border border-black/8 px-4 py-2 text-sm font-semibold text-[var(--color-copy-muted)] transition duration-200 hover:border-black/15 hover:text-[var(--color-copy)] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Fjern rad
      </button>
    </div>
  );
}

function ServiceRows({ items, onChange, onAdd, onRemove }) {
  return (
    <div className="grid gap-4">
      {items.map((item, index) => (
        <div key={`service-${index}`} className="rounded-[1.5rem] border border-black/6 bg-[var(--color-soft)] p-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Tjeneste">
              <Input value={item.title} onChange={(event) => onChange(index, "title", event.target.value)} />
            </Field>
            <Field label="Pris">
              <Input value={item.price} onChange={(event) => onChange(index, "price", event.target.value)} />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="Beskrivelse">
              <Textarea rows="3" value={item.description} onChange={(event) => onChange(index, "description", event.target.value)} />
            </Field>
          </div>
          <div className="mt-4">
            <RowActions onRemove={() => onRemove(index)} disableRemove={items.length === 1} />
          </div>
        </div>
      ))}
      <button type="button" onClick={onAdd} className="btn-secondary w-fit px-5 py-3 text-sm">
        Legg til tjeneste
      </button>
    </div>
  );
}

function PriceRows({ items, onChange, onAdd, onRemove }) {
  return (
    <div className="grid gap-4">
      {items.map((item, index) => (
        <div key={`price-${index}`} className="rounded-[1.5rem] border border-black/6 bg-[var(--color-soft)] p-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Prisrad tittel">
              <Input value={item.title} onChange={(event) => onChange(index, "title", event.target.value)} />
            </Field>
            <Field label="Pris">
              <Input value={item.price} onChange={(event) => onChange(index, "price", event.target.value)} />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="Beskrivelse">
              <Textarea rows="2" value={item.description} onChange={(event) => onChange(index, "description", event.target.value)} />
            </Field>
          </div>
          <div className="mt-4">
            <RowActions onRemove={() => onRemove(index)} disableRemove={items.length === 1} />
          </div>
        </div>
      ))}
      <button type="button" onClick={onAdd} className="btn-secondary w-fit px-5 py-3 text-sm">
        Legg til prisrad
      </button>
    </div>
  );
}

function ReviewRows({ items, onChange, onAdd, onRemove }) {
  return (
    <div className="grid gap-4">
      {items.map((item, index) => (
        <div key={`review-${index}`} className="rounded-[1.5rem] border border-black/6 bg-[var(--color-soft)] p-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Navn">
              <Input value={item.name} onChange={(event) => onChange(index, "name", event.target.value)} />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="Anmeldelse">
              <Textarea rows="4" value={item.quote} onChange={(event) => onChange(index, "quote", event.target.value)} />
            </Field>
          </div>
          <div className="mt-4">
            <RowActions onRemove={() => onRemove(index)} disableRemove={items.length === 1} />
          </div>
        </div>
      ))}
      <button type="button" onClick={onAdd} className="btn-secondary w-fit px-5 py-3 text-sm">
        Legg til anmeldelse
      </button>
    </div>
  );
}

function AssetUploadCard({ title, description, emptyText, removeLabel, asset, previewClassName = "h-32 object-contain bg-[var(--color-soft)] p-4", onAdd, onRemove }) {
  return (
    <div className="rounded-[1.5rem] border border-black/6 bg-[var(--color-soft)] p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-bold text-[var(--color-copy)]">{title}</h3>
          <p className="mt-1 text-sm text-[var(--color-copy-muted)]">{description}</p>
        </div>
        <input
          type="file"
          accept="image/*"
          onChange={onAdd}
          className="text-sm text-[var(--color-copy-muted)] file:mr-3 file:rounded-full file:border-0 file:bg-white file:px-4 file:py-2 file:font-semibold file:text-[var(--color-copy)]"
        />
      </div>
      {asset ? (
        <article className="mt-4 max-w-xs overflow-hidden rounded-[1.25rem] border border-black/6 bg-white">
          <img src={asset.dataUrl} alt={asset.name} className={`w-full ${previewClassName}`} />
          <div className="grid gap-3 p-3">
            <div>
              <p className="truncate text-sm font-semibold text-[var(--color-copy)]">{asset.name}</p>
              <p className="mt-1 text-xs text-[var(--color-copy-muted)]">{Math.round(asset.size / 1024)} KB</p>
              {asset.publicPath ? <p className="mt-1 break-all text-xs text-[var(--color-copy-muted)]"><code>{asset.publicPath}</code></p> : null}
            </div>
            <button
              type="button"
              onClick={onRemove}
              className="w-fit rounded-full border border-black/8 px-3 py-1.5 text-xs font-semibold text-[var(--color-copy-muted)] transition duration-200 hover:border-black/15 hover:text-[var(--color-copy)]"
            >
              {removeLabel}
            </button>
          </div>
        </article>
      ) : (
        <p className="mt-4 text-sm text-[var(--color-copy-muted)]">{emptyText}</p>
      )}
    </div>
  );
}

function ScreenshotGroup({ label, files, onAdd, onRemove }) {
  return (
    <div className="rounded-[1.5rem] border border-black/6 bg-[var(--color-soft)] p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-bold text-[var(--color-copy)]">{label}</h3>
          <p className="mt-1 text-sm text-[var(--color-copy-muted)]">Last opp flere skjermbilder, se preview, og fjern enkeltbilder ved behov.</p>
        </div>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={onAdd}
          className="text-sm text-[var(--color-copy-muted)] file:mr-3 file:rounded-full file:border-0 file:bg-white file:px-4 file:py-2 file:font-semibold file:text-[var(--color-copy)]"
        />
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {files.length ? (
          files.map((file) => (
            <article key={file.id} className="overflow-hidden rounded-[1.25rem] border border-black/6 bg-white">
              <img src={file.dataUrl} alt={file.name} className="h-40 w-full object-cover" />
              <div className="grid gap-3 p-3">
                <div>
                  <p className="truncate text-sm font-semibold text-[var(--color-copy)]">{file.name}</p>
                  <p className="mt-1 text-xs text-[var(--color-copy-muted)]">{Math.round(file.size / 1024)} KB</p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(file.id)}
                  className="w-fit rounded-full border border-black/8 px-3 py-1.5 text-xs font-semibold text-[var(--color-copy-muted)] transition duration-200 hover:border-black/15 hover:text-[var(--color-copy)]"
                >
                  Fjern bilde
                </button>
              </div>
            </article>
          ))
        ) : (
          <p className="text-sm text-[var(--color-copy-muted)]">Ingen filer valgt.</p>
        )}
      </div>
    </div>
  );
}

function ExistingDemoList({ businesses }) {
  const origin = window.location.origin;
  const isPublicHost = !window.location.hostname.includes("localhost") && !window.location.hostname.includes("127.0.0.1");

  return (
    <div className="grid gap-4">
      {businesses.map((business) => {
        const localPreviewUrl = `${origin}${business.path}`;
        const publicPattern = isPublicHost ? localPreviewUrl : `https://<your-vercel-domain>${business.path}`;

        return (
          <article key={business.slug} className="rounded-[1.5rem] border border-black/6 bg-[var(--color-soft)] p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h3 className="text-lg font-bold text-[var(--color-copy)]">{business.business.name}</h3>
                <p className="mt-1 text-sm text-[var(--color-copy-muted)]">
                  {business.demoType} · <code>{business.slug}</code>
                </p>
                <p className="mt-2 text-sm text-[var(--color-copy)]">
                  Path: <code>{business.path}</code>
                </p>
              </div>
              <div className="grid gap-2 text-sm">
                <a href={business.path} className="text-[var(--color-accent)] underline underline-offset-4">
                  Lokal preview
                </a>
                <div>
                  <span className="font-semibold text-[var(--color-copy)]">Lokal URL:</span>{" "}
                  <code>{localPreviewUrl}</code>
                </div>
                <div>
                  <span className="font-semibold text-[var(--color-copy)]">Public/Vercel:</span>{" "}
                  <code>{publicPattern}</code>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function stripScreenshotsForStorage(draft) {
  return {
    ...draft,
    logoUpload: null,
    heroImageUpload: null,
    screenshots: Object.fromEntries(screenshotGroups.map(({ key }) => [key, []])),
  };
}

function isFilledString(value) {
  return typeof value === "string" && value.trim() !== "";
}

function hasFilledRow(row) {
  return Object.values(row ?? {}).some((value) => isFilledString(`${value ?? ""}`));
}

function hasFilledArray(items) {
  return Array.isArray(items) && items.some(hasFilledRow);
}

function mergeRowWithDefaults(createEmptyRow, item) {
  const defaults = createEmptyRow();
  const nextRow = { ...defaults };

  if (!item || typeof item !== "object") {
    return nextRow;
  }

  for (const [key, defaultValue] of Object.entries(defaults)) {
    const value = item[key];
    nextRow[key] = value === undefined || value === null ? defaultValue : value;
  }

  return nextRow;
}

function normalizeDraftRows(items, createEmptyRow, { preserveAtLeastOne = true } = {}) {
  if (!Array.isArray(items)) {
    return preserveAtLeastOne ? [createEmptyRow()] : [];
  }

  const normalized = items
    .filter((item) => item && typeof item === "object")
    .map((item) => mergeRowWithDefaults(createEmptyRow, item));

  if (!normalized.length) {
    return preserveAtLeastOne ? [createEmptyRow()] : [];
  }

  return normalized;
}

function normalizeScreenshotGroups(screenshots, seedScreenshots) {
  return Object.fromEntries(
    screenshotGroups.map(({ key }) => [
      key,
      Array.isArray(screenshots?.[key]) ? screenshots[key].filter((item) => item && typeof item === "object") : seedScreenshots[key],
    ]),
  );
}

function normalizeAdminDraft(draft, seedDraft) {
  return {
    ...seedDraft,
    ...(draft ?? {}),
    demoType: seedDraft.demoType,
    logoUpload: draft?.logoUpload ?? null,
    heroImageUpload: draft?.heroImageUpload ?? null,
    services: normalizeDraftRows(draft?.services, demoTypeRegistry[seedDraft.demoType].createEmptyService),
    prices: normalizeDraftRows(draft?.prices, demoTypeRegistry[seedDraft.demoType].createEmptyPrice),
    reviews: normalizeDraftRows(draft?.reviews, demoTypeRegistry[seedDraft.demoType].createEmptyReview),
    screenshots: normalizeScreenshotGroups(draft?.screenshots, seedDraft.screenshots),
  };
}

function normalizeExtractedDraft(extractedDraft) {
  if (!extractedDraft || typeof extractedDraft !== "object") {
    return null;
  }

  const bilpleieType = demoTypeRegistry.bilpleie;
  const seedDraft = bilpleieType.createDraft();

  return {
    ...seedDraft,
    ...extractedDraft,
    demoType: "bilpleie",
    logoUpload: null,
    heroImageUpload: null,
    services: normalizeDraftRows(extractedDraft.services, bilpleieType.createEmptyService, { preserveAtLeastOne: false }),
    prices: normalizeDraftRows(extractedDraft.prices, bilpleieType.createEmptyPrice, { preserveAtLeastOne: false }),
    reviews: normalizeDraftRows(extractedDraft.reviews, bilpleieType.createEmptyReview, { preserveAtLeastOne: false }),
    screenshots: seedDraft.screenshots,
  };
}

function summarizeExtractedDraft(extractedDraft) {
  if (!extractedDraft) {
    return [];
  }

  return [
    { label: "Bedriftsnavn", value: extractedDraft.businessName },
    { label: "Slug", value: extractedDraft.slug },
    { label: "By", value: extractedDraft.city },
    { label: "Område", value: extractedDraft.area },
    { label: "Telefon", value: extractedDraft.phone },
    { label: "E-post", value: extractedDraft.email },
    { label: "Adresse", value: extractedDraft.address },
    { label: "Nettside", value: extractedDraft.website },
    { label: "Facebook", value: extractedDraft.facebook },
    { label: "Google rating", value: extractedDraft.googleRating },
    { label: "Antall anmeldelser", value: extractedDraft.reviewCount },
    { label: "Review source", value: extractedDraft.reviewSource },
    { label: "Hero headline", value: extractedDraft.heroHeadline },
    { label: "Hero subtext", value: extractedDraft.heroSubtext },
    { label: "Tjenester", value: hasFilledArray(extractedDraft.services) ? `${extractedDraft.services.length} forslag` : "" },
    { label: "Priser", value: hasFilledArray(extractedDraft.prices) ? `${extractedDraft.prices.length} forslag` : "" },
    { label: "Reviews", value: hasFilledArray(extractedDraft.reviews) ? `${extractedDraft.reviews.length} forslag` : "" },
    { label: "Interne notater", value: extractedDraft.internalNotes },
  ].filter((item) => isFilledString(item.value));
}

function countPotentialOverwrites(currentDraft, extractedDraft) {
  if (!extractedDraft) {
    return 0;
  }

  let count = 0;
  const scalarFields = [
    "businessName",
    "slug",
    "city",
    "area",
    "phone",
    "email",
    "address",
    "website",
    "facebook",
    "googleRating",
    "reviewCount",
    "reviewSource",
    "logoPath",
    "heroHeadline",
    "heroSubtext",
  ];

  for (const field of scalarFields) {
    if (isFilledString(currentDraft[field]) && isFilledString(extractedDraft[field])) {
      count += 1;
    }
  }

  if (hasFilledArray(currentDraft.services) && hasFilledArray(extractedDraft.services)) {
    count += 1;
  }
  if (hasFilledArray(currentDraft.prices) && hasFilledArray(extractedDraft.prices)) {
    count += 1;
  }
  if (hasFilledArray(currentDraft.reviews) && hasFilledArray(extractedDraft.reviews)) {
    count += 1;
  }

  if (isFilledString(currentDraft.internalNotes) && isFilledString(extractedDraft.internalNotes)) {
    count += 1;
  }

  return count;
}

function mergeAutofillIntoDraft(currentDraft, extractedDraft) {
  if (!extractedDraft) {
    return currentDraft;
  }

  const normalizedCurrentDraft = normalizeAdminDraft(currentDraft, demoTypeRegistry[currentDraft.demoType].createDraft());
  const normalizedExtractedDraft = normalizeExtractedDraft(extractedDraft);
  const nextDraft = {
    ...normalizedCurrentDraft,
  };

  const scalarFields = [
    "businessName",
    "slug",
    "city",
    "area",
    "phone",
    "email",
    "address",
    "website",
    "facebook",
    "googleRating",
    "reviewCount",
    "reviewSource",
    "logoPath",
    "heroHeadline",
    "heroSubtext",
  ];

  for (const field of scalarFields) {
    if (isFilledString(normalizedExtractedDraft[field])) {
      nextDraft[field] = normalizedExtractedDraft[field];
    }
  }

  if (hasFilledArray(normalizedExtractedDraft.services)) {
    nextDraft.services = normalizedExtractedDraft.services;
  }
  if (hasFilledArray(normalizedExtractedDraft.prices)) {
    nextDraft.prices = normalizedExtractedDraft.prices;
  }
  if (hasFilledArray(normalizedExtractedDraft.reviews)) {
    nextDraft.reviews = normalizedExtractedDraft.reviews;
  }

  if (isFilledString(normalizedExtractedDraft.internalNotes)) {
    nextDraft.internalNotes = isFilledString(normalizedCurrentDraft.internalNotes)
      ? `${normalizedCurrentDraft.internalNotes.trim()}\n\nAI-notater:\n${normalizedExtractedDraft.internalNotes.trim()}`
      : normalizedExtractedDraft.internalNotes;
  }

  return normalizeAdminDraft(nextDraft, demoTypeRegistry[nextDraft.demoType].createDraft());
}

function fileToScreenshotAsset(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      resolve({
        id: `${file.name}-${file.lastModified}-${crypto.randomUUID()}`,
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified,
        dataUrl: reader.result,
      });
    };

    reader.onerror = () => reject(new Error(`Could not read ${file.name}.`));
    reader.readAsDataURL(file);
  });
}

function fileToLogoAsset(file) {
  return fileToScreenshotAsset(file);
}

async function parseApiResponse(response) {
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();
  return {
    ok: response.ok,
    error: text || `Request failed with status ${response.status}`,
  };
}

export default function AdminPage({ businesses }) {
  const initialDraft = useMemo(() => normalizeAdminDraft(demoTypeRegistry.bilpleie.createDraft(), demoTypeRegistry.bilpleie.createDraft()), []);
  const [draft, setDraft] = useState(initialDraft);
  const [showPreview, setShowPreview] = useState(false);
  const [generatedOutput, setGeneratedOutput] = useState(null);
  const [copyStatus, setCopyStatus] = useState("");
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saveSuccess, setSaveSuccess] = useState(null);
  const [routeCopyStatus, setRouteCopyStatus] = useState("");
  const [autofillLoading, setAutofillLoading] = useState(false);
  const [autofillError, setAutofillError] = useState("");
  const [autofillNotice, setAutofillNotice] = useState("");
  const [extractedDraft, setExtractedDraft] = useState(null);
  const [extractionModel, setExtractionModel] = useState("");

  useEffect(() => {
    const storedDraft = window.localStorage.getItem(draftStorageKey);
    if (!storedDraft) {
      return;
    }

    try {
      const parsedDraft = JSON.parse(storedDraft);
      if (parsedDraft?.demoType && demoTypeRegistry[parsedDraft.demoType]) {
        const seedDraft = demoTypeRegistry[parsedDraft.demoType].createDraft();
        setDraft(normalizeAdminDraft(parsedDraft, seedDraft));
      }
    } catch {
      // Ignore invalid stored drafts.
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(draftStorageKey, JSON.stringify(stripScreenshotsForStorage(draft)));
  }, [draft]);

  const activeType = demoTypeRegistry[draft.demoType];
  const validationMessages = activeType.validateDraft(draft);
  const previewBusiness = useMemo(() => activeType.buildPreviewData(draft), [activeType, draft]);
  const computedSlug = slugify(draft.slug || draft.businessName);
  const previewPath = computedSlug ? `/bilpleie/${computedSlug}` : "/bilpleie/";
  const uploadedScreenshotCount = screenshotGroups.reduce((total, group) => total + draft.screenshots[group.key].length, 0);
  const extractedSummary = summarizeExtractedDraft(extractedDraft);

  function clearGeneratedOutput() {
    setGeneratedOutput(null);
    setCopyStatus("");
    setSaveError("");
    setSaveSuccess(null);
    setRouteCopyStatus("");
  }

  function updateField(field, value) {
    setDraft((current) => ({
      ...current,
      [field]: value,
    }));
    clearGeneratedOutput();
    setAutofillNotice("");
  }

  function updateRow(collection, index, field, value) {
    setDraft((current) => ({
      ...current,
      [collection]: current[collection].map((item, itemIndex) => (itemIndex === index ? { ...item, [field]: value } : item)),
    }));
    clearGeneratedOutput();
    setAutofillNotice("");
  }

  function addRow(collection, factory) {
    setDraft((current) => ({
      ...current,
      [collection]: [...current[collection], factory()],
    }));
    clearGeneratedOutput();
  }

  function removeRow(collection, index) {
    setDraft((current) => ({
      ...current,
      [collection]: current[collection].filter((_, itemIndex) => itemIndex !== index),
    }));
    clearGeneratedOutput();
  }

  async function addScreenshots(group, files) {
    if (!files.length) {
      return;
    }

    try {
      const assets = await Promise.all(files.map(fileToScreenshotAsset));
      setDraft((current) => ({
        ...current,
        screenshots: {
          ...current.screenshots,
          [group]: [...current.screenshots[group], ...assets],
        },
      }));
      setAutofillError("");
      setAutofillNotice("");
    } catch (error) {
      setAutofillError(error.message || "Kunne ikke lese skjermbilder.");
    }
  }

  function removeScreenshot(group, screenshotId) {
    setDraft((current) => ({
      ...current,
      screenshots: {
        ...current.screenshots,
        [group]: current.screenshots[group].filter((item) => item.id !== screenshotId),
      },
    }));
  }

  function resetDraft() {
    const nextDraft = normalizeAdminDraft(activeType.createDraft(), activeType.createDraft());
    setDraft(nextDraft);
    setGeneratedOutput(null);
    setCopyStatus("");
    setSaveLoading(false);
    setSaveError("");
    setSaveSuccess(null);
    setRouteCopyStatus("");
    setShowPreview(false);
    setAutofillError("");
    setAutofillNotice("");
    setExtractedDraft(null);
    setExtractionModel("");
  }

  async function generateOutput() {
    const output = activeType.createOutput(draft);
    setGeneratedOutput(output);
    setSaveLoading(true);
    setSaveError("");
    setSaveSuccess(null);

    try {
      const response = await fetch("/api/admin/save-demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          demoType: draft.demoType,
          fileName: output.fileName,
          moduleCode: output.moduleCode,
          importCode: output.importCode,
          registerCode: output.registerCode,
          route: output.data.path,
        }),
      });
      const payload = await parseApiResponse(response);

      if (!response.ok || !payload.ok) {
        throw new Error(payload.error || "Kunne ikke lagre demo. Kontroller at admin-api kjører.");
      }

      setSaveSuccess({
        route: payload.route,
        filePath: payload.filePath,
        indexPath: payload.indexPath,
      });
      setRouteCopyStatus("");
    } catch (error) {
      const message = error.message === "Not found"
        ? "Kunne ikke lagre demo. /api/admin/save-demo ble ikke funnet. Kontroller at npm run dev starter både Vite og admin-api."
        : (error.message || "Kunne ikke lagre demo.");
      setSaveError(message);
    } finally {
      setSaveLoading(false);
    }
  }

  async function copyOutput() {
    if (!generatedOutput?.moduleCode) {
      return;
    }

    try {
      await navigator.clipboard.writeText(generatedOutput.moduleCode);
      setCopyStatus("Kopiert.");
    } catch {
      setCopyStatus("Kunne ikke kopiere automatisk.");
    }
  }

  function downloadOutput() {
    if (!generatedOutput?.moduleCode) {
      return;
    }

    const blob = new Blob([generatedOutput.moduleCode], { type: "text/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = generatedOutput.fileName;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function copyRoute(route) {
    try {
      await navigator.clipboard.writeText(route);
      setRouteCopyStatus("Route kopiert.");
    } catch {
      setRouteCopyStatus("Kunne ikke kopiere route automatisk.");
    }
  }

  async function runAutofill() {
    const screenshots = screenshotGroups.flatMap(({ key }) =>
      draft.screenshots[key].map((item) => ({
        group: key,
        name: item.name,
        type: item.type,
        dataUrl: item.dataUrl,
      })),
    );

    if (!screenshots.length) {
      setAutofillError("Last opp minst ett skjermbilde før du kjører autofyll.");
      return;
    }

    setAutofillLoading(true);
    setAutofillError("");
    setAutofillNotice("");
    setExtractedDraft(null);
    setExtractionModel("");

    try {
      const response = await fetch("/api/admin/extract-demo-data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          demoType: draft.demoType,
          screenshots,
        }),
      });

      const payload = await parseApiResponse(response);

      if (!response.ok || !payload.ok) {
        throw new Error(payload.error || "Autofyll feilet.");
      }

      setExtractedDraft(normalizeExtractedDraft(payload.draft));
      setExtractionModel(payload.model || "");
    } catch (error) {
      setAutofillError(error.message || "Autofyll feilet.");
    } finally {
      setAutofillLoading(false);
    }
  }

  function applyAutofill() {
    if (!extractedDraft) {
      return;
    }

    const overwriteCount = countPotentialOverwrites(draft, extractedDraft);
    if (overwriteCount > 0) {
      const shouldOverwrite = window.confirm(
        `AI-uttrekket vil overskrive ${overwriteCount} felt eller seksjoner som allerede har innhold. Vil du fortsette?`,
      );

      if (!shouldOverwrite) {
        return;
      }
    }

    setDraft((current) => mergeAutofillIntoDraft(current, extractedDraft));
    setExtractedDraft(null);
    setExtractionModel("");
    setAutofillError("");
    setAutofillNotice("Autofyll er ferdig. Gå over feltene før du genererer siden.");
    clearGeneratedOutput();
  }

  return (
    <main className="shell py-6 sm:py-8">
      <div className="mx-auto max-w-[1320px]">
      <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-black/6 bg-white/70 p-5 shadow-[0_16px_36px_rgba(15,23,42,0.05)] sm:p-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="section-kicker">Intern admin</span>
          <h1 className="font-[var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-copy)] sm:text-4xl">Demo manager</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--color-copy-muted)] sm:text-base">
            Internt verktøy for å opprette nye demoer mot eksisterende bilpleie-template uten å endre offentlig design.
          </p>
          <p className="mt-2 text-sm text-[var(--color-copy-muted)]">
            Draften autosaves i nettleseren. Skjermbilder lagres bare i minnet og må lastes opp på nytt ved refresh.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setShowPreview((value) => !value)} className="btn-secondary px-5 py-2.5 text-sm">
            {showPreview ? "Skjul preview" : "Vis preview"}
          </button>
          <button type="button" onClick={generateOutput} disabled={saveLoading} className="btn-primary px-5 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-60">
            {saveLoading ? "Lagrer demo..." : "Generer business-fil"}
          </button>
        </div>
      </div>

      <StickyActionBar
        showPreview={showPreview}
        onTogglePreview={() => setShowPreview((value) => !value)}
        onGenerate={generateOutput}
        onApplyAutofill={applyAutofill}
        onDiscardExtraction={() => setExtractedDraft(null)}
        hasExtraction={Boolean(extractedDraft)}
        autofillLoading={autofillLoading || saveLoading}
      />

      {saveSuccess ? (
        <div className="mb-5 overflow-hidden rounded-[1.75rem] border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-900 shadow-[0_16px_30px_rgba(16,185,129,0.08)]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Lagring fullført</p>
              <p className="mt-1 text-lg font-bold text-emerald-950">Demo lagret og registrert.</p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-emerald-900/90">
                Business-filen er skrevet til prosjektet, business-registry er oppdatert automatisk, og demoen er klar på lokal route.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={saveSuccess.route}
                target="_blank"
                rel="noreferrer"
                className="btn-primary px-5 py-2.5 text-sm"
              >
                Open demo
              </a>
              <button
                type="button"
                onClick={() => copyRoute(saveSuccess.route)}
                className="btn-secondary px-5 py-2.5 text-sm"
              >
                Copy route
              </button>
            </div>
          </div>

          <div className="mt-4 min-w-0 rounded-2xl border border-emerald-200 bg-white/80 px-4 py-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">Route</p>
            <p className="mt-2 break-all text-sm font-semibold text-[var(--color-copy)]">
              <a href={saveSuccess.route} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                {saveSuccess.route}
              </a>
            </p>
            <p className="mt-1 text-xs text-[var(--color-copy-muted)]">
              Lokal utvikling åpner denne via nåværende origin. I produksjon vil samme route fungere på deploy-domenet.
            </p>
          </div>

          <div className="mt-4 min-w-0 grid gap-2 text-sm">
            <p className="break-all"><code>{saveSuccess.filePath}</code></p>
            <p className="break-all"><code>{saveSuccess.indexPath}</code></p>
            {routeCopyStatus ? <p className="text-xs text-emerald-800">{routeCopyStatus}</p> : null}
          </div>
        </div>
      ) : null}

      {saveError ? (
        <div className="mb-5 min-w-0 overflow-hidden break-words rounded-[1.5rem] border border-[#e11d2e]/15 bg-[#fff1f2] px-4 py-4 text-sm text-[#9f1239]">
          {saveError}
        </div>
      ) : null}

      <div className="grid gap-5">
        <AdminSection
          title="Eksisterende demoer"
          description="Dette er demoene som allerede er registrert i prosjektet. Nye demoer trenger egen business-fil og registrering i business-indeksen."
        >
          <ExistingDemoList businesses={businesses} />
        </AdminSection>

        <AdminSection
          title="Basic business info"
          description="Grunnfelt for demo type, navn, slug, sted og kanaldata. Dette er kjernen i den genererte business-filen."
        >
          <div className="grid gap-3 lg:grid-cols-2">
            <Field label="Demo type">
              <select
                value={draft.demoType}
                onChange={(event) => {
                  const nextType = event.target.value;
                  const nextDraft = normalizeAdminDraft(demoTypeRegistry[nextType].createDraft(), demoTypeRegistry[nextType].createDraft());
                  setDraft(nextDraft);
                  setGeneratedOutput(null);
                  setCopyStatus("");
                  setAutofillError("");
                  setAutofillNotice("");
                  setExtractedDraft(null);
                  setExtractionModel("");
                }}
                className="rounded-2xl border border-black/8 bg-white px-4 py-3 text-[var(--color-copy)] outline-none"
              >
                {supportedDemoTypes.map((demoType) => (
                  <option key={demoType.id} value={demoType.id}>
                    {demoType.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Internnotater" hint="Lagres i admin-draften, men eksporteres ikke til public business-filen.">
              <Textarea rows="4" value={draft.internalNotes} onChange={(event) => updateField("internalNotes", event.target.value)} />
            </Field>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            <Field label="Bedriftsnavn">
              <Input value={draft.businessName} onChange={(event) => updateField("businessName", event.target.value)} />
            </Field>
            <Field label="Slug" hint={`Auto: ${computedSlug || "ingen slug ennå"}`}>
              <Input value={draft.slug} onChange={(event) => updateField("slug", event.target.value)} />
            </Field>
            <Field label="Preview path">
              <Input value={previewPath} readOnly />
            </Field>
            <Field label="By">
              <Input value={draft.city} onChange={(event) => updateField("city", event.target.value)} />
            </Field>
            <Field label="Område">
              <Input value={draft.area} onChange={(event) => updateField("area", event.target.value)} />
            </Field>
            <Field label="Telefon">
              <Input value={draft.phone} onChange={(event) => updateField("phone", event.target.value)} />
            </Field>
            <Field label="E-post" hint="Kan brukes av AI-autofyll og ved eksport dersom telefon mangler.">
              <Input type="email" value={draft.email} onChange={(event) => updateField("email", event.target.value)} />
            </Field>
            <Field label="Adresse">
              <Input value={draft.address} onChange={(event) => updateField("address", event.target.value)} />
            </Field>
            <Field label="Nettside">
              <Input value={draft.website} onChange={(event) => updateField("website", event.target.value)} />
            </Field>
            <Field label="Facebook">
              <Input value={draft.facebook} onChange={(event) => updateField("facebook", event.target.value)} />
            </Field>
            <Field label="Google rating">
              <Input value={draft.googleRating} onChange={(event) => updateField("googleRating", event.target.value)} />
            </Field>
            <Field label="Antall anmeldelser">
              <Input value={draft.reviewCount} onChange={(event) => updateField("reviewCount", event.target.value)} />
            </Field>
            <Field label="Review source" hint="Brukes i summary og på review-kortene i public preview.">
              <select
                value={draft.reviewSource}
                onChange={(event) => updateField("reviewSource", event.target.value)}
                className="rounded-2xl border border-black/8 bg-white px-4 py-3 text-[var(--color-copy)] outline-none"
              >
                {["Google", "Facebook", "Trustpilot", "Tripadvisor", "Custom"].map((source) => (
                  <option key={source} value={source}>
                    {source}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Logo path" hint="Valgfritt. Bruk Vite public path, f.eks. /images/bilpleie/logo.png">
              <Input value={draft.logoPath} onChange={(event) => updateField("logoPath", event.target.value)} />
            </Field>
          </div>
        </AdminSection>

        <AdminSection
          title="Assets / logo"
          description="Hold logo og skjermbilder samlet. Opplastet logo lagres til public-mappen og brukes direkte i preview og output."
        >
          <div className="grid gap-4 xl:grid-cols-2">
            <AssetUploadCard
            title="Logo upload"
            description="Brukes i preview og i generert business-fil dersom logo er lastet opp."
            emptyText="Ingen logo lastet opp."
            removeLabel="Fjern logo"
            asset={draft.logoUpload}
            onAdd={async (event) => {
              const file = event.target.files?.[0];
              if (!file) {
                return;
              }

              try {
                const asset = await fileToLogoAsset(file);
                const response = await fetch("/api/admin/upload-logo", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    dataUrl: asset.dataUrl,
                    slug: slugify(draft.slug || draft.businessName),
                    businessName: draft.businessName,
                    originalName: asset.name,
                  }),
                });
                  const payload = await parseApiResponse(response);

                if (!response.ok || !payload.ok) {
                  throw new Error(payload.error || "Kunne ikke lagre logo i public-mappen.");
                }

                setDraft((current) => ({
                  ...current,
                  logoPath: payload.publicPath,
                  logoUpload: {
                    ...asset,
                    publicPath: payload.publicPath,
                    fileName: payload.fileName,
                  },
                }));
                clearGeneratedOutput();
                setAutofillError("");
                setAutofillNotice(`Logo lagret til ${payload.publicPath}`);
              } catch (error) {
                setAutofillError(error.message || "Kunne ikke lese logo.");
              } finally {
                event.target.value = "";
              }
            }}
            onRemove={() => {
              setDraft((current) => ({
                ...current,
                logoPath: current.logoUpload?.publicPath === current.logoPath ? "" : current.logoPath,
                logoUpload: null,
              }));
              clearGeneratedOutput();
            }}
            />

            <AssetUploadCard
              title="Hero image"
              description="Lagrer et eget hero-bilde til public-mappen og bruker det i preview og generert demo."
              emptyText="Ingen hero image lastet opp. Standard bilpleie-hero brukes som fallback."
              removeLabel="Fjern hero-bilde"
              asset={draft.heroImageUpload}
              previewClassName="h-40 object-cover"
              onAdd={async (event) => {
                const file = event.target.files?.[0];
                if (!file) {
                  return;
                }

                try {
                  const asset = await fileToLogoAsset(file);
                  const response = await fetch("/api/admin/upload-hero", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                      dataUrl: asset.dataUrl,
                      slug: slugify(draft.slug || draft.businessName),
                      businessName: draft.businessName,
                      originalName: asset.name,
                    }),
                  });
                  const payload = await parseApiResponse(response);

                  if (!response.ok || !payload.ok) {
                    throw new Error(payload.error || "Kunne ikke lagre hero-bilde i public-mappen.");
                  }

                  setDraft((current) => ({
                    ...current,
                    heroImagePath: payload.publicPath,
                    heroImageUpload: {
                      ...asset,
                      publicPath: payload.publicPath,
                      fileName: payload.fileName,
                    },
                  }));
                  clearGeneratedOutput();
                  setAutofillError("");
                  setAutofillNotice(`Hero-bilde lagret til ${payload.publicPath}`);
                } catch (error) {
                  setAutofillError(error.message || "Kunne ikke lese hero-bilde.");
                } finally {
                  event.target.value = "";
                }
              }}
              onRemove={() => {
                setDraft((current) => ({
                  ...current,
                  heroImagePath: current.heroImageUpload?.publicPath === current.heroImagePath ? "" : current.heroImagePath,
                  heroImageUpload: null,
                }));
                clearGeneratedOutput();
              }}
            />
          </div>
        </AdminSection>

        <AdminSection title="Hero" description="Disse feltene styrer toppseksjonen i den offentlige demoen.">
          <div className="grid gap-3 lg:grid-cols-2">
            <Field label="Hero kicker">
              <Input value={draft.heroKicker} onChange={(event) => updateField("heroKicker", event.target.value)} />
            </Field>
            <Field label="Hero image path" hint="Valgfritt. Bruk Vite public path eller ekstern URL. Opplastet hero-bilde overstyrer dette feltet.">
              <Input value={draft.heroImagePath} onChange={(event) => updateField("heroImagePath", event.target.value)} />
            </Field>
            <Field label="Hero headline">
              <Input value={draft.heroHeadline} onChange={(event) => updateField("heroHeadline", event.target.value)} />
            </Field>
            <Field label="Hero subtext">
              <Textarea rows="4" value={draft.heroSubtext} onChange={(event) => updateField("heroSubtext", event.target.value)} />
            </Field>
          </div>
        </AdminSection>

        <AdminSection title="Tjenester" description="Radbasert redigering. Hver rad blir ett objekt i `servicesSection.items`.">
          <ServiceRows
            items={draft.services}
            onChange={(index, field, value) => updateRow("services", index, field, value)}
            onAdd={() => addRow("services", activeType.createEmptyService)}
            onRemove={(index) => removeRow("services", index)}
          />
        </AdminSection>

        <AdminSection title="Priser" description="Radbasert redigering. Hver rad blir ett objekt i `pricingSection.items`.">
          <PriceRows
            items={draft.prices}
            onChange={(index, field, value) => updateRow("prices", index, field, value)}
            onAdd={() => addRow("prices", activeType.createEmptyPrice)}
            onRemove={(index) => removeRow("prices", index)}
          />
        </AdminSection>

        <AdminSection title="Reviews" description="Review source, rating-signaler og radbaserte anmeldelser samles her for bedre oversikt.">
          <ReviewRows
            items={draft.reviews}
            onChange={(index, field, value) => updateRow("reviews", index, field, value)}
            onAdd={() => addRow("reviews", activeType.createEmptyReview)}
            onRemove={(index) => removeRow("reviews", index)}
          />
        </AdminSection>

        <AdminSection
          title="Gallery / images"
          description="Last opp og organiser referanseskjermbilder for nettside, priser, anmeldelser og kontakt. Disse brukes som grunnlag for AI-autofyll."
        >
          <div className="grid gap-4">
            {screenshotGroups.map((group) => (
              <ScreenshotGroup
                key={group.key}
                label={group.label}
                files={draft.screenshots[group.key]}
                onAdd={async (event) => {
                  const files = Array.from(event.target.files ?? []);
                  await addScreenshots(group.key, files);
                  event.target.value = "";
                }}
                onRemove={(screenshotId) => removeScreenshot(group.key, screenshotId)}
              />
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={runAutofill} disabled={autofillLoading} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
              {autofillLoading ? "Autofyll kjører..." : "Autofyll fra screenshots"}
            </button>
            <span className="self-center text-sm text-[var(--color-copy-muted)]">{uploadedScreenshotCount} bilde(r) valgt</span>
          </div>

          {autofillError ? (
            <div className="mt-4 rounded-2xl border border-[#e11d2e]/15 bg-[#fff1f2] px-4 py-3 text-sm text-[#9f1239]">
              {autofillError}
            </div>
          ) : null}

          {autofillNotice ? (
            <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              {autofillNotice}
            </div>
          ) : null}

          {extractedDraft ? (
            <div className="mt-5 grid gap-4">
              <div className="rounded-[1.5rem] border border-emerald-200 bg-emerald-50/80 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[var(--color-copy)]">AI extraction ready</h3>
                    <p className="mt-1 text-sm text-[var(--color-copy-muted)]">
                      {extractionModel ? `Modell: ${extractionModel}. ` : ""}
                      Gå gjennom de oppdagede feltene før du bruker dem i draften.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button type="button" onClick={applyAutofill} className="btn-primary px-5 py-3 text-sm">
                      Apply autofill
                    </button>
                    <button type="button" onClick={() => setExtractedDraft(null)} className="btn-secondary px-5 py-3 text-sm">
                      Forkast uttrekk
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {extractedSummary.length ? (
                    extractedSummary.map((item) => (
                      <div key={item.label} className="rounded-2xl border border-black/6 bg-white px-4 py-3">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-copy-muted)]">{item.label}</p>
                        <p className="mt-2 text-sm leading-6 text-[var(--color-copy)] whitespace-pre-wrap">{item.value}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-[var(--color-copy-muted)]">Ingen sikre felter ble ekstrahert.</p>
                  )}
                </div>

                <div className="mt-4 rounded-2xl border border-black/6 bg-white p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-copy-muted)]">Interne detaljer / rådata</p>
                <pre className="mt-3 max-h-[22rem] overflow-auto whitespace-pre-wrap break-words text-sm text-[var(--color-copy)]">
                  <code>{JSON.stringify(extractedDraft, null, 2)}</code>
                  </pre>
                </div>
              </div>
            </div>
          ) : null}
        </AdminSection>

        <AdminSection
          title="Internal notes / output"
          description="Validering, registrering og generert business-fil holdes samlet nederst slik at eksporten blir enkel å kontrollere."
        >
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={generateOutput} disabled={saveLoading} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
              {saveLoading ? "Lagrer demo..." : "Generer business-fil"}
            </button>
            <button type="button" onClick={resetDraft} className="btn-secondary">
              Nullstill draft
            </button>
          </div>

          <div className="mt-5 grid gap-3">
            {validationMessages.length ? (
              validationMessages.map((message) => (
                <div key={message} className="rounded-2xl border border-[#e11d2e]/15 bg-[#fff1f2] px-4 py-3 text-sm text-[#9f1239]">
                  {message}
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                Obligatoriske felt er fylt ut nok til å generere en business-fil.
              </div>
            )}
          </div>

          {generatedOutput ? (
            <div className="mt-5 grid gap-4">
              <div className="rounded-[1.5rem] border border-black/6 bg-[var(--color-soft)] p-4">
                <h3 className="text-lg font-bold text-[var(--color-copy)]">Fallback / debug output</h3>
                <p className="mt-2 text-sm text-[var(--color-copy-muted)]">
                  Generate business-fil lagrer na business-filen og oppdaterer registry automatisk. Kodetabellen under beholdes som fallback og inspeksjon.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-black/6 bg-[var(--color-soft)] p-4">
                <h3 className="text-lg font-bold text-[var(--color-copy)]">Registrering</h3>
                <p className="mt-2 text-sm text-[var(--color-copy-muted)]">Denne informasjonen brukes automatisk av backend-saveflyten.</p>
                <p className="mt-1 text-sm text-[var(--color-copy-muted)]">Importlinje:</p>
                <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-2xl bg-white p-4 text-sm text-[var(--color-copy)]">
                  <code>{generatedOutput.importCode}</code>
                </pre>
                <p className="mt-3 text-sm text-[var(--color-copy-muted)]">Registry-registrering:</p>
                <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-2xl bg-white p-4 text-sm text-[var(--color-copy)]">
                  <code>{generatedOutput.registerCode}</code>
                </pre>
              </div>

              <div className="rounded-[1.5rem] border border-black/6 bg-[var(--color-soft)] p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[var(--color-copy)]">Business-fil output</h3>
                    <p className="mt-1 text-sm text-[var(--color-copy-muted)]">Filnavn: <code>{generatedOutput.fileName}</code></p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button type="button" onClick={copyOutput} className="btn-secondary px-5 py-3 text-sm">
                      Kopier output
                    </button>
                    <button type="button" onClick={downloadOutput} className="btn-primary px-5 py-3 text-sm">
                      Last ned fil
                    </button>
                  </div>
                </div>
                {copyStatus ? <p className="mt-3 text-sm text-[var(--color-copy-muted)]">{copyStatus}</p> : null}
                <pre className="mt-4 max-h-[36rem] overflow-auto whitespace-pre-wrap break-words rounded-2xl bg-white p-4 text-sm text-[var(--color-copy)]">
                  <code>{generatedOutput.moduleCode}</code>
                </pre>
              </div>
            </div>
          ) : null}
        </AdminSection>
      </div>

      {showPreview ? (
        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-copy)]">Preview</h2>
              <p className="mt-1 text-sm text-[var(--color-copy-muted)]">
                Previewen bruker den samme `BusinessPage`-komponenten som offentlige demoer.
              </p>
            </div>
            <a href={previewPath} className="btn-secondary px-5 py-3 text-sm">
              Test route pattern
            </a>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-black/6 bg-white">
            <BusinessPage business={previewBusiness} />
          </div>
        </div>
      ) : null}
      </div>
    </main>
  );
}
