export function slugify(value) {
  return (value ?? "")
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function toPhoneHref(value) {
  const digits = (value ?? "").replace(/[^\d+]/g, "");
  if (!digits) {
    return "";
  }

  return digits.startsWith("+") ? `tel:${digits}` : `tel:+47${digits.replace(/\D/g, "")}`;
}

export function toEmailHref(value) {
  return value ? `mailto:${value}` : "";
}

export function compactObject(value) {
  if (Array.isArray(value)) {
    return value
      .map(compactObject)
      .filter((item) => item !== undefined && item !== null && !(typeof item === "object" && !Array.isArray(item) && Object.keys(item).length === 0));
  }

  if (!value || typeof value !== "object") {
    return value;
  }

  const next = Object.entries(value).reduce((acc, [key, current]) => {
    const compacted = compactObject(current);

    if (compacted === undefined || compacted === null) {
      return acc;
    }

    if (typeof compacted === "string" && compacted.trim() === "") {
      return acc;
    }

    if (Array.isArray(compacted) && compacted.length === 0) {
      return acc;
    }

    if (typeof compacted === "object" && !Array.isArray(compacted) && Object.keys(compacted).length === 0) {
      return acc;
    }

    acc[key] = compacted;
    return acc;
  }, {});

  return next;
}

export function toModuleIdentifier(slug, fallback = "bilpleieDemo") {
  const normalized = slugify(slug).replace(/-([a-z0-9])/g, (_, char) => char.toUpperCase());
  if (!normalized) {
    return fallback;
  }

  return normalized.replace(/^[^a-zA-Z_$]+/, "") || fallback;
}

export function serializeModule(variableName, data) {
  return `const ${variableName} = ${JSON.stringify(data, null, 2)};\n\nexport default ${variableName};\n`;
}
