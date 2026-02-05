import type { Metadata } from "next";
import { SchemaMarkup, newClientsFAQSchema } from "@/components/seo";
import NewClientsContent from "./NewClientsContent";

export const metadata: Metadata = {
  title: "New Clients | Getting Started with Hound Around Resort",
  description:
    "Schedule your free orientation, learn vaccination requirements, see what to expect. Easy 3-step process.",
};

export default function NewClientsPage() {
  return (
    <>
      <SchemaMarkup schema={newClientsFAQSchema} />
      <NewClientsContent />
    </>
  );
}
