import type { Metadata } from "next";
import { SchemaMarkup, webcamsFAQSchema } from "@/components/seo";
import WebcamsContent from "./WebcamsContent";

export const metadata: Metadata = {
  title: "Live Webcams | Watch Your Dog Play",
  description:
    "Only dog daycare in SE Metro with live webcams. Watch your pup play anytime from phone or computer.",
};

export default function WebcamsPage() {
  return (
    <>
      <SchemaMarkup schema={webcamsFAQSchema} />
      <WebcamsContent />
    </>
  );
}
