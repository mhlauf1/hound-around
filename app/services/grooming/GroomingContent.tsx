"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Scissors,
  Sparkles,
  Bath,
  Wind,
  Ear,
  Heart,
  Star,
  Calendar,
  Phone,
  ChevronDown,
  ArrowRight,
  Check,
  PawPrint,
  Bed,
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

// Data
const services = [
  {
    title: "Full-Service Bath",
    description:
      "Thorough bath with premium shampoo and conditioner, blow dry, and brush out.",
    icon: Bath,
  },
  {
    title: "Haircuts & Styling",
    description:
      "Breed-specific cuts from our expert groomers who know the difference.",
    icon: Scissors,
  },
  {
    title: "Nail Trimming",
    description:
      "Safe, gentle nail trims with filing to smooth any rough edges.",
    icon: PawPrint,
  },
  {
    title: "Ear Cleaning",
    description:
      "Thorough ear cleaning to remove buildup and prevent infections.",
    icon: Ear,
  },
  {
    title: "Teeth Brushing",
    description:
      "Fresh breath and healthier teeth with our gentle brushing service.",
    icon: Sparkles,
  },
  {
    title: "De-Shedding Treatment",
    description:
      "Reduce shedding with specialized products and thorough brush outs.",
    icon: Wind,
  },
];

const processSteps = [
  {
    step: "1",
    title: "Consultation",
    description:
      "We discuss your dog's needs, preferred style, and any concerns before we begin.",
  },
  {
    step: "2",
    title: "Bath & Prep",
    description:
      "Thorough bath with premium products, followed by drying and brushing.",
  },
  {
    step: "3",
    title: "Grooming",
    description:
      "Expert styling, trimming, and finishing touches tailored to your dog's breed.",
  },
  {
    step: "4",
    title: "Final Touches",
    description:
      "Bandana, bow, or cologne to complete the look. Your pup leaves looking and smelling great!",
  },
];

const alaCarte = [
  { service: "Nail Trim", note: "Quick clip and file" },
  { service: "Nail Grind", note: "Smooth, rounded nails" },
  { service: "Teeth Brushing", note: "Fresh breath" },
  { service: "Ear Cleaning", note: "Gentle and thorough" },
  { service: "De-Shedding", note: "Reduce loose fur" },
  { service: "Gland Expression", note: "External only" },
  { service: "Face Trim", note: "Eyes, ears, muzzle" },
  { service: "Sanitary Trim", note: "Quick hygiene trim" },
];

const faqs = [
  {
    question: "How often should my dog be groomed?",
    answer:
      "It depends on the breed and coat type. Most dogs benefit from grooming every 4-8 weeks. Long-haired breeds may need more frequent visits, while short-haired breeds can go longer. We're happy to recommend a schedule for your pup.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "Yes, grooming appointments are required. This ensures we have dedicated time for your dog without rushing. Call us or stop by to schedule—we often have availability within a few days.",
  },
  {
    question: "How long does grooming take?",
    answer:
      "A full groom typically takes 2-4 hours depending on your dog's size, coat condition, and the services requested. Bath-only visits are usually 1-2 hours. We'll give you a time estimate when you drop off.",
  },
  {
    question: "What if my dog is nervous about grooming?",
    answer:
      "Our groomers are experienced with anxious pups. We take breaks as needed, use gentle handling, and never rush. For extremely nervous dogs, we may recommend shorter sessions to build trust over time.",
  },
  {
    question: "Can you groom puppies?",
    answer:
      "Yes! We recommend starting grooming early (around 12-16 weeks) to get them comfortable with the process. Puppy grooms are gentler and focus on positive experiences.",
  },
  {
    question: "Do you groom cats?",
    answer:
      "We specialize in dog grooming only at this time. For cat grooming, we recommend checking with local cat-specific groomers.",
  },
];

const relatedServices = [
  {
    name: "Daycare",
    description: "Drop off for daycare and pick up freshly groomed!",
    icon: PawPrint,
    href: "/services/daycare",
  },
  {
    name: "Boarding",
    description: "Add grooming to their boarding stay for a fresh send-off.",
    icon: Bed,
    href: "/services/boarding",
  },
];

export default function GroomingContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-cream)] via-[var(--color-cream)] to-[var(--color-sand)]" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-[var(--color-rose)]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[var(--color-sage)]/20 rounded-full blur-3xl" />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp} className="label mb-4">
                Dog Grooming
              </motion.div>

              <motion.h1 variants={fadeUp} className="headline-hero mb-6">
                Breed-specific cuts.
                <br />
                <span className="text-[var(--color-terracotta)]">
                  Spa-level care.
                </span>
              </motion.h1>

              <motion.p variants={fadeUp} className="body-large mb-8 max-w-xl">
                Our expert groomers know the difference between a Retriever trim
                and a Poodle cut. Premium products, gentle handling, and styling
                that makes your dog look and feel their best.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link href="/contact" className="btn btn-primary">
                  <Calendar className="w-5 h-5" />
                  Book Grooming
                </Link>
                <Link href="/pricing" className="btn btn-secondary">
                  View Pricing
                </Link>
              </motion.div>

              {/* Trust element */}
              <motion.div
                variants={fadeUp}
                className="mt-10 flex items-center gap-4"
              >
                <div className="flex -space-x-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-[var(--color-gold)] text-[var(--color-gold)]"
                    />
                  ))}
                </div>
                <p className="text-[var(--color-charcoal)]">
                  <span className="font-semibold">Meagan</span> and team —
                  praised by pet parents
                </p>
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-[4/3] rounded-[var(--radius-2xl)] overflow-hidden bg-[var(--color-sand)]">
                {/* Placeholder for hero image */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--color-rose)]/20 to-[var(--color-terracotta-light)]/30">
                  <div className="text-center p-8">
                    <Scissors className="w-16 h-16 text-[var(--color-terracotta)]/40 mx-auto mb-4" />
                    <p className="text-[var(--color-charcoal)]/60 font-medium">
                      Professional grooming
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating quote */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-[var(--radius-xl)] p-4 shadow-[var(--shadow-lg)] hidden sm:block max-w-[280px]"
              >
                <p className="text-sm text-[var(--color-charcoal)] italic mb-2">
                  &ldquo;Meagan cuts per the breed of dog. She nails it every
                  time!&rdquo;
                </p>
                <p className="text-xs font-semibold text-[var(--color-forest)]">
                  — Daniel S., Google Review
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          SERVICES SECTION
          ============================================ */}
      <section className="section bg-white">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <motion.div variants={fadeUp} className="label mb-4">
              Our Services
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section mb-6">
              Everything your dog needs
            </motion.h2>
            <motion.p variants={fadeUp} className="body-large">
              From a quick nail trim to a full spa day, we offer comprehensive
              grooming services tailored to your dog&apos;s breed, coat type, and
              personality.
            </motion.p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={fadeUp}
                className="flex gap-4"
              >
                <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--color-terracotta-light)] flex items-center justify-center flex-shrink-0">
                  <service.icon className="w-6 h-6 text-[var(--color-forest)]" />
                </div>
                <div>
                  <h3 className="headline-card mb-2">{service.title}</h3>
                  <p className="text-[var(--color-charcoal)]">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          MEET THE GROOMER
          ============================================ */}
      <section className="section bg-[var(--color-cream)]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="relative aspect-square rounded-[var(--radius-2xl)] overflow-hidden bg-[var(--color-sand)]">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--color-cream)] to-[var(--color-rose)]/20">
                  <div className="text-center p-8">
                    <Heart className="w-16 h-16 text-[var(--color-terracotta)]/30 mx-auto mb-4" />
                    <p className="text-[var(--color-charcoal)]/60 font-medium">
                      Groomer photo
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp} className="label mb-4">
                Meet Our Groomer
              </motion.div>
              <motion.h2 variants={fadeUp} className="headline-section mb-6">
                Expert hands, gentle touch
              </motion.h2>
              <motion.p variants={fadeUp} className="body-large mb-6">
                Our lead groomer Meagan is known for her breed-specific expertise
                and gentle approach. Pet parents consistently praise her ability
                to make dogs look exactly as they should.
              </motion.p>
              <motion.blockquote
                variants={fadeUp}
                className="border-l-4 border-[var(--color-terracotta)] pl-4 mb-6"
              >
                <p className="text-[var(--color-charcoal)] italic mb-2">
                  &ldquo;Groomer Meagan cuts per the breed of dog. Marley is a
                  retriever, certain way to cut them and she nails it every
                  time!&rdquo;
                </p>
                <cite className="text-sm font-semibold text-[var(--color-forest)] not-italic">
                  — Daniel S., Google Review
                </cite>
              </motion.blockquote>
              <motion.ul variants={staggerContainer} className="space-y-3">
                {[
                  "Breed-specific styling expertise",
                  "Gentle handling for nervous dogs",
                  "Experience with all coat types",
                  "Patient and thorough approach",
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    variants={fadeUp}
                    className="flex items-center gap-3"
                  >
                    <Check className="w-5 h-5 text-[var(--color-terracotta)]" />
                    <span className="text-[var(--color-charcoal)]">{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          PROCESS SECTION
          ============================================ */}
      <section className="section bg-white">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeUp} className="label mb-4">
              The Experience
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              How grooming works
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {processSteps.map((item, index) => (
              <motion.div
                key={item.step}
                variants={fadeUp}
                className="relative"
              >
                {/* Connector line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-32px)] h-0.5 bg-[var(--color-sand)]" />
                )}

                <div className="bg-[var(--color-cream)] rounded-[var(--radius-xl)] p-6 h-full">
                  <div className="w-16 h-16 rounded-full bg-[var(--color-terracotta)] flex items-center justify-center mb-4 mx-auto">
                    <span className="text-2xl font-bold text-white font-[family-name:var(--font-fraunces)]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="headline-card text-center mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[var(--color-charcoal)] text-center text-sm">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          À LA CARTE SECTION
          ============================================ */}
      <section className="section bg-[var(--color-forest)]">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div
              variants={fadeUp}
              className="label !text-[var(--color-terracotta)] mb-4"
            >
              À La Carte
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="headline-section !text-[var(--color-cream)]"
            >
              Quick services, no appointment needed
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[var(--color-sage)] mt-4 max-w-2xl mx-auto">
              Need just a nail trim or teeth brushing? Our à la carte services are
              available during regular hours—just stop by!
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {alaCarte.map((item) => (
              <motion.div
                key={item.service}
                variants={fadeUp}
                className="bg-white/10 rounded-[var(--radius-lg)] p-4 text-center"
              >
                <h3 className="font-semibold text-[var(--color-cream)] mb-1">
                  {item.service}
                </h3>
                <p className="text-sm text-[var(--color-sage)]">{item.note}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-8"
          >
            <Link
              href="/pricing"
              className="btn bg-white text-[var(--color-forest)] hover:bg-[var(--color-cream)]"
            >
              View All Pricing
            </Link>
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
              Frequently asked questions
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
          RELATED SERVICES
          ============================================ */}
      <section className="section bg-[var(--color-cream)]">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeUp} className="label mb-4">
              Combine Services
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              Make it a full day
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto"
          >
            {relatedServices.map((service) => (
              <motion.div key={service.name} variants={fadeUp}>
                <Link
                  href={service.href}
                  className="card block p-6 h-full group"
                >
                  <div className="w-14 h-14 rounded-[var(--radius-lg)] bg-[var(--color-terracotta-light)] flex items-center justify-center mb-4 group-hover:bg-[var(--color-terracotta)] transition-colors">
                    <service.icon className="w-7 h-7 text-[var(--color-forest)] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="headline-card mb-2">{service.name}</h3>
                  <p className="text-[var(--color-charcoal)] mb-4">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-2 text-[var(--color-terracotta)] font-semibold group-hover:gap-3 transition-all">
                    Learn more
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          FINAL CTA
          ============================================ */}
      <section className="section bg-white">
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
                Ready for a fresh look?
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Book a grooming appointment and let our expert team pamper your
                pup. They&apos;ll leave looking and smelling amazing.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="btn bg-white text-[var(--color-terracotta)] hover:bg-[var(--color-cream)]"
                >
                  <Calendar className="w-5 h-5" />
                  Book Grooming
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
