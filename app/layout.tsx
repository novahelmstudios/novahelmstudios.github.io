import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { site } from "@/lib/site";
import "./globals.css";
const rajdhani = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/rajdhani/files/rajdhani-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/rajdhani/files/rajdhani-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/rajdhani/files/rajdhani-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-rajdhani",
  display: "swap",
  adjustFontFallback: false,
});
const play = localFont({
  src: "../node_modules/@fontsource/play/files/play-latin-400-normal.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-play",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: "%s — NovaHelm Studios" },
  description:
    "Independent game development studio based in Pakistan. Atmospheric worlds, immersive storytelling, and Stillness Below.",
  alternates: { canonical: "/" },
  icons: { icon: "/icon1.png", apple: "/apple-icon.png" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    images: ["/social-card.png"],
  },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#0b0b13" };
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${rajdhani.variable} ${play.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: site.name,
              url: site.url,
              email: site.email,
              logo: site.url + "/logo.png",
              sameAs: site.socials.map((s) => s.url),
            }),
          }}
        />
      </body>
    </html>
  );
}
