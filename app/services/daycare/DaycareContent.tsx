"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  PawPrint,
  Sun,
  Users,
  Clock,
  Thermometer,
  Droplets,
  TreeDeciduous,
  Video,
  Shield,
  Calendar,
  Phone,
  ChevronDown,
  ArrowRight,
  Check,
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
const features = [
  {
    title: "Play Groups by Size",
    description:
      "Dogs are grouped by size and temperament for safe, compatible play.",
    icon: Users,
  },
  {
    title: "Structured Activities",
    description:
      "Enrichment activities throughout the day to keep minds and bodies active.",
    icon: PawPrint,
  },
  {
    title: "Rest Periods",
    description:
      "Scheduled nap times ensure dogs don't get overtired and stay happy.",
    icon: Clock,
  },
  {
    title: "Water Play",
    description:
      "Pools and splash areas available during summer months for cooling fun.",
    icon: Droplets,
  },
  {
    title: "Real Fire Hydrants",
    description:
      "Yes, real ones! Plus tunnels, ramps, and obstacles for exploration.",
    icon: TreeDeciduous,
  },
  {
    title: "Climate Controlled",
    description:
      "4,500 sq ft of temperature-controlled indoor space for year-round comfort.",
    icon: Thermometer,
  },
];

const processSteps = [
  {
    step: "1",
    title: "Drop-Off",
    time: "6:30 AM - 12:00 PM",
    description:
      "Bring your pup in during morning hours. Our staff will greet them and get them settled into their play group.",
  },
  {
    step: "2",
    title: "Play Time",
    time: "All Day",
    description:
      "Your dog enjoys supervised play with compatible friends, both indoors and outdoors (weather permitting).",
  },
  {
    step: "3",
    title: "Rest & Recharge",
    time: "Mid-Day",
    description:
      "Scheduled rest periods ensure your pup doesn't get overtired. Water and shade always available.",
  },
  {
    step: "4",
    title: "Pick-Up",
    time: "By 7:00 PM",
    description:
      "Collect your tired, happy pup! We'll share how their day went and any fun moments.",
  },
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
    question: "What age can my puppy start daycare?",
    answer:
      "Puppies can start daycare once they've completed their full vaccination series, typically around 16 weeks of age. They must also be spayed or neutered by 6 months to continue attending.",
  },
  {
    question: "How do you handle shy or nervous dogs?",
    answer:
      "We have special accommodations for shy dogs, including smaller play groups and quieter areas. Our staff is trained to help nervous pups build confidence at their own pace.",
  },
  {
    question: "What if my dog doesn't get along with others?",
    answer:
      "During the temperament evaluation, we assess how your dog interacts with others. Some dogs do better in smaller groups or may need one-on-one attention. We'll work with you to find the best solution.",
  },
  {
    question: "Do you provide food and water?",
    answer:
      "Fresh water is always available. We don't provide food during daycare, but you're welcome to bring your dog's meal if they need to eat during the day.",
  },
  {
    question: "Can I watch my dog on the webcams?",
    answer:
      "Yes! We're the only facility in the SE Metro with live webcams. You can check in on your pup anytime from your phone or computer.",
  },
  {
    question: "What's the difference between full day and half day?",
    answer:
      "Full day is for dogs staying more than 5 hours. Half day is perfect for shorter visits under 5 hours. Both include the same great play experience!",
  },
];

const relatedServices = [
  {
    name: "Boarding",
    description: "Extend their stay with overnight accommodations in our cozy suites.",
    icon: Bed,
    href: "/services/boarding",
  },
  {
    name: "Grooming",
    description: "Add a bath or full groom so they come home clean and fresh.",
    icon: Scissors,
    href: "/services/grooming",
  },
];

export default function DaycareContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-cream)] via-[var(--color-cream)] to-[var(--color-sand)]" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-[var(--color-terracotta-light)]/20 rounded-full blur-3xl" />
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
                Dog Daycare
              </motion.div>

              <motion.h1 variants={fadeUp} className="headline-hero mb-6">
                A full day of friends,
                <br />
                <span className="text-[var(--color-terracotta)]">
                  fun, and freedom
                </span>
              </motion.h1>

              <motion.p variants={fadeUp} className="body-large mb-8 max-w-xl">
                They play while you work guilt-free. 8,800 square feet of
                indoor and outdoor play space where your dog makes friends,
                burns energy, and comes home happily exhausted.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link href="/contact" className="btn btn-primary">
                  <Calendar className="w-5 h-5" />
                  Schedule Orientation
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
                    4,500
                  </div>
                  <div className="text-sm text-[var(--color-charcoal)]">
                    Sq ft indoor
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-semibold text-[var(--color-forest)] font-[family-name:var(--font-fraunces)]">
                    4,300
                  </div>
                  <div className="text-sm text-[var(--color-charcoal)]">
                    Sq ft outdoor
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
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--color-sage)]/20 to-[var(--color-terracotta-light)]/30">
                  <div className="text-center p-8">
                    <Sun className="w-16 h-16 text-[var(--color-terracotta)]/40 mx-auto mb-4" />
                    <p className="text-[var(--color-charcoal)]/60 font-medium">
                      Dogs playing outdoors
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
                  <Video className="w-6 h-6 text-[var(--color-forest)]" />
                </div>
                <div>
                  <div className="font-semibold text-[var(--color-forest)]">
                    Watch Live
                  </div>
                  <div className="text-sm text-[var(--color-charcoal)]">
                    Webcams available
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          OVERVIEW SECTION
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
              More than just a place to play
            </motion.h2>
            <motion.p variants={fadeUp} className="body-large">
              Our daycare isn&apos;t about keeping dogs in a room—it&apos;s about
              enrichment, socialization, and genuine fun. With nearly 9,000
              square feet of play space and trained staff, your dog gets the
              physical and mental stimulation they need.
            </motion.p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className="flex gap-4"
              >
                <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--color-terracotta-light)] flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-[var(--color-forest)]" />
                </div>
                <div>
                  <h3 className="headline-card mb-2">{feature.title}</h3>
                  <p className="text-[var(--color-charcoal)]">
                    {feature.description}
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
              A Day at Daycare
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              How it works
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
                  <h3 className="headline-card text-center mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--color-terracotta)] text-center mb-3">
                    {item.time}
                  </p>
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
                Before You Visit
              </motion.div>
              <motion.h2 variants={fadeUp} className="headline-section mb-6">
                Requirements for daycare
              </motion.h2>
              <motion.p variants={fadeUp} className="body-large mb-8">
                To keep all our guests safe and healthy, we require the
                following before your dog can join us for daycare.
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
                  New client? Learn more about getting started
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
                      Safe & healthy play
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          PRICING PREVIEW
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
              Pricing
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="headline-section !text-[var(--color-cream)]"
            >
              Simple, transparent pricing
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {/* Full Day */}
            <motion.div
              variants={fadeUp}
              className="bg-white rounded-[var(--radius-xl)] p-6 text-center"
            >
              <h3 className="headline-card mb-2">Full Day</h3>
              <p className="text-sm text-[var(--color-charcoal)] mb-4">
                5+ hours
              </p>
              <div className="text-4xl font-bold text-[var(--color-terracotta)] font-[family-name:var(--font-fraunces)] mb-2">
                $32
              </div>
              <p className="text-sm text-[var(--color-charcoal)]">per visit</p>
            </motion.div>

            {/* Half Day */}
            <motion.div
              variants={fadeUp}
              className="bg-white rounded-[var(--radius-xl)] p-6 text-center"
            >
              <h3 className="headline-card mb-2">Half Day</h3>
              <p className="text-sm text-[var(--color-charcoal)] mb-4">
                Under 5 hours
              </p>
              <div className="text-4xl font-bold text-[var(--color-terracotta)] font-[family-name:var(--font-fraunces)] mb-2">
                $22
              </div>
              <p className="text-sm text-[var(--color-charcoal)]">per visit</p>
            </motion.div>

            {/* Packages */}
            <motion.div
              variants={fadeUp}
              className="bg-[var(--color-terracotta)] rounded-[var(--radius-xl)] p-6 text-center"
            >
              <h3 className="headline-card !text-white mb-2">Packages</h3>
              <p className="text-sm text-white/80 mb-4">Save with multi-day</p>
              <div className="text-4xl font-bold text-white font-[family-name:var(--font-fraunces)] mb-2">
                Save
              </div>
              <p className="text-sm text-white/80">10 & 20 day passes</p>
            </motion.div>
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
              View Full Pricing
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
              More Services
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              Make the most of their visit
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
                Ready for guilt-free work days?
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Schedule your free orientation and see why Cottage Grove
                families trust us with their pups.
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
