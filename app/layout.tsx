import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./providers";

export const metadata: Metadata = {
  metadataBase: new URL("https://zidlyweb.com"),
  title: "ZidlyWeb · Web Development Agency",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
  description:
    "Modern, fast, mobile-responsive websites that help your business grow. Landing pages, business sites, e-commerce stores, redesigns, and SEO.",
  keywords: [
    "web developer Algeria",
    "freelance web developer",
    "website design",
    "business website",
    "e-commerce website",
    "landing page developer",
    "SEO website",
    "zidlyweb",
  ],
  authors: [{ name: "zidlyweb" }],
  openGraph: {
    title: "ZidlyWeb · Web Development Agency",
    description:
      "Modern, fast, mobile-responsive websites that help your business grow. Landing pages, business sites, e-commerce stores, redesigns, and SEO.",
    type: "website",
    locale: "en_US",
    url: "https://zidlyweb.com",
    siteName: "zidlyweb",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "ZidlyWeb - Web Development Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZidlyWeb · Web Development Agency",
    description:
      "Modern, fast, mobile-responsive websites that help your business grow. Landing pages, business sites, e-commerce stores, redesigns, and SEO.",
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className="font-sans bg-white text-[#1E293B] antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
