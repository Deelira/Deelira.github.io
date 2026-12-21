/* Núcleo puro do painel do portfólio: validação, paleta e sugestões do PDF.
   Roda no navegador e nos testes Node, sem rede e sem segredo. */

export const PDF_LIMITS = Object.freeze({
  maxBytes: 30 * 1024 * 1024,
  maxPages: 40,
  maxDimension: 1600,
  thumbDimension: 520,
  quality: 0.86,
});

export function slugify(value) {
  return String(value || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "").slice(0, 72) || "identidade";
}

export function validatePdfMeta({ name = "", type = "", size = 0, header = "" } = {}) {
  const errors = [];
  if (!/\.pdf$/i.test(name) && type !== "application/pdf") errors.push("Envie um arquivo PDF.");
  if (type && type !== "application/pdf" && type !== "application/octet-stream") {
    errors.push("O arquivo não parece ser um PDF.");
  }
  if (!size) errors.push("O PDF está vazio.");
  if (size > PDF_LIMITS.maxBytes) errors.push("O PDF passa de 30 MB. Exporte uma versão menor e tente de novo.");
  if (header && !header.startsWith("%PDF-")) errors.push("O conteúdo do arquivo não é um PDF válido.");
  return { ok: errors.length === 0, errors };
}

export function validatePageCount(pages) {
  if (!Number.isInteger(pages) || pages < 1) return { ok: false, error: "Não consegui ler as páginas do PDF." };
  if (pages > PDF_LIMITS.maxPages) {
    return { ok: false, error: `O PDF tem ${pages} páginas. O limite é ${PDF_LIMITS.maxPages} para não travar o celular.` };
  }
  return { ok: true, error: "" };
}

export function scaledSize(width, height, maxDimension = PDF_LIMITS.maxDimension) {
  const w = Math.max(1, Number(width) || 1);
  const h = Math.max(1, Number(height) || 1);
  const scale = Math.min(1, maxDimension / Math.max(w, h));
  return {
    width: Math.max(1, Math.round(w * scale)),
    height: Math.max(1, Math.round(h * scale)),
    scale,
  };
}

function rgbToHex(r, g, b) {
  return "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("").toUpperCase();
}

function saturation(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  return max === 0 ? 0 : (max - min) / max;
}

function luminance(r, g, b) {
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

/**
 * Extrai paleta de amostras RGBA já reduzidas. Quantiza em cubos de cor,
 * pesa saturação e frequência, e evita devolver seis tons quase iguais.
 * Branco/off-white e preto/marrom entram se forem dominantes de verdade.
 */
export function extractPalette(samples, limit = 6) {
  const buckets = new Map();
  for (const sample of samples || []) {
    const data = sample?.data || sample;
    if (!data || data.length < 4) continue;
    const step = Math.max(4, Math.floor(data.length / 4 / 9000) * 4);
    for (let i = 0; i + 3 < data.length; i += step) {
      const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
      if (a < 180) continue;
      const key = [r >> 4, g >> 4, b >> 4].join("-");
      const sat = saturation(r, g, b);
      const lum = luminance(r, g, b);
      const weight = 1 + sat * 2.4 + (lum > 0.92 || lum < 0.08 ? -0.25 : 0.25);
      const bucket = buckets.get(key) || { r: 0, g: 0, b: 0, weight: 0, count: 0 };
      bucket.r += r * weight; bucket.g += g * weight; bucket.b += b * weight;
      bucket.weight += weight; bucket.count += 1;
      buckets.set(key, bucket);
    }
  }

  const ranked = [...buckets.values()]
    .map((b) => ({
      r: b.r / b.weight, g: b.g / b.weight, b: b.b / b.weight,
      score: b.weight, count: b.count,
    }))
    .sort((a, b) => b.score - a.score);

  const chosen = [];
  for (const color of ranked) {
    const tooClose = chosen.some((c) => {
      const dr = c.r - color.r, dg = c.g - color.g, db = c.b - color.b;
      return Math.sqrt(dr * dr + dg * dg + db * db) < 42;
    });
    if (!tooClose) chosen.push(color);
    if (chosen.length >= limit) break;
  }
  return chosen.map((c) => ({ name: "", hex: rgbToHex(c.r, c.g, c.b) }));
}

export function cleanPdfText(text) {
  return String(text || "")
    .replace(/\u0000/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function suggestIdentityFromPdf({ filename = "", metadata = {}, pageTexts = [] } = {}) {
  const fromFile = filename
    .replace(/\.pdf$/i, "")
    .replace(/^[0-9a-f]{8}-[0-9a-f-]{27,}-?/i, "")
    .replace(/identidade[ _-]*visual[ _-]*/gi, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const normalizedName = fromFile === fromFile.toUpperCase() ? fromFile.toLowerCase() : fromFile;
  const titleCase = normalizedName.replace(/(^|\s)(\S)/g, (_, space, c) => space + c.toUpperCase());
  const lines = pageTexts.flatMap((t) => cleanPdfText(t).split("\n"))
    .map((l) => l.trim()).filter(Boolean);
  const useful = lines.filter((l) =>
    l.length >= 18 && l.length <= 260 && l.toLowerCase() !== titleCase.toLowerCase() &&
    !/^(página|page)\s*\d+$/i.test(l) &&
    !/identidade visual/i.test(l)
  );
  const slogan = lines.find((l) => l.length >= 12 && l.length <= 90 && /[·|—–-]/.test(l)) || "";
  const typographyLine = lines.find((l) => /tipografia|fontes?/i.test(l) && l.length <= 140) || "";
  return {
    name: titleCase || cleanPdfText(metadata.Title || "") || "Nova identidade",
    slogan,
    description: useful[0] || "",
    typography: typographyLine.replace(/^.*?(tipografia|fontes?)\s*[:\-–—]?\s*/i, "").trim(),
    tags: ["Logotipo e versões", "Paleta de cores", "Tipografia", "Aplicações da identidade"],
  };
}

export function normalizePalette(palette) {
  const seen = new Set();
  const out = [];
  for (const item of Array.isArray(palette) ? palette : []) {
    const hex = String(item?.hex || item || "").trim().toUpperCase();
    if (!/^#[0-9A-F]{6}$/.test(hex) || seen.has(hex)) continue;
    seen.add(hex);
    out.push({ name: String(item?.name || "").trim().slice(0, 48), hex });
    if (out.length >= 10) break;
  }
  return out;
}

export function moveItem(list, from, to) {
  const copy = [...(list || [])];
  if (from < 0 || from >= copy.length || to < 0 || to >= copy.length) return copy;
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy.map((entry, index) => entry && typeof entry === "object" ? { ...entry, order: index + 1 } : entry);
}

export function sortedVisible(list) {
  return [...(list || [])]
    .filter((item) => item && item.visible !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}

export function validateContent(content) {
  const errors = [];
  if (!content || typeof content !== "object" || Array.isArray(content)) return ["Conteúdo inválido."];
  if (!content.hero?.title?.trim()) errors.push("O título principal não pode ficar vazio.");
  for (const price of content.pricing || []) {
    if (!price.title?.trim()) errors.push("Todo pacote precisa de título.");
    if (!Number.isFinite(Number(price.price)) || Number(price.price) < 0) {
      errors.push(`Preço inválido em ${price.title || "pacote"}.`);
    }
  }
  for (const link of content.contact?.links || []) {
    if (link.href && !/^(https?:\/\/|mailto:|tel:|#|\/)/i.test(link.href)) {
      errors.push(`Link inválido em ${link.label || "contato"}.`);
    }
  }
  return errors;
}

export function formatBRL(value) {
  const number = Number(value) || 0;
  return number.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
}
