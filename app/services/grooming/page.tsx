import type { Metadata } from "next";
import { SchemaMarkup, groomingServiceSchema, groomingFAQSchema } from "@/components/seo";
import GroomingContent from "./GroomingContent";

export const metadata: Metadata = {
  title: "Professional Dog Grooming Cottage Grove, MN | Full-Service Spa",
  description:
    "Expert grooming with breed-specific cuts. Baths, haircuts, nail trims. Walk-in services available.",
};

export default function GroomingPage() {
  return (
    <>
      <SchemaMarkup schema={groomingServiceSchema} />
      <SchemaMarkup schema={groomingFAQSchema} />
      <GroomingContent />
    </>
  );
}
