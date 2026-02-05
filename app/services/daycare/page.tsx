import type { Metadata } from "next";
import DaycareContent from "./DaycareContent";
import { SchemaMarkup, daycareServiceSchema, daycareFAQSchema } from "@/components/seo";

export const metadata: Metadata = {
  title: "Dog Daycare in Cottage Grove, MN | Indoor & Outdoor Play",
  description:
    "Full-day daycare with 8,800 sq ft play space. Live webcams—only facility in SE Metro. Play groups by size. 651-788-9797",
  openGraph: {
    title: "Dog Daycare in Cottage Grove, MN | Indoor & Outdoor Play",
    description:
      "Full-day daycare with 8,800 sq ft play space. Live webcams—only facility in SE Metro. Play groups by size.",
    url: "https://houndaroundresort.com/services/daycare",
  },
};

export default function DaycarePage() {
  return (
    <>
      <SchemaMarkup schema={[daycareServiceSchema, daycareFAQSchema]} />
      <DaycareContent />
    </>
  );
}
