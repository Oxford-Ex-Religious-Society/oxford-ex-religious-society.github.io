import type { NextConfig } from "next";

/**
 * Static export configuration.
 *
 * `next build` writes a fully static site to `out/`, which can be uploaded
 * as-is to University of Oxford IT Services club web hosting (or any static
 * host such as Vercel). No server, database or API routes are required.
 *
 * If the site is served from a sub-directory (e.g. https://example.ox.ac.uk/exrel/),
 * set NEXT_PUBLIC_BASE_PATH="/exrel" at build time.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  // Emit /about/index.html etc. so plain Apache hosting resolves clean URLs.
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
