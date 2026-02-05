"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bed,
  Tv,
  Heart,
  Moon,
  Thermometer,
  Play,
  Pill,
  Clock,
  Shield,
  Calendar,
  Phone,
  ChevronDown,
  ArrowRight,
  Check,
  Video,
  PawPrint,
  Scissors,
  Bath,
  Utensils,
  Package,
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
const amenities = [
  {
    title: "Spacious Suites",
    description:
      "4×6 ft to 6×8 ft private suites—not kennels. Multi-dog families stay together.",
    icon: Bed,
  },
  {
    title: "Flat-Panel TVs",
    description:
      "Yes, really! TVs provide calming background noise for a more relaxing stay.",
    icon: Tv,
  },
  {
    title: "Comfy Bedding",
    description:
      "Cots with plush blankets and pillow-top beds for ultimate comfort.",
    icon: Heart,
  },
  {
    title: "Nighttime Care",
    description:
      "Regular potty breaks and check-ins throughout the night.",
    icon: Moon,
  },
  {
    title: "Climate Control",
    description:
      "Temperature-controlled suites keep your pup comfortable year-round.",
    icon: Thermometer,
  },
  {
    title: "Playtime Included",
    description:
      "Daily socialized play sessions with our daycare pack—no extra charge.",
    icon: Play,
  },
];

const whatToBring = [
  {
    title: "Their Food",
    description: "We recommend keeping them on their regular diet. Bring enough for their stay plus one extra day.",
    icon: Utensils,
  },
  {
    title: "Medications",
    description: "Bring any medications in original containers with clear instructions. We can administer pills, liquids, and insulin.",
    icon: Pill,
  },
  {
    title: "Comfort Items",
    description: "A favorite toy or blanket from home can help them feel more at ease. Label everything!",
    icon: Heart,
  },
  {
    title: "Special Instructions",
    description: "Let us know about feeding schedules, quirks, favorite activities, or anything else we should know.",
    icon: Package,
  },
];

const specialNeeds = [
  "Medication administration (pills, liquids, topicals)",
  "Insulin injections for diabetic dogs",
  "Elderly dog accommodations (quieter areas, extra padding)",
  "Shy or nervous dog care (smaller play groups)",
  "Special dietary requirements",
  "Extra potty breaks for puppies or seniors",
];

const requirements = [
  "Current on Rabies vaccination",
  "Current on Distemper/Parvo (DHPP)",
  "Current on Bordetella (within 6 months)",
  "Spayed or neutered (if over 6 months)",
  "Completed temperament evaluation",
  "No signs of illness",
];

const faqs = [
  {
    question: "What time is check-in and check-out?",
    answer:
      "Check-in is anytime during our regular business hours. Check-out is by 12:00 PM on departure day. Late check-outs after 12 PM may incur a half-day daycare charge.",
  },
  {
    question: "Can my dogs share a suite?",
    answer:
      "Absolutely! Dogs from the same family can share a suite at no additional charge. We have larger suites specifically for multi-dog families.",
  },
  {
    question: "What happens if my dog gets sick during their stay?",
    answer:
      "We'll contact you immediately if anything seems off. For emergencies, we have relationships with local veterinary clinics and will seek care with your authorization.",
  },
  {
    question: "Do you give medications?",
    answer:
      "Yes! Our staff can administer pills, liquid medications, and even insulin injections. Just bring medications in their original containers with clear instructions.",
  },
  {
    question: "Can I check on my dog while I'm away?",
    answer:
      "Yes! Our live webcams let you watch your pup play anytime. We're also happy to send updates upon request.",
  },
  {
    question: "What's your cancellation policy?",
    answer:
      "We require 48 hours notice for cancellations. Holiday reservations require 7 days notice. Cancellations without proper notice may be subject to a fee.",
  },
  {
    question: "Do you board during holidays?",
    answer:
      "Yes, we're open 365 days a year! Holiday periods book up quickly, so we recommend reserving well in advance. Holiday rates may apply.",
  },
];

const relatedServices = [
  {
    name: "Grooming",
    description: "Send them home fresh! Add a bath or full groom during their stay.",
    icon: Scissors,
    href: "/services/grooming",
  },
  {
    name: "Self-Wash",
    description: "Give them a quick wash before pick-up with our professional equipment.",
    icon: Bath,
    href: "/services/self-wash",
  },
];

export default function BoardingContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-cream)] via-[var(--color-cream)] to-[var(--color-sand)]" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-[var(--color-sage)]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[var(--color-terracotta-light)]/20 rounded-full blur-3xl" />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp} className="label mb-4">
                Dog Boarding
              </motion.div>

              <motion.h1 variants={fadeUp} className="headline-hero mb-6">
                Sleepovers they&apos;ll
                <br />
                <span className="text-[var(--color-terracotta)]">
                  actually enjoy
                </span>
              </motion.h1>

              <motion.p variants={fadeUp} className="body-large mb-8 max-w-xl">
                Suites with TVs. Yes, really. Your dog sleeps in comfort with
                cozy beds, climate control, and all the playtime they want.
                They come home tired and happy. We guarantee it.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link href="/contact" className="btn btn-primary">
                  <Calendar className="w-5 h-5" />
                  Book Boarding
                </Link>
                <Link href="/pricing" className="btn btn-secondary">
                  View Pricing
                </Link>
              </motion.div>

              {/* Quick stats */}
              <motion.div
                variants={fadeUp}
                className="mt-10 flex flex-wrap gap-8"
              >
                <div>
                  <div className="text-3xl font-semibold text-[var(--color-forest)] font-[family-name:var(--font-fraunces)]">
                    4×6 - 6×8
                  </div>
                  <div className="text-sm text-[var(--color-charcoal)]">
                    Ft suite sizes
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-semibold text-[var(--color-forest)] font-[family-name:var(--font-fraunces)]">
                    365
                  </div>
                  <div className="text-sm text-[var(--color-charcoal)]">
                    Days open
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-semibold text-[var(--color-forest)] font-[family-name:var(--font-fraunces)]">
                    Live
                  </div>
                  <div className="text-sm text-[var(--color-charcoal)]">
                    Webcams
                  </div>
                </div>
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
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--color-cream)] to-[var(--color-sage)]/30">
                  <div className="text-center p-8">
                    <Bed className="w-16 h-16 text-[var(--color-forest)]/40 mx-auto mb-4" />
                    <p className="text-[var(--color-charcoal)]/60 font-medium">
                      Cozy boarding suite
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-[var(--radius-xl)] p-4 shadow-[var(--shadow-lg)] hidden sm:flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-[var(--color-terracotta-light)] flex items-center justify-center">
                  <Tv className="w-6 h-6 text-[var(--color-terracotta)]" />
                </div>
                <div>
                  <div className="font-semibold text-[var(--color-forest)]">
                    TVs in Every Suite
                  </div>
                  <div className="text-sm text-[var(--color-charcoal)]">
                    For calming vibes
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          AMENITIES SECTION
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
              Suite Amenities
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section mb-6">
              Suites, not kennels.
              <br />
              There&apos;s a difference.
            </motion.h2>
            <motion.p variants={fadeUp} className="body-large">
              We don&apos;t do kennels. Every dog stays in a private suite with
              real beds, TVs, and room to stretch out. It&apos;s the kind of
              sleepover your dog will actually look forward to.
            </motion.p>
          </motion.div>

          {/* Amenities Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {amenities.map((amenity) => (
              <motion.div
                key={amenity.title}
                variants={fadeUp}
                className="flex gap-4"
              >
                <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--color-sage)]/20 flex items-center justify-center flex-shrink-0">
                  <amenity.icon className="w-6 h-6 text-[var(--color-forest)]" />
                </div>
                <div>
                  <h3 className="headline-card mb-2">{amenity.title}</h3>
                  <p className="text-[var(--color-charcoal)]">
                    {amenity.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          WHAT TO BRING SECTION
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
              Packing List
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              What to bring
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {whatToBring.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="bg-white rounded-[var(--radius-xl)] p-6"
              >
                <div className="w-14 h-14 rounded-[var(--radius-lg)] bg-[var(--color-terracotta-light)] flex items-center justify-center mb-4">
                  <item.icon className="w-7 h-7 text-[var(--color-forest)]" />
                </div>
                <h3 className="headline-card mb-2">{item.title}</h3>
                <p className="text-[var(--color-charcoal)] text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          SPECIAL NEEDS SECTION
          ============================================ */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative aspect-square rounded-[var(--radius-2xl)] overflow-hidden bg-[var(--color-sand)]">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--color-cream)] to-[var(--color-terracotta-light)]/20">
                  <div className="text-center p-8">
                    <Heart className="w-16 h-16 text-[var(--color-terracotta)]/30 mx-auto mb-4" />
                    <p className="text-[var(--color-charcoal)]/60 font-medium">
                      Extra care for special pups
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
              className="order-1 lg:order-2"
            >
              <motion.div variants={fadeUp} className="label mb-4">
                Extra Care
              </motion.div>
              <motion.h2 variants={fadeUp} className="headline-section mb-6">
                Special needs? We&apos;ve got you.
              </motion.h2>
              <motion.p variants={fadeUp} className="body-large mb-8">
                From elderly dogs who need extra padding and quiet time to
                diabetic pups requiring insulin shots—we accommodate it all.
                Your dog&apos;s unique needs are our priority.
              </motion.p>

              <motion.ul variants={staggerContainer} className="space-y-4">
                {specialNeeds.map((need, index) => (
                  <motion.li
                    key={index}
                    variants={fadeUp}
                    className="flex items-start gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-[var(--color-terracotta-light)] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-[var(--color-terracotta)]" />
                    </div>
                    <span className="text-[var(--color-charcoal)]">{need}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          WEBCAM CALLOUT
          ============================================ */}
      <section className="section bg-[var(--color-forest)]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div
                variants={fadeUp}
                className="label !text-[var(--color-terracotta)] mb-4"
              >
                Peace of Mind
              </motion.div>
              <motion.h2
                variants={fadeUp}
                className="headline-section !text-[var(--color-cream)] mb-6"
              >
                Check in anytime with live webcams
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-[var(--color-sage)] text-lg mb-8"
              >
                We&apos;re the only boarding facility in the SE Metro with live
                webcams. Watch your dog play, nap, and make friends—all from
                your phone. No more wondering, &quot;Is my dog okay?&quot;
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link
                  href="/webcams"
                  className="btn bg-white text-[var(--color-forest)] hover:bg-[var(--color-cream)]"
                >
                  <Video className="w-5 h-5" />
                  View Webcams
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="relative aspect-video rounded-[var(--radius-2xl)] overflow-hidden bg-black/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </div>
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/50 rounded-full px-3 py-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-white text-sm font-medium">LIVE</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          REQUIREMENTS SECTION
          ============================================ */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp} className="label mb-4">
                Before You Book
              </motion.div>
              <motion.h2 variants={fadeUp} className="headline-section mb-6">
                Boarding requirements
              </motion.h2>
              <motion.p variants={fadeUp} className="body-large mb-8">
                To keep all our guests safe and healthy, we require the
                following before your dog can board with us.
              </motion.p>

              <motion.ul variants={staggerContainer} className="space-y-4">
                {requirements.map((req, index) => (
                  <motion.li
                    key={index}
                    variants={fadeUp}
                    className="flex items-start gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-[var(--color-sage)]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-[var(--color-forest)]" />
                    </div>
                    <span className="text-[var(--color-charcoal)]">{req}</span>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div variants={fadeUp} className="mt-8">
                <Link
                  href="/new-clients"
                  className="inline-flex items-center gap-2 text-[var(--color-terracotta)] font-semibold hover:gap-3 transition-all"
                >
                  First time? Learn about getting started
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="relative aspect-square rounded-[var(--radius-2xl)] overflow-hidden bg-[var(--color-sand)]">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--color-cream)] to-[var(--color-sand)]">
                  <div className="text-center p-8">
                    <Shield className="w-16 h-16 text-[var(--color-forest)]/30 mx-auto mb-4" />
                    <p className="text-[var(--color-charcoal)]/60 font-medium">
                      Safe & secure boarding
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          FAQ SECTION
          ============================================ */}
      <section className="section bg-[var(--color-cream)]">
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
                className="bg-white border border-[var(--color-sand)] rounded-[var(--radius-lg)] overflow-hidden"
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
              Add-On Services
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              Send them home fresh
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
                Ready to book their staycation?
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Give your pup the vacation they deserve. Spacious suites, daily
                play, and peace of mind with live webcams.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="btn bg-white text-[var(--color-terracotta)] hover:bg-[var(--color-cream)]"
                >
                  <Calendar className="w-5 h-5" />
                  Book Boarding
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
