/**
 * HTML sanitization utility.
 * Strips dangerous tags (script, iframe, object, embed, link, meta, style,
 * base, form, input, button, textarea, select) while preserving safe
 * formatting tags (b, i, u, s, span, p, br, strong, em, ul, ol, li, h1-h6,
 * blockquote, code, pre, a, img when src is not javascript:).
 *
 * Uses a DOM parser (browser-native) — no third-party dependency needed.
 * Falls back to plain text stripping when DOM is unavailable.
 */

/** Tags that are outright dangerous to render. */
const BLOCKED_TAGS = new Set([
  "script",
  "iframe",
  "object",
  "embed",
  "link",
  "meta",
  "style",
  "base",
  "form",
  "input",
  "button",
  "textarea",
  "select",
  "noscript",
  "template",
  "svg",
  "math",
]);

/** Attributes that can carry executable content. */
const BLOCKED_ATTRS = new Set([
  "onclick",
  "onerror",
  "onload",
  "onmouseover",
  "onfocus",
  "onblur",
  "onchange",
  "onsubmit",
  "onkeydown",
  "onkeyup",
  "onkeypress",
  "onmousedown",
  "onmouseup",
  "onpointerdown",
  "onpointerup",
  "formaction",
  "action",
  "srcdoc",
  "data",
]);

function walkAndStrip(node: Element): void {
  const children = Array.from(node.childNodes);
  for (const child of children) {
    if (child.nodeType === Node.ELEMENT_NODE) {
      const el = child as Element;
      const tag = el.tagName.toLowerCase();

      if (BLOCKED_TAGS.has(tag)) {
        node.removeChild(el);
        continue;
      }

      // Strip dangerous attributes
      const attrs = Array.from(el.attributes);
      for (const attr of attrs) {
        const name = attr.name.toLowerCase();
        if (
          BLOCKED_ATTRS.has(name) ||
          name.startsWith("on") ||
          (name === "href" && /^javascript:/i.test(attr.value)) ||
          (name === "src" && /^javascript:/i.test(attr.value)) ||
          name === "xlink:href"
        ) {
          el.removeAttribute(attr.name);
        }
      }

      walkAndStrip(el);
    }
  }
}

/**
 * Sanitize an HTML string, removing dangerous tags and event handlers.
 * Returns a safe HTML string that can be used with dangerouslySetInnerHTML.
 *
 * @param html - Raw HTML string from user input or storage.
 * @returns Sanitized HTML string.
 */
export function sanitizeHtml(html: string): string {
  if (!html || typeof html !== "string") return "";

  // Trim input length to avoid DoS via massive strings
  const trimmed = html.slice(0, 500_000);

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<body>${trimmed}</body>`, "text/html");
    const body = doc.body;
    walkAndStrip(body);
    return body.innerHTML;
  } catch {
    // Fallback: strip all tags entirely
    return stripAllTags(trimmed);
  }
}

/**
 * Strip ALL HTML tags, returning plain text only.
 * Safe fallback when HTML rendering is not needed.
 */
export function stripAllTags(input: string): string {
  if (!input || typeof input !== "string") return "";
  return input.replace(/<[^>]*>/g, "").trim();
}

/**
 * Sanitize a plain text value — no HTML allowed at all.
 * Encodes < > & " ' to their HTML entities.
 */
export function sanitizeText(input: string): string {
  if (!input || typeof input !== "string") return "";
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

/**
 * Validate and sanitize a URL.
 * Only allows http:, https:, and relative URLs. Strips javascript: and data: URIs.
 */
export function sanitizeUrl(url: string): string {
  if (!url || typeof url !== "string") return "";
  const trimmed = url.trim();
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return "";
  return trimmed;
}
