export default function robots() {
  const baseUrl =
    process.env.NEXTAUTH_URL || "https://kavya-labs-sand.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/dashboard", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
