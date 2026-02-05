import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us | Family-Owned Dog Resort Since 2013",
  description:
    "Meet the team. Family-owned since 2013, now part of Embark Pet Services. 12+ years of happy tails.",
};

export default function AboutPage() {
  return <AboutContent />;
}
