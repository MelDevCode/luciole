/** @type {import('next').NextConfig} */
const nextConfig = {
  // In development, Next.js only lets "localhost" load its JavaScript.
  // On Windows the browser sometimes uses 127.0.0.1 or [::1] instead, so we allow those too.
  // Without this the page shows, but nothing interactive works (no date, no quote).
  allowedDevOrigins: ["127.0.0.1", "[::1]"],
  experimental: {
    agentFeedback: true,
  },
};

export default nextConfig;
