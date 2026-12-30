const dev = process.env.NODE_ENV === "development";
const tag = Boolean(process.env.NEXT_PUBLIC_GTAG_ID);
const google = tag ? " https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  outputFileTracingIncludes: { "/**/opengraph-image": ["./src/assets/**"] },
  async redirects() {
    return [
      { source: "/law", destination: "/law-firm-websites", permanent: false },
      { source: "/contact", destination: "/book", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}${google}`,
              "style-src 'self' 'unsafe-inline'",
              "font-src 'self'",
              `img-src 'self' data: blob:${google}`,
              `connect-src 'self'${dev ? " ws:" : ""}${google}`,
              `frame-src 'self'${tag ? " https://td.doubleclick.net https://www.googletagmanager.com" : ""}`,
              "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
