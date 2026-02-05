import type { Metadata } from "next";
import { SchemaMarkup, selfWashServiceSchema, selfWashFAQSchema } from "@/components/seo";
import SelfWashContent from "./SelfWashContent";

export const metadata: Metadata = {
  title: "Self-Serve Dog Wash Cottage Grove, MN | DIY with Pro Equipment",
  description:
    "Wash your dog with professional products. Elevated tubs, premium shampoos, dryers included. $20 flat rate.",
};

export default function SelfWashPage() {
  return (
    <>
      <SchemaMarkup schema={selfWashServiceSchema} />
      <SchemaMarkup schema={selfWashFAQSchema} />
      <SelfWashContent />
    </>
  );
}
