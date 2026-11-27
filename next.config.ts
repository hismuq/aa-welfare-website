import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML/CSS site to /out
// that can be hosted on Vercel, Netlify, GitHub Pages, Hostinger or any web host.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
