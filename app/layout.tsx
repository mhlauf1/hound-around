import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { Header, Footer } from "@/components/layout";
import { SchemaMarkup, localBusinessSchema } from "@/components/seo";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Hound Around Resort | Dog Boarding, Daycare & Grooming in Cottage Grove, MN",
    template: "%s | Hound Around Resort",
  },
  description:
    "Family-owned dog resort in Cottage Grove, MN offering daycare, boarding & grooming. Live webcams, spacious suites, 8,800 sq ft of play space. Open 7 days. Call 651-788-9797.",
  keywords: [
    "dog boarding cottage grove mn",
    "dog daycare cottage grove",
    "dog grooming cottage grove mn",
    "pet resort cottage grove",
    "dog boarding woodbury mn",
    "pet boarding near st paul",
  ],
  authors: [{ name: "Hound Around Resort" }],
  creator: "Hound Around Resort",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Hound Around Resort",
    title: "Hound Around Resort | Dog Boarding, Daycare & Grooming",
    description:
      "Family-owned dog resort in Cottage Grove, MN. Live webcams, spacious suites, expert care. Your dog's home away from home.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hound Around Resort | Dog Boarding, Daycare & Grooming",
    description:
      "Family-owned dog resort in Cottage Grove, MN. Live webcams, spacious suites, expert care.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <SchemaMarkup schema={localBusinessSchema} />
      </head>
      <body className={`${fraunces.variable} ${plusJakarta.variable}`}>
        <Header />
        <main className="pt-[73px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
