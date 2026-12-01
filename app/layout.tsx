import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/eb-garamond/400.css";
import "@fontsource/eb-garamond/400-italic.css";
import "@fontsource/parisienne/400.css";
import "@fontsource/amiri/arabic-400.css";
import "@fontsource/amiri/arabic-700.css";
import "@fontsource/noto-nastaliq-urdu/arabic-700.css";
import "./globals.css";
import { wedding } from "@/lib/wedding";

const title = `${wedding.groom.short} weds ${wedding.bride.short}`;
const description = `Insha Allah — join us for the Nikah on ${wedding.dateLabel}. Dawat-e-Walima on Friday, 18 December 2026 at ${wedding.venue.title}, Jaipur.`;

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to your final domain so WhatsApp/Facebook previews show the image.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  ),
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3d0d17",
  colorScheme: "only light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="intro-active">
        <noscript>
          <style>{`.intro{display:none!important}body{overflow:auto!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
