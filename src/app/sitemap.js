const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export default function sitemap() {
  return [{ url: `${base}/`, changeFrequency: "monthly", priority: 1 }];
}
