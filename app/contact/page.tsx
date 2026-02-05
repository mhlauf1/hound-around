import type { Metadata } from "next";
import { SchemaMarkup, contactFAQSchema } from "@/components/seo";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact Us | Schedule Your Free Orientation",
  description:
    "Contact Hound Around Resort. 651-788-9797. Open Mon-Fri 6:30am-7pm, Sat 8am-7pm, Sun 8am-6pm.",
};

export default function ContactPage() {
  return (
    <>
      <SchemaMarkup schema={contactFAQSchema} />
      <ContactContent />
    </>
  );
}
