export const DEFAULT_SITE_URL = "https://kavya-labs-sand.vercel.app";

/**
 * Resolves the canonical site URL safely for metadataBase, robots, and sitemap,
 * handling accidental quotes, missing protocol, or malformed env values.
 */
export function getSiteUrl() {
  const candidates = [
    process.env.NEXTAUTH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
    DEFAULT_SITE_URL,
  ];

  for (const raw of candidates) {
    if (typeof raw !== "string") continue;
    const cleaned = raw.trim().replace(/^['"]+|['"]+$/g, "").trim();
    if (!cleaned) continue;

    const withProtocol = /^https?:\/\//i.test(cleaned)
      ? cleaned
      : `https://${cleaned}`;

    try {
      return new URL(withProtocol);
    } catch {
      continue;
    }
  }

  return new URL(DEFAULT_SITE_URL);
}
