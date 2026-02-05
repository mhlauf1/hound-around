"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  PawPrint,
  Bed,
  Scissors,
  Bath,
  Check,
  Calendar,
  Phone,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
} as const;

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
} as const;

// Pricing Data
const daycarePricing = {
  title: "Daycare",
  icon: PawPrint,
  description: "Full day of friends, fun, and freedom",
  items: [
    { name: "Full Day", price: "$32", note: "5+ hours" },
    { name: "Half Day", price: "$22", note: "Under 5 hours" },
  ],
  packages: [
    { name: "10-Day Pass", price: "$280", savings: "Save $40" },
    { name: "20-Day Pass", price: "$520", savings: "Save $120" },
  ],
  includes: [
    "Supervised group play",
    "Indoor & outdoor access",
    "Socialization with compatible dogs",
    "Rest periods",
    "Fresh water always available",
    "Live webcam access",
  ],
};

const boardingPricing = {
  title: "Boarding",
  icon: Bed,
  description: "Spacious suites with TVs and comfy beds",
  items: [
    { name: "Standard Suite", price: "$45", note: "per night" },
    { name: "Large Suite", price: "$55", note: "per night" },
    { name: "Additional Dog", price: "+$20", note: "same suite" },
  ],
  includes: [
    "Private suite with TV",
    "Comfy bedding",
    "Daily group play included",
    "Nighttime potty breaks",
    "Climate controlled",
    "Live webcam access",
  ],
};

const groomingPricing = {
  title: "Grooming",
  icon: Scissors,
  description: "Breed-specific cuts and spa-level care",
  items: [
    { name: "Small Dogs", price: "From $45", note: "under 20 lbs" },
    { name: "Medium Dogs", price: "From $55", note: "20-50 lbs" },
    { name: "Large Dogs", price: "From $70", note: "50-80 lbs" },
    { name: "X-Large Dogs", price: "From $85", note: "80+ lbs" },
  ],
  note: "Exact pricing depends on coat condition and style requested. Bath-only and breed-specific cuts available.",
};

const alaCartePricing = [
  { name: "Nail Trim", price: "$15" },
  { name: "Nail Grind", price: "$18" },
  { name: "Teeth Brushing", price: "$10" },
  { name: "Ear Cleaning", price: "$12" },
  { name: "De-Shedding Treatment", price: "From $25" },
  { name: "Gland Expression", price: "$15" },
  { name: "Face Trim", price: "$15" },
  { name: "Sanitary Trim", price: "$12" },
];

const selfWashPricing = {
  title: "Self-Wash",
  icon: Bath,
  description: "DIY with professional products and equipment",
  price: "$20",
  note: "All sizes",
  includes: [
    "Professional tubs",
    "Premium shampoos & conditioners",
    "High-velocity dryers",
    "Towels & aprons",
    "Brushes & combs",
    "We handle cleanup",
  ],
};

const faqs = [
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, all major credit cards, and debit cards. Payment is due at the time of service.",
  },
  {
    question: "Do you require a deposit for boarding?",
    answer:
      "We may require a deposit for extended stays or holiday bookings. This will be communicated at the time of booking.",
  },
  {
    question: "What's your cancellation policy?",
    answer:
      "We require 48 hours notice for daycare and regular boarding cancellations. Holiday reservations require 7 days notice. Cancellations without proper notice may be subject to a fee.",
  },
  {
    question: "Are there additional fees during holidays?",
    answer:
      "Holiday rates may apply for boarding during major holidays (Thanksgiving, Christmas, New Year's, etc.). Please inquire when booking.",
  },
  {
    question: "Do grooming prices include everything?",
    answer:
      "Full groom prices include bath, haircut, nail trim, ear cleaning, and finishing touches. À la carte services are priced separately. Heavily matted coats may incur additional charges.",
  },
  {
    question: "How do the daycare packages work?",
    answer:
      "Daycare packages are pre-paid for a set number of full-day visits. They don't expire and can be used anytime. Half-day visits are deducted at the half-day rate.",
  },
];

export default function PricingContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-cream)] via-[var(--color-cream)] to-[var(--color-sand)]" />
        <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-[var(--color-terracotta-light)]/20 rounded-full blur-3xl" />

        <div className="container relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div variants={fadeUp} className="label mb-4">
              Pricing
            </motion.div>

            <motion.h1 variants={fadeUp} className="headline-hero mb-6">
              Transparent pricing,
              <br />
              <span className="text-[var(--color-terracotta)]">
                no surprises
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="body-large">
              Simple, straightforward pricing for all our services. What you see
              is what you pay—no hidden fees.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          DAYCARE PRICING
          ============================================ */}
      <section className="section bg-white" id="daycare">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-12"
          >
            {/* Pricing Cards */}
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--color-terracotta-light)] flex items-center justify-center">
                  <daycarePricing.icon className="w-6 h-6 text-[var(--color-forest)]" />
                </div>
                <div>
                  <h2 className="headline-section">{daycarePricing.title}</h2>
                  <p className="text-[var(--color-charcoal)]">
                    {daycarePricing.description}
                  </p>
                </div>
              </div>

              {/* Daily rates */}
              <div className="space-y-4 mb-8">
                {daycarePricing.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between p-4 bg-[var(--color-cream)] rounded-[var(--radius-lg)]"
                  >
                    <div>
                      <div className="font-semibold text-[var(--color-forest)]">
                        {item.name}
                      </div>
                      <div className="text-sm text-[var(--color-charcoal)]">
                        {item.note}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-[var(--color-terracotta)] font-[family-name:var(--font-fraunces)]">
                      {item.price}
                    </div>
                  </div>
                ))}
              </div>

              {/* Packages */}
              <h3 className="font-semibold text-[var(--color-forest)] mb-4">
                Multi-Day Packages
              </h3>
              <div className="space-y-3">
                {daycarePricing.packages.map((pkg) => (
                  <div
                    key={pkg.name}
                    className="flex items-center justify-between p-4 bg-[var(--color-forest)] rounded-[var(--radius-lg)]"
                  >
                    <div>
                      <div className="font-semibold text-white">{pkg.name}</div>
                      <div className="text-sm text-[var(--color-sage)]">
                        {pkg.savings}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-white font-[family-name:var(--font-fraunces)]">
                      {pkg.price}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* What's Included */}
            <motion.div variants={fadeUp}>
              <div className="bg-[var(--color-cream)] rounded-[var(--radius-xl)] p-8 h-full">
                <h3 className="headline-card mb-6">What&apos;s Included</h3>
                <ul className="space-y-4">
                  {daycarePricing.includes.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[var(--color-terracotta)] flex-shrink-0 mt-0.5" />
                      <span className="text-[var(--color-charcoal)]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link
                    href="/services/daycare"
                    className="inline-flex items-center gap-2 text-[var(--color-terracotta)] font-semibold hover:gap-3 transition-all"
                  >
                    Learn more about daycare
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          BOARDING PRICING
          ============================================ */}
      <section className="section bg-[var(--color-cream)]" id="boarding">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-12"
          >
            {/* Pricing Cards */}
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--color-sage)]/30 flex items-center justify-center">
                  <boardingPricing.icon className="w-6 h-6 text-[var(--color-forest)]" />
                </div>
                <div>
                  <h2 className="headline-section">{boardingPricing.title}</h2>
                  <p className="text-[var(--color-charcoal)]">
                    {boardingPricing.description}
                  </p>
                </div>
              </div>

              {/* Rates */}
              <div className="space-y-4">
                {boardingPricing.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between p-4 bg-white rounded-[var(--radius-lg)]"
                  >
                    <div>
                      <div className="font-semibold text-[var(--color-forest)]">
                        {item.name}
                      </div>
                      <div className="text-sm text-[var(--color-charcoal)]">
                        {item.note}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-[var(--color-terracotta)] font-[family-name:var(--font-fraunces)]">
                      {item.price}
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-sm text-[var(--color-charcoal)]">
                * Holiday rates may apply during major holidays. Please inquire
                when booking.
              </p>
            </motion.div>

            {/* What's Included */}
            <motion.div variants={fadeUp}>
              <div className="bg-white rounded-[var(--radius-xl)] p-8 h-full">
                <h3 className="headline-card mb-6">What&apos;s Included</h3>
                <ul className="space-y-4">
                  {boardingPricing.includes.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[var(--color-terracotta)] flex-shrink-0 mt-0.5" />
                      <span className="text-[var(--color-charcoal)]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link
                    href="/services/boarding"
                    className="inline-flex items-center gap-2 text-[var(--color-terracotta)] font-semibold hover:gap-3 transition-all"
                  >
                    Learn more about boarding
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          GROOMING PRICING
          ============================================ */}
      <section className="section bg-white" id="grooming">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--color-rose)]/30 flex items-center justify-center">
                <groomingPricing.icon className="w-6 h-6 text-[var(--color-forest)]" />
              </div>
              <div>
                <h2 className="headline-section">{groomingPricing.title}</h2>
                <p className="text-[var(--color-charcoal)]">
                  {groomingPricing.description}
                </p>
              </div>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Full Groom Pricing */}
              <motion.div variants={fadeUp}>
                <h3 className="font-semibold text-[var(--color-forest)] mb-4">
                  Full Groom (Bath + Haircut)
                </h3>
                <div className="space-y-4 mb-6">
                  {groomingPricing.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between p-4 bg-[var(--color-cream)] rounded-[var(--radius-lg)]"
                    >
                      <div>
                        <div className="font-semibold text-[var(--color-forest)]">
                          {item.name}
                        </div>
                        <div className="text-sm text-[var(--color-charcoal)]">
                          {item.note}
                        </div>
                      </div>
                      <div className="text-xl font-bold text-[var(--color-terracotta)] font-[family-name:var(--font-fraunces)]">
                        {item.price}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-[var(--color-charcoal)]">
                  {groomingPricing.note}
                </p>
              </motion.div>

              {/* À La Carte */}
              <motion.div variants={fadeUp}>
                <h3 className="font-semibold text-[var(--color-forest)] mb-4">
                  À La Carte Services
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {alaCartePricing.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between p-3 bg-[var(--color-cream)] rounded-[var(--radius-md)]"
                    >
                      <span className="text-sm text-[var(--color-charcoal)]">
                        {item.name}
                      </span>
                      <span className="font-semibold text-[var(--color-forest)]">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <Link
                    href="/services/grooming"
                    className="inline-flex items-center gap-2 text-[var(--color-terracotta)] font-semibold hover:gap-3 transition-all"
                  >
                    Learn more about grooming
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          SELF-WASH PRICING
          ============================================ */}
      <section className="section bg-[var(--color-forest)]" id="self-wash">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-white/10 flex items-center justify-center">
                  <selfWashPricing.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="headline-section !text-white">
                    {selfWashPricing.title}
                  </h2>
                  <p className="text-[var(--color-sage)]">
                    {selfWashPricing.description}
                  </p>
                </div>
              </div>

              <div className="bg-white/10 rounded-[var(--radius-xl)] p-8 inline-block">
                <div className="text-sm text-[var(--color-sage)] mb-2">
                  {selfWashPricing.note}
                </div>
                <div className="text-5xl font-bold text-white font-[family-name:var(--font-fraunces)]">
                  {selfWashPricing.price}
                </div>
              </div>

              <p className="mt-6 text-[var(--color-sage)]">
                Walk-ins welcome—no appointment needed!
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              <div className="bg-white/10 rounded-[var(--radius-xl)] p-8">
                <h3 className="font-semibold text-white mb-6">
                  What&apos;s Included
                </h3>
                <ul className="space-y-4">
                  {selfWashPricing.includes.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[var(--color-terracotta)] flex-shrink-0 mt-0.5" />
                      <span className="text-[var(--color-cream)]">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link
                    href="/services/self-wash"
                    className="inline-flex items-center gap-2 text-[var(--color-terracotta)] font-semibold hover:gap-3 transition-all"
                  >
                    Learn more about self-wash
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          FAQ SECTION
          ============================================ */}
      <section className="section bg-white">
        <div className="container max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeUp} className="label mb-4">
              Questions?
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              Pricing FAQs
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                className="border border-[var(--color-sand)] rounded-[var(--radius-lg)] overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-[var(--color-cream)]/50 transition-colors"
                >
                  <span className="font-semibold text-[var(--color-forest)] pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[var(--color-terracotta)] flex-shrink-0 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="px-5 pb-5"
                  >
                    <p className="text-[var(--color-charcoal)]">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          FINAL CTA
          ============================================ */}
      <section className="section bg-[var(--color-cream)]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-[var(--radius-2xl)] overflow-hidden bg-[var(--color-terracotta)] p-12 md:p-16 text-center"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
              <h2 className="font-[family-name:var(--font-fraunces)] text-3xl md:text-4xl font-semibold text-white mb-4">
                Ready to get started?
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Schedule your free orientation and see why hundreds of Cottage
                Grove families trust us with their furry family members.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="btn bg-white text-[var(--color-terracotta)] hover:bg-[var(--color-cream)]"
                >
                  <Calendar className="w-5 h-5" />
                  Schedule Orientation
                </Link>
                <a
                  href="tel:651-788-9797"
                  className="btn border-2 border-white text-white hover:bg-white hover:text-[var(--color-terracotta)]"
                >
                  <Phone className="w-5 h-5" />
                  Call 651-788-9797
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
