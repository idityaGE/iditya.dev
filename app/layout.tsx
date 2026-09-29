import type { Metadata } from "next/types";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { CommandMenuWrapper } from "@/components/cmdk/command-menu-wrapper";
import { CommandHint } from "@/components/cmdk/command-hint";
import { Inter, JetBrains_Mono } from "next/font/google";
import { siteConfig } from "@/config/site.config";
import { LinkData } from "@/config/personal.config";
import { Analytics } from "@vercel/analytics/next";
import "@/styles/globals.css";
import { ViewTransitions } from "next-view-transitions";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [
    {
      name: siteConfig.creator.name,
      url: siteConfig.creator.url,
    },
  ],
  creator: siteConfig.creator.name,

  // OpenGraph metadata
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
    type: "website",
    locale: "en_US",
  },

  // Twitter metadata
  twitter: {
    card: "summary_large_image",
    site: LinkData.x.handle,
    creator: LinkData.x.handle,
    title: siteConfig.title,
    description: siteConfig.description,
    images: {
      url: siteConfig.ogImage,
      width: 1200,
      height: 630,
      alt: siteConfig.name,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
        <head>
          <meta name="ocs-site-verification" content="83b607414cec1c074aa5415fd4c01d5d" />
          <link
            rel="alternate"
            type="application/rss+xml"
            title={`${siteConfig.name} RSS Feed`}
            href="/rss.xml"
          />
          <link
            rel="alternate"
            type="application/atom+xml"
            title={`${siteConfig.name} Atom Feed`}
            href="/atom.xml"
          />
          <link
            rel="alternate"
            type="application/json"
            title={`${siteConfig.name} JSON Feed`}
            href="/rss.json"
          />
          <link
            rel="alternate"
            type="application/rss+xml"
            title={`${siteConfig.name} Blogs RSS Feed`}
            href="/blogs/rss.xml"
          />
          <link
            rel="alternate"
            type="application/rss+xml"
            title={`${siteConfig.name} Projects RSS Feed`}
            href="/projects/rss.xml"
          />
        </head>
        <body
          className={`${fontSans.variable} ${fontMono.variable} bg-canvas font-sans text-foreground antialiased`}
          suppressHydrationWarning
        >
          <ThemeProvider attribute="class" defaultTheme="dark">
            <div className="mx-auto min-h-screen flex flex-col">
              <Navbar>
                <CommandMenuWrapper />
              </Navbar>
              <CommandHint />
              <div className="flex-grow">{children}</div>
            </div>
          </ThemeProvider>
          <Analytics />
        </body>
      </html>
    </ViewTransitions>
  );
}
