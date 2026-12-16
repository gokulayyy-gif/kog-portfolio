import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { site, whatsappUrl } from "@/content/site";
import { Providers } from "@/components/providers/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

/* Fonts are self-hosted at build time by next/font (no layout shift). */
const outfit = Outfit({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-outfit" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains" });

const title = `${site.name} (${site.brand}) · ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.brand}` },
  description: site.seoDescription,
  applicationName: site.brand,
  authors: [{ name: site.name, url: site.url }],
  keywords: [
    "freelance web developer",
    "web developer India",
    "web developer Kerala",
    "Next.js developer",
    "landing page developer",
    "Figma to website",
    "business website",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: `${site.brand} · ${site.name}`,
    title,
    description: site.seoDescription,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description: site.seoDescription },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0b" },
  ],
};

/**
 * Runs before the page paints so the saved theme is applied without a flash.
 * Light is the default; dark only when the visitor chose it.
 */
const themeScript = `document.documentElement.classList.add('js');try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

/** Structured data so Google understands who you are and what you offer. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${site.brand} · ${site.name}`,
  description: site.seoDescription,
  url: site.url,
  email: site.contact.email,
  areaServed: "Worldwide",
  address: { "@type": "PostalAddress", addressRegion: "Kerala", addressCountry: "IN" },
  founder: { "@type": "Person", name: site.name, jobTitle: site.role },
  sameAs: Object.values(site.socials).filter(Boolean),
  contactPoint: { "@type": "ContactPoint", contactType: "sales", url: whatsappUrl },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${inter.variable} ${jetbrains.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-dvh flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
