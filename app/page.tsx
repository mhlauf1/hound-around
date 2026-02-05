import type { Metadata } from "next";
import HomeContent from "./HomeContent";

export const metadata: Metadata = {
  title: "Dog Boarding, Daycare & Grooming in Cottage Grove, MN",
  description:
    "Family-owned dog resort. Live webcams, spacious suites, 8,800 sq ft play. Daycare, boarding, grooming & self-wash. 651-788-9797",
  openGraph: {
    title: "Dog Boarding, Daycare & Grooming in Cottage Grove, MN",
    description:
      "Family-owned dog resort. Live webcams, spacious suites, 8,800 sq ft play. Daycare, boarding, grooming & self-wash.",
    url: "https://houndaroundresort.com",
  },
};

export default function Home() {
  return <HomeContent />;
}
