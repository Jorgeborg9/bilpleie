import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const envFilePath = path.join(projectRoot, ".env");

try {
  process.loadEnvFile(envFilePath);
} catch {
  // Allow shell-provided env vars or missing local .env without crashing startup.
}

const PORT = Number(process.env.ADMIN_API_PORT || 8787);
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_AUTOFILL_MODEL || "gpt-4.1-mini";
const logosPublicDir = path.join(projectRoot, "public", "images", "bilpleie", "logos");
const heroesPublicDir = path.join(projectRoot, "public", "images", "bilpleie", "heroes");
const businessesDir = path.join(projectRoot, "src", "data", "businesses");
const businessesIndexPath = path.join(businessesDir, "index.js");

const bilpleieDraftSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    businessName: { type: "string" },
    slug: { type: "string" },
    city: { type: "string" },
    area: { type: "string" },
    phone: { type: "string" },
    email: { type: "string" },
    address: { type: "string" },
    website: { type: "string" },
    facebook: { type: "string" },
    googleRating: { type: "string" },
    reviewCount: { type: "string" },
    reviewSource: { type: "string" },
    logoPath: { type: "string" },
    heroHeadline: { type: "string" },
    heroSubtext: { type: "string" },
    services: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          title: { type: "string" },
          price: { type: "string" },
          description: { type: "string" },
        },
        required: ["title", "price", "description"],
      },
    },
    prices: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          title: { type: "string" },
          price: { type: "string" },
          description: { type: "string" },
        },
        required: ["title", "price", "description"],
      },
    },
    reviews: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          name: { type: "string" },
          quote: { type: "string" },
        },
        required: ["name", "quote"],
      },
    },
    internalNotes: { type: "string" },
  },
  required: [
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
    "services",
    "prices",
    "reviews",
    "internalNotes",
  ],
};

function setCorsHeaders(response) {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS, GET");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function sendJson(response, statusCode, payload) {
  setCorsHeaders(response);
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

function parseJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";

    request.on("data", (chunk) => {
      body += chunk;

      if (body.length > 25 * 1024 * 1024) {
        reject(new Error("Request body is too large."));
        request.destroy();
      }
    });

    request.on("end", () => {
      try {
        resolve(JSON.parse(body || "{}"));
      } catch {
        reject(new Error("Invalid JSON body."));
      }
    });

    request.on("error", reject);
  });
}

function slugify(value) {
  return (value ?? "")
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getImageExtensionFromMime(mimeType) {
  const mimeMap = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/svg+xml": "svg",
    "image/avif": "avif",
  };

  return mimeMap[mimeType] ?? null;
}

function parseDataUrl(dataUrl) {
  const match = /^data:([^;]+);base64,(.+)$/.exec(dataUrl ?? "");
  if (!match) {
    throw new Error("Invalid image data URL.");
  }

  const mimeType = match[1];
  const base64Data = match[2];
  const extension = getImageExtensionFromMime(mimeType);

  if (!extension) {
    throw new Error(`Unsupported image type: ${mimeType}`);
  }

  return {
    mimeType,
    extension,
    buffer: Buffer.from(base64Data, "base64"),
  };
}

async function savePublicImage({ dataUrl, slug, businessName, originalName, kind, publicDir, publicBasePath, defaultBaseName }) {
  const { extension, buffer } = parseDataUrl(dataUrl);
  const baseName = slugify(slug || businessName || originalName || defaultBaseName) || defaultBaseName;
  const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}`;
  const fileName = `${baseName}-${uniqueSuffix}.${extension}`;
  const absolutePath = path.join(publicDir, fileName);
  const publicPath = `${publicBasePath}/${fileName}`;

  await fs.mkdir(publicDir, { recursive: true });
  await fs.writeFile(absolutePath, buffer);

  return {
    kind,
    fileName,
    absolutePath,
    publicPath,
  };
}

async function saveLogoImage({ dataUrl, slug, businessName, originalName }) {
  return savePublicImage({
    dataUrl,
    slug,
    businessName,
    originalName,
    kind: "logo",
    publicDir: logosPublicDir,
    publicBasePath: "/images/bilpleie/logos",
    defaultBaseName: "bilpleie-logo",
  });
}

async function saveHeroImage({ dataUrl, slug, businessName, originalName }) {
  return savePublicImage({
    dataUrl,
    slug,
    businessName,
    originalName,
    kind: "hero",
    publicDir: heroesPublicDir,
    publicBasePath: "/images/bilpleie/heroes",
    defaultBaseName: "bilpleie-hero",
  });
}

async function fileExists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

function validateSaveDemoPayload(body) {
  if (!body || typeof body !== "object") {
    throw new Error("Invalid save payload.");
  }

  const requiredFields = ["demoType", "fileName", "moduleCode", "importCode", "registerCode", "route"];
  for (const field of requiredFields) {
    if (typeof body[field] !== "string" || body[field].trim() === "") {
      throw new Error(`Missing required field: ${field}`);
    }
  }

  if (body.demoType !== "bilpleie") {
    throw new Error("Only demoType 'bilpleie' is supported.");
  }

  if (!/^[a-z0-9-]+\.js$/i.test(body.fileName)) {
    throw new Error("Invalid business file name.");
  }
}

function updateBusinessesIndex(indexSource, importCode, registerCode) {
  let nextSource = indexSource;
  const businessesPattern = /^const businesses = \[(.*?)\];/ms;

  if (!nextSource.includes(importCode)) {
    const importMatches = [...nextSource.matchAll(/^import .*;$/gm)];
    if (!importMatches.length) {
      throw new Error("Could not find import section in businesses index.");
    }

    const lastImport = importMatches[importMatches.length - 1];
    const insertAt = lastImport.index + lastImport[0].length;
    nextSource = `${nextSource.slice(0, insertAt)}\n${importCode}${nextSource.slice(insertAt)}`;
  }

  const businessesMatch = nextSource.match(businessesPattern);
  if (!businessesMatch) {
    throw new Error("Could not find businesses array in index.");
  }

  const currentItems = businessesMatch[1].trim();
  if (!currentItems.includes(registerCode)) {
    const nextItems = currentItems ? `${currentItems}, ${registerCode}` : registerCode;
    nextSource = nextSource.replace(
      businessesPattern,
      `const businesses = [${nextItems}];`,
    );
  }

  return nextSource;
}

async function saveBusinessDemo({ fileName, moduleCode, importCode, registerCode, route }) {
  const targetPath = path.join(businessesDir, fileName);
  if (await fileExists(targetPath)) {
    const error = new Error(`Business file already exists: ${fileName}`);
    error.statusCode = 409;
    throw error;
  }

  const currentIndexSource = await fs.readFile(businessesIndexPath, "utf8");
  const nextIndexSource = updateBusinessesIndex(currentIndexSource, importCode, registerCode);

  await fs.writeFile(targetPath, moduleCode, "utf8");
  await fs.writeFile(businessesIndexPath, nextIndexSource, "utf8");

  return {
    fileName,
    filePath: path.relative(projectRoot, targetPath),
    indexPath: path.relative(projectRoot, businessesIndexPath),
    route,
  };
}

function extractTextFromResponsePayload(payload) {
  if (typeof payload.output_text === "string" && payload.output_text.trim()) {
    return payload.output_text;
  }

  const parts = [];

  for (const outputItem of payload.output ?? []) {
    for (const content of outputItem.content ?? []) {
      if (typeof content.text === "string") {
        parts.push(content.text);
      }
    }
  }

  return parts.join("\n").trim();
}

function buildInputFromScreenshots(screenshots) {
  const content = [
    {
      type: "input_text",
      text: [
        "Du ekstraherer strukturert informasjon fra skjermbilder for en intern demo-manager for bilpleie.",
        "Svar kun med JSON som matcher schemaet.",
        "Regler:",
        "- Ekstraher bare det som faktisk er synlig i skjermbildene.",
        "- Ikke finn opp fakta.",
        "- Hvis du er usikker, la feltet være tom streng eller tom liste.",
        "- Spraket skal vaere norsk bokmal.",
        "- Services skal vaere korte og kundevennlige.",
        "- Priser skal beholde 'fra' dersom det er synlig.",
        "- Reviews skal inkludere navn og kort sitat hvis synlig.",
        "- reviewSource skal settes til Google, Facebook, Trustpilot, Tripadvisor eller Custom dersom det kan utledes fra skjermbildene.",
        "- Hero copy skal baseres kun pa synlig informasjon.",
        "- internalNotes skal inneholde usikkerhet, manglende data og observasjoner fra skjermbildene.",
      ].join("\n"),
    },
  ];

  for (const screenshot of screenshots) {
    content.push({
      type: "input_text",
      text: `Skjermbildekategori: ${screenshot.group}. Filnavn: ${screenshot.name}.`,
    });
    content.push({
      type: "input_image",
      image_url: screenshot.dataUrl,
    });
  }

  return [
    {
      role: "user",
      content,
    },
  ];
}

async function callOpenAIForDraft({ demoType, screenshots }) {
  if (!OPENAI_API_KEY) {
    const error = new Error("OPENAI_API_KEY is not set.");
    error.statusCode = 500;
    throw error;
  }

  if (demoType !== "bilpleie") {
    const error = new Error("Only demoType 'bilpleie' is supported.");
    error.statusCode = 400;
    throw error;
  }

  const payload = {
    model: OPENAI_MODEL,
    input: buildInputFromScreenshots(screenshots),
    text: {
      format: {
        type: "json_schema",
        name: "bilpleie_autofill",
        strict: true,
        schema: bilpleieDraftSchema,
      },
    },
  };

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    const error = new Error(`OpenAI request failed: ${response.status} ${errorText}`);
    error.statusCode = response.status;
    throw error;
  }

  const responsePayload = await response.json();
  const outputText = extractTextFromResponsePayload(responsePayload);

  if (!outputText) {
    const error = new Error("OpenAI returned an empty response.");
    error.statusCode = 502;
    throw error;
  }

  try {
    return {
      draft: JSON.parse(outputText),
      model: OPENAI_MODEL,
    };
  } catch {
    const error = new Error("OpenAI returned invalid JSON.");
    error.statusCode = 502;
    throw error;
  }
}

const server = http.createServer(async (request, response) => {
  setCorsHeaders(response);

  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }

  if (request.url === "/health" && request.method === "GET") {
    sendJson(response, 200, {
      ok: true,
      hasOpenAiKey: Boolean(OPENAI_API_KEY),
      envFilePath,
    });
    return;
  }

  if (request.url === "/api/admin/extract-demo-data" && request.method === "POST") {
    try {
      const body = await parseJsonBody(request);
      const screenshots = Array.isArray(body.screenshots) ? body.screenshots : [];

      if (!screenshots.length) {
        sendJson(response, 400, { error: "No screenshots were provided." });
        return;
      }

      const result = await callOpenAIForDraft({
        demoType: body.demoType,
        screenshots,
      });

      sendJson(response, 200, {
        ok: true,
        ...result,
      });
      return;
    } catch (error) {
      sendJson(response, error.statusCode || 500, {
        ok: false,
        error: error.message || "Unknown API error.",
      });
      return;
    }
  }

  if (request.url === "/api/admin/upload-logo" && request.method === "POST") {
    try {
      const body = await parseJsonBody(request);
      if (!body?.dataUrl) {
        sendJson(response, 400, { ok: false, error: "No logo image was provided." });
        return;
      }

      const result = await saveLogoImage({
        dataUrl: body.dataUrl,
        slug: body.slug,
        businessName: body.businessName,
        originalName: body.originalName,
      });

      sendJson(response, 200, {
        ok: true,
        ...result,
      });
      return;
    } catch (error) {
      sendJson(response, 400, {
        ok: false,
        error: error.message || "Could not save logo image.",
      });
      return;
    }
  }

  if (request.url === "/api/admin/upload-hero" && request.method === "POST") {
    try {
      const body = await parseJsonBody(request);
      if (!body?.dataUrl) {
        sendJson(response, 400, { ok: false, error: "No hero image was provided." });
        return;
      }

      const result = await saveHeroImage({
        dataUrl: body.dataUrl,
        slug: body.slug,
        businessName: body.businessName,
        originalName: body.originalName,
      });

      sendJson(response, 200, {
        ok: true,
        ...result,
      });
      return;
    } catch (error) {
      sendJson(response, 400, {
        ok: false,
        error: error.message || "Could not save hero image.",
      });
      return;
    }
  }

  if (request.url === "/api/admin/save-demo" && request.method === "POST") {
    try {
      const body = await parseJsonBody(request);
      validateSaveDemoPayload(body);

      const result = await saveBusinessDemo({
        fileName: body.fileName,
        moduleCode: body.moduleCode,
        importCode: body.importCode,
        registerCode: body.registerCode,
        route: body.route,
      });

      sendJson(response, 200, {
        ok: true,
        ...result,
      });
      return;
    } catch (error) {
      sendJson(response, error.statusCode || 400, {
        ok: false,
        error: error.message || "Could not save demo.",
      });
      return;
    }
  }

  sendJson(response, 404, { error: "Not found." });
});

server.listen(PORT, () => {
  console.log(`Admin API listening on http://localhost:${PORT}`);
});
