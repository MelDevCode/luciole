/** @type {import('next').NextConfig} */
const nextConfig = {
  // In development, Next.js only lets "localhost" load its JavaScript.
  // On Windows the browser sometimes uses 127.0.0.1 or [::1] instead, so we allow those too.
  // Without this the page shows, but nothing interactive works (no date, no quote).
  allowedDevOrigins: ["127.0.0.1", "[::1]"],
  // While developing, don't keep resized images: a redrawn icon with the same
  // file name shows at once (in production the default cache stays on).
  images: process.env.NODE_ENV === "development" ? { minimumCacheTTL: 0 } : {},
  // Old addresses after the move to Apprendre · Outils · Mon carnet (Dec 2026)
  async redirects() {
    return [
      { source: "/phonetique/transcription", destination: "/transcrire", permanent: true },
      { source: "/phonetique/faux-amis", destination: "/vocabulaire/faux-amis", permanent: true },
      { source: "/grammaire", destination: "/apprendre", permanent: false },   // temporary: until Grammaire exists
    ];
  },
  experimental: {
    agentFeedback: true,
  },
};

export default nextConfig;
