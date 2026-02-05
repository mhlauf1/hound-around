"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  ClipboardCheck,
  PawPrint,
  Syringe,
  FileText,
  Phone,
  ChevronDown,
  Check,
  ArrowRight,
  Heart,
  Shield,
  Sparkles,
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
const steps = [
  {
    step: "1",
    title: "Schedule Orientation",
    description:
      "Give us a call or send a message to schedule your free orientation. We'll find a time that works for you.",
    icon: Calendar,
  },
  {
    step: "2",
    title: "Meet & Greet",
    description:
      "Bring your pup in for a temperament evaluation. We'll assess their play style and find their perfect group.",
    icon: Heart,
  },
  {
    step: "3",
    title: "First Visit",
    description:
      "Once approved, your dog is ready to join us! We'll start with a half-day to help them adjust.",
    icon: Sparkles,
  },
];

const vaccinations = [
  {
    name: "Rabies",
    description: "Required by state law. Must be current.",
    required: true,
  },
  {
    name: "Distemper/Parvo (DHPP)",
    description: "Core vaccine. Must be current.",
    required: true,
  },
  {
    name: "Bordetella",
    description: "Must be given within the last 6 months.",
    required: true,
  },
];

const requirements = [
  {
    title: "Spayed/Neutered",
    description: "Dogs over 6 months old must be spayed or neutered.",
    icon: Shield,
  },
  {
    title: "Current Vaccinations",
    description: "Rabies, DHPP, and Bordetella must be up to date.",
    icon: Syringe,
  },
  {
    title: "Temperament Evaluation",
    description: "All dogs must pass our temperament assessment.",
    icon: ClipboardCheck,
  },
  {
    title: "No Signs of Illness",
    description: "Dogs must be healthy at check-in. No coughing, lethargy, etc.",
    icon: Heart,
  },
];

const whatToBring = [
  "Vaccination records (can be faxed from your vet)",
  "Your dog on a leash",
  "Payment method (we accept cash, credit, and debit)",
  "Food for boarding stays (enough for stay + 1 extra day)",
  "Medications in original containers with instructions",
  "A positive attitude—your dog can sense it!",
];

const faqs = [
  {
    question: "What happens during the temperament evaluation?",
    answer:
      "During the evaluation, we introduce your dog to our space and a few calm, friendly dogs. We observe their body language, play style, and how they respond to other dogs and our staff. Most dogs pass with flying colors! The evaluation takes about 30 minutes to an hour.",
  },
  {
    question: "What if my dog doesn't pass the evaluation?",
    answer:
      "If your dog isn't quite ready for group play, we'll discuss options. Some dogs do better after more socialization or in smaller groups. We're here to work with you and your pup to find the best solution.",
  },
  {
    question: "Can I stay for the evaluation?",
    answer:
      "We actually ask that you leave during the evaluation. Dogs often behave differently when their owners are present, and we want to see their natural behavior. You're welcome to wait in the lobby or we can call you when we're done.",
  },
  {
    question: "How long does the orientation take?",
    answer:
      "Plan for about an hour. This includes paperwork, a facility tour, meeting the staff, and the temperament evaluation itself.",
  },
  {
    question: "Is the orientation free?",
    answer:
      "Yes! The orientation and temperament evaluation are completely free with no obligation.",
  },
  {
    question: "My dog is shy/nervous. Can they still come?",
    answer:
      "Absolutely! We have experience with shy dogs and can accommodate their needs. We may recommend smaller play groups or gradual introductions. Let us know during the evaluation and we'll work together to help your pup build confidence.",
  },
];

export default function NewClientsContent() {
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
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div variants={fadeUp} className="label mb-4">
              New Clients
            </motion.div>

            <motion.h1 variants={fadeUp} className="headline-hero mb-6">
              Welcome to the
              <br />
              <span className="text-[var(--color-terracotta)]">pack</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="body-large mb-8">
              We&apos;re excited to meet you and your pup! Here&apos;s everything you
              need to know to get started with Hound Around Resort.
            </motion.p>

            <motion.div variants={fadeUp}>
              <Link href="/contact" className="btn btn-primary">
                <Calendar className="w-5 h-5" />
                Schedule Your Free Orientation
              </Link>
            </motion.div>
          </motion.div>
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
              Getting Started
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              Three easy steps
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {steps.map((item, index) => (
              <motion.div
                key={item.step}
                variants={fadeUp}
                className="relative text-center"
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[calc(50%+60px)] w-[calc(100%-120px)] h-0.5 bg-[var(--color-sand)]" />
                )}

                <div className="w-24 h-24 rounded-full bg-[var(--color-terracotta)] flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-sm text-[var(--color-terracotta)] font-semibold mb-2">
                  Step {item.step}
                </div>
                <h3 className="headline-card mb-3">{item.title}</h3>
                <p className="text-[var(--color-charcoal)]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          REQUIREMENTS SECTION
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
              Requirements
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              What you&apos;ll need
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {requirements.map((req) => (
              <motion.div
                key={req.title}
                variants={fadeUp}
                className="bg-white rounded-[var(--radius-xl)] p-6 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-[var(--color-terracotta-light)] flex items-center justify-center mx-auto mb-4">
                  <req.icon className="w-7 h-7 text-[var(--color-forest)]" />
                </div>
                <h3 className="headline-card mb-2">{req.title}</h3>
                <p className="text-[var(--color-charcoal)] text-sm">
                  {req.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          VACCINATIONS SECTION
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
                Vaccinations
              </motion.div>
              <motion.h2 variants={fadeUp} className="headline-section mb-6">
                Required vaccinations
              </motion.h2>
              <motion.p variants={fadeUp} className="body-large mb-8">
                To keep all our guests safe and healthy, the following
                vaccinations are required for all dogs.
              </motion.p>

              <motion.div variants={staggerContainer} className="space-y-4">
                {vaccinations.map((vax) => (
                  <motion.div
                    key={vax.name}
                    variants={fadeUp}
                    className="flex items-start gap-4 p-4 bg-[var(--color-cream)] rounded-[var(--radius-lg)]"
                  >
                    <div className="w-8 h-8 rounded-full bg-[var(--color-terracotta)] flex items-center justify-center flex-shrink-0">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--color-forest)]">
                        {vax.name}
                      </h3>
                      <p className="text-sm text-[var(--color-charcoal)]">
                        {vax.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.p
                variants={fadeUp}
                className="mt-6 text-sm text-[var(--color-charcoal)]"
              >
                Your vet can fax records directly to us at 651-788-9798.
              </motion.p>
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
                    <Syringe className="w-16 h-16 text-[var(--color-forest)]/30 mx-auto mb-4" />
                    <p className="text-[var(--color-charcoal)]/60 font-medium">
                      Healthy & vaccinated
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          WHAT TO BRING SECTION
          ============================================ */}
      <section className="section bg-[var(--color-forest)]">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto"
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <div className="label !text-[var(--color-terracotta)] mb-4">
                Checklist
              </div>
              <h2 className="headline-section !text-[var(--color-cream)]">
                What to bring
              </h2>
            </motion.div>

            <motion.ul variants={staggerContainer} className="space-y-4">
              {whatToBring.map((item, index) => (
                <motion.li
                  key={index}
                  variants={fadeUp}
                  className="flex items-start gap-4 p-4 bg-white/10 rounded-[var(--radius-lg)]"
                >
                  <Check className="w-6 h-6 text-[var(--color-terracotta)] flex-shrink-0 mt-0.5" />
                  <span className="text-[var(--color-cream)]">{item}</span>
                </motion.li>
              ))}
            </motion.ul>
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
              First-timer FAQs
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
                Schedule your free orientation today. We can&apos;t wait to meet your
                pup!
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
