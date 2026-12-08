const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://mentora-phi-plum.vercel.app"
).replace(/\/+$/, "");

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/student", "/student/", "/teacher", "/teacher/", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
