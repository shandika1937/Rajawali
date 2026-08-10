import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/space-grotesk";
import { SITE } from "@/data/site";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { RegisterSW } from "@/components/layout/RegisterSW";
import { AuroraBackground } from "@/components/background/AuroraBackground";
import { ParticleField } from "@/components/background/ParticleField";
import { NoiseOverlay } from "@/components/background/NoiseOverlay";
import "./globals.css";

const siteUrl = SITE.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE.name} - Satu Regu, Satu Hati, Satu Tujuan`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "Regu Rajawali 1",
    "Rajawali",
    "Pramuka",
    "Kelas VIII",
    "Jadwal Pelajaran",
    "2026/2027",
    "Regu Terbaik",
    "website sekolah",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: SITE.name,
    title: `${SITE.name} - ${SITE.motto}`,
    description: SITE.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} - ${SITE.motto}`,
    description: SITE.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: SITE.shortName },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#04050a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  description: SITE.description,
  url: siteUrl,
  slogan: SITE.motto,
  logo: `${siteUrl}/icons/icon-512.png`,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className="dark">
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <AuroraBackground />
        <ParticleField />
        <NoiseOverlay />
        <ScrollProgress />
        <CustomCursor />
        <LoadingScreen />

        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>

        <RegisterSW />
      </body>
    </html>
  );
}
