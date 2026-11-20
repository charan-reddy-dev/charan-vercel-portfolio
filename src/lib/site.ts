// Canonical origin. On Vercel this resolves to the production domain automatically
// (VERCEL_PROJECT_PRODUCTION_URL is set for every deployment); locally it's the dev server.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3123";
