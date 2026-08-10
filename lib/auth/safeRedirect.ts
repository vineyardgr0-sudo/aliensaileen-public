const FALLBACK_PATH = "/";
const INVALID_PATH_CHARACTERS = /[\\\u0000-\u001f\u007f]/;
const ABSOLUTE_SCHEME = /^[a-z][a-z\d+.-]*:/i;

function decodeForValidation(value: string): string | null {
  let decoded = value;

  try {
    for (let pass = 0; pass < 2; pass += 1) {
      const next = decodeURIComponent(decoded);
      if (next === decoded) break;
      decoded = next;
    }
    return decoded;
  } catch {
    return null;
  }
}

export function safeRedirect(
  rawPath: string | null | undefined,
  fallback = FALLBACK_PATH,
): string {
  if (!rawPath) return fallback;

  const decoded = decodeForValidation(rawPath);
  if (!decoded) return fallback;
  if (INVALID_PATH_CHARACTERS.test(decoded)) return fallback;
  if (ABSOLUTE_SCHEME.test(decoded)) return fallback;
  if (!decoded.startsWith("/") || decoded.startsWith("//")) return fallback;

  const base = new URL("https://public-showcase.invalid");
  const resolved = new URL(decoded, base);
  if (resolved.origin !== base.origin) return fallback;

  return decoded;
}

