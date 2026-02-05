import type { Metadata } from "next";
import { SchemaMarkup, pricingFAQSchema } from "@/components/seo";
import PricingContent from "./PricingContent";

export const metadata: Metadata = {
  title: "Pricing | Dog Daycare, Boarding & Grooming Rates",
  description:
    "Transparent pricing: daycare $32/day, boarding from $45/night. Multi-day packages. No hidden fees.",
};

export default function PricingPage() {
  return (
    <>
      <SchemaMarkup schema={pricingFAQSchema} />
      <PricingContent />
    </>
  );
}
