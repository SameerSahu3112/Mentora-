const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://mentora-phi-plum.vercel.app"
).replace(/\/+$/, "");

export default function sitemap() {
  const routes = ["", "/courses", "/about", "/contact", "/testimonials", "/auth/signup"];
  const now = new Date();

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/courses" ? 0.9 : 0.6,
  }));
}
