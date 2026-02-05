"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bath,
  Droplets,
  Wind,
  Sparkles,
  Home,
  DollarSign,
  Users,
  Clock,
  Calendar,
  Phone,
  ChevronDown,
  ArrowRight,
  Check,
  PawPrint,
  Bed,
  Scissors,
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
const included = [
  {
    title: "Professional Tubs",
    description:
      "Elevated, easy-access tubs with adjustable restraints for dogs of all sizes.",
    icon: Bath,
  },
  {
    title: "Premium Shampoos",
    description:
      "Professional-grade shampoos and conditioners—the same products our groomers use.",
    icon: Droplets,
  },
  {
    title: "Blow Dryers",
    description:
      "High-velocity dryers to get your pup dry quickly and thoroughly.",
    icon: Wind,
  },
  {
    title: "Brushes & Combs",
    description:
      "A variety of brushes for all coat types to work out tangles and loose fur.",
    icon: Sparkles,
  },
  {
    title: "Towels & Aprons",
    description:
      "Fresh towels for drying and aprons to keep you dry too!",
    icon: Home,
  },
  {
    title: "Cleanup Supplies",
    description:
      "We handle the mess! Just focus on washing—we'll take care of cleanup.",
    icon: Users,
  },
];

const processSteps = [
  {
    step: "1",
    title: "Check In",
    description:
      "Stop by during our regular hours. No appointment needed—just walk in!",
  },
  {
    step: "2",
    title: "Choose Your Station",
    description:
      "Grab an apron, pick a tub, and get set up with all the supplies you need.",
  },
  {
    step: "3",
    title: "Wash & Dry",
    description:
      "Take your time! Use our premium products to give your dog a thorough wash and dry.",
  },
  {
    step: "4",
    title: "Pay & Go",
    description:
      "Leave the mess to us. Just pay at the front and head home with a clean pup!",
  },
];

const benefits = [
  {
    title: "No Mess at Home",
    description:
      "Keep your bathroom clean. All the mess stays here—we handle cleanup.",
    icon: Home,
  },
  {
    title: "Professional Products",
    description:
      "Access the same high-quality shampoos and conditioners our groomers use.",
    icon: Sparkles,
  },
  {
    title: "Proper Equipment",
    description:
      "Elevated tubs, high-velocity dryers, and everything you need for a great wash.",
    icon: Bath,
  },
  {
    title: "Staff Support",
    description:
      "Our team is available to help with tips, techniques, or an extra pair of hands.",
    icon: Users,
  },
];

const faqs = [
  {
    question: "Do I need an appointment?",
    answer:
      "Nope! Self-wash is available on a walk-in basis during our regular business hours. Just stop by when it's convenient for you.",
  },
  {
    question: "How long can I use the station?",
    answer:
      "Take as long as you need! Most washes take 30-60 minutes depending on your dog's size and coat. There's no time limit—just finish when you're done.",
  },
  {
    question: "What sizes of dogs can use the self-wash?",
    answer:
      "Our tubs accommodate dogs of all sizes, from small pups to large breeds. The elevated design and adjustable restraints make it easy to wash any size dog.",
  },
  {
    question: "What if my dog is nervous about baths?",
    answer:
      "That's totally normal! Our staff can offer tips and help calm anxious pups. The elevated tubs and restraints help keep dogs secure and comfortable.",
  },
  {
    question: "Can I bring my own products?",
    answer:
      "While you're welcome to bring specialty products if your dog has allergies or skin conditions, our professional-grade products work great for most dogs and are included in the price.",
  },
  {
    question: "What about drying?",
    answer:
      "We provide high-velocity dryers that get dogs dry much faster than home dryers. Towels are also available. Most dogs are fully dry before leaving!",
  },
];

const relatedServices = [
  {
    name: "Full Grooming",
    description: "Need a haircut too? Book a full groom with our expert team.",
    icon: Scissors,
    href: "/services/grooming",
  },
  {
    name: "Daycare",
    description: "Drop off for play, pick up fresh! Combine with our services.",
    icon: PawPrint,
    href: "/services/daycare",
  },
];

export default function SelfWashContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-cream)] via-[var(--color-cream)] to-[var(--color-sand)]" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-[var(--color-sage)]/30 rounded-full blur-3xl" />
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
                Self-Serve Dog Wash
              </motion.div>

              <motion.h1 variants={fadeUp} className="headline-hero mb-6">
                DIY, but with
                <br />
                <span className="text-[var(--color-terracotta)]">
                  all the good stuff
                </span>
              </motion.h1>

              <motion.p variants={fadeUp} className="body-large mb-8 max-w-xl">
                Professional products. Your elbow grease. Use our fully-equipped
                wash stations and skip the mess at home. Walk-ins welcome—no
                appointment needed.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link href="/contact" className="btn btn-primary">
                  <Clock className="w-5 h-5" />
                  Walk-Ins Welcome
                </Link>
                <Link href="/pricing" className="btn btn-secondary">
                  View Pricing
                </Link>
              </motion.div>

              {/* Benefits bar */}
              <motion.div
                variants={fadeUp}
                className="mt-10 flex flex-wrap gap-6"
              >
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-[var(--color-terracotta)]" />
                  <span className="text-[var(--color-charcoal)]">
                    No appointment
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-[var(--color-terracotta)]" />
                  <span className="text-[var(--color-charcoal)]">
                    All supplies included
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-[var(--color-terracotta)]" />
                  <span className="text-[var(--color-charcoal)]">
                    We clean up
                  </span>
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
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--color-sage)]/20 to-[var(--color-cream)]">
                  <div className="text-center p-8">
                    <Bath className="w-16 h-16 text-[var(--color-forest)]/40 mx-auto mb-4" />
                    <p className="text-[var(--color-charcoal)]/60 font-medium">
                      Self-wash station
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
                <div className="w-12 h-12 rounded-full bg-[var(--color-sage)]/20 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-[var(--color-forest)]" />
                </div>
                <div>
                  <div className="font-semibold text-[var(--color-forest)]">
                    Flat Rate
                  </div>
                  <div className="text-sm text-[var(--color-charcoal)]">
                    Everything included
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          WHAT'S INCLUDED SECTION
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
              What&apos;s Included
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section mb-6">
              Everything you need for a great wash
            </motion.h2>
            <motion.p variants={fadeUp} className="body-large">
              Our self-wash stations are fully equipped with professional-grade
              supplies. Just bring your dog—we&apos;ve got the rest covered.
            </motion.p>
          </motion.div>

          {/* Included Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {included.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="flex gap-4"
              >
                <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--color-sage)]/20 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-[var(--color-forest)]" />
                </div>
                <div>
                  <h3 className="headline-card mb-2">{item.title}</h3>
                  <p className="text-[var(--color-charcoal)]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          PROCESS SECTION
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
              How It Works
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              Simple as 1-2-3-4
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

                <div className="bg-white rounded-[var(--radius-xl)] p-6 h-full">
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
          BENEFITS SECTION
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
                Why Self-Wash?
              </motion.div>
              <motion.h2 variants={fadeUp} className="headline-section mb-6">
                Better than your bathtub
              </motion.h2>
              <motion.p variants={fadeUp} className="body-large mb-8">
                Love giving your dog a bath but hate the cleanup? Our self-wash
                gives you the best of both worlds—you stay in control while we
                provide the equipment and handle the mess.
              </motion.p>

              <motion.div variants={staggerContainer} className="space-y-6">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    variants={fadeUp}
                    className="flex gap-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-[var(--color-terracotta-light)] flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-5 h-5 text-[var(--color-terracotta)]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--color-forest)] mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-[var(--color-charcoal)] text-sm">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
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
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--color-cream)] to-[var(--color-sage)]/20">
                  <div className="text-center p-8">
                    <Droplets className="w-16 h-16 text-[var(--color-forest)]/30 mx-auto mb-4" />
                    <p className="text-[var(--color-charcoal)]/60 font-medium">
                      Happy, clean pups
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          PRICING CALLOUT
          ============================================ */}
      <section className="section bg-[var(--color-forest)]">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.div
              variants={fadeUp}
              className="label !text-[var(--color-terracotta)] mb-4"
            >
              Simple Pricing
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="headline-section !text-[var(--color-cream)] mb-4"
            >
              One flat rate, everything included
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-[var(--color-sage)] text-lg mb-8 max-w-2xl mx-auto"
            >
              No hidden fees, no time limits. Use as much shampoo and water as
              you need. We&apos;ll handle the cleanup when you&apos;re done.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="inline-block bg-white/10 rounded-[var(--radius-xl)] p-8"
            >
              <div className="text-sm text-[var(--color-sage)] mb-2">
                Self-Wash Station
              </div>
              <div className="text-5xl font-bold text-white font-[family-name:var(--font-fraunces)] mb-2">
                See Pricing
              </div>
              <div className="text-[var(--color-sage)]">
                All supplies included
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8">
              <Link
                href="/pricing"
                className="btn bg-white text-[var(--color-forest)] hover:bg-[var(--color-cream)]"
              >
                View All Pricing
              </Link>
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
              Need More?
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              Full-service options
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
                Ready to skip the mess at home?
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Stop by anytime during our regular hours. Walk-ins welcome—no
                appointment needed!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="btn bg-white text-[var(--color-terracotta)] hover:bg-[var(--color-cream)]"
                >
                  <Clock className="w-5 h-5" />
                  View Hours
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
