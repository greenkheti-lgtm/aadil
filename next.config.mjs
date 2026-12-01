/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static site in /out — host anywhere (Vercel, Netlify, GitHub Pages)
  images: { unoptimized: true },
};
export default nextConfig;
