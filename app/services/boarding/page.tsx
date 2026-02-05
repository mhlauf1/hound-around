import type { Metadata } from "next";
import { SchemaMarkup, boardingServiceSchema, boardingFAQSchema } from "@/components/seo";
import BoardingContent from "./BoardingContent";

export const metadata: Metadata = {
  title: "Dog Boarding Cottage Grove, MN | Suites with TVs & Webcams",
  description:
    "Overnight boarding in spacious suites, not kennels. TVs, comfy beds, daily play. Live webcams. Open 365 days.",
};

export default function BoardingPage() {
  return (
    <>
      <SchemaMarkup schema={boardingServiceSchema} />
      <SchemaMarkup schema={boardingFAQSchema} />
      <BoardingContent />
    </>
  );
}
