import type { Metadata, Viewport } from "next";
import { Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});

const t = getDictionary();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: t.meta.siteTitle, template: t.meta.titleTemplate },
  description: t.meta.description,
  authors: [{ name: site.name, url: site.links.linkedin }],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: t.meta.siteTitle,
    description: t.meta.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f0e6" },
    { media: "(prefers-color-scheme: dark)", color: "#131210" },
  ],
};

// Runs before first paint so a saved theme never flashes the wrong palette.
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="mono fixed left-4 top-4 z-[80] -translate-y-20 bg-ink px-4 py-3 text-paper focus:translate-y-0"
        >
          {t.nav.skip}
        </a>
        <SiteHeader t={t.nav} name={site.name} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter t={t.footer} />
      </body>
    </html>
  );
}
