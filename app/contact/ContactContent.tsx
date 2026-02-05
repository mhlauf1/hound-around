"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  Send,
  MessageCircle,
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
const hours = [
  { day: "Monday - Friday", time: "6:30 AM - 7:00 PM" },
  { day: "Saturday", time: "8:00 AM - 7:00 PM" },
  { day: "Sunday", time: "8:00 AM - 6:00 PM" },
];

const services = [
  { value: "daycare", label: "Daycare" },
  { value: "boarding", label: "Boarding" },
  { value: "grooming", label: "Grooming" },
  { value: "self-wash", label: "Self-Wash" },
  { value: "other", label: "Other / General Inquiry" },
];

const faqs = [
  {
    question: "How quickly will I hear back?",
    answer:
      "We typically respond to messages within 1 business day. For urgent matters, please call us directly at 651-788-9797.",
  },
  {
    question: "Do I need to schedule an orientation before my first visit?",
    answer:
      "Yes! All new clients need to complete an orientation and temperament evaluation before their first daycare or boarding visit. Contact us to schedule yours.",
  },
  {
    question: "Can I tour the facility?",
    answer:
      "Absolutely! We love showing off our space. Call or message us to schedule a tour during our regular business hours.",
  },
  {
    question: "What if I have an emergency after hours?",
    answer:
      "For emergencies involving a dog currently in our care, we have staff available. For general inquiries, please contact us during business hours.",
  },
];

export default function ContactContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");

    // Simulate form submission - replace with actual form handler
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setFormStatus("success");
  };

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
              Contact
            </motion.div>

            <motion.h1 variants={fadeUp} className="headline-hero mb-6">
              Let&apos;s chat
            </motion.h1>

            <motion.p variants={fadeUp} className="body-large">
              Have questions? Ready to schedule an orientation? We&apos;d love to
              hear from you.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          CONTACT SECTION
          ============================================ */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeUp} className="headline-section mb-8">
                Send us a message
              </motion.h2>

              {formStatus === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[var(--color-sage)]/20 rounded-[var(--radius-xl)] p-8 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[var(--color-sage)] flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="w-8 h-8 text-[var(--color-forest)]" />
                  </div>
                  <h3 className="headline-card mb-2">Message sent!</h3>
                  <p className="text-[var(--color-charcoal)] mb-4">
                    Thanks for reaching out. We&apos;ll get back to you within 1
                    business day.
                  </p>
                  <button
                    onClick={() => setFormStatus("idle")}
                    className="text-[var(--color-terracotta)] font-semibold"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <motion.div variants={fadeUp}>
                    <label
                      htmlFor="name"
                      className="block font-medium text-[var(--color-forest)] mb-2"
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="input"
                      placeholder="Your name"
                    />
                  </motion.div>

                  <motion.div variants={fadeUp}>
                    <label
                      htmlFor="email"
                      className="block font-medium text-[var(--color-forest)] mb-2"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="input"
                      placeholder="your@email.com"
                    />
                  </motion.div>

                  <motion.div variants={fadeUp}>
                    <label
                      htmlFor="phone"
                      className="block font-medium text-[var(--color-forest)] mb-2"
                    >
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="input"
                      placeholder="(651) 555-1234"
                    />
                  </motion.div>

                  <motion.div variants={fadeUp}>
                    <label
                      htmlFor="service"
                      className="block font-medium text-[var(--color-forest)] mb-2"
                    >
                      Service Interest
                    </label>
                    <select id="service" name="service" className="input">
                      <option value="">Select a service...</option>
                      {services.map((service) => (
                        <option key={service.value} value={service.value}>
                          {service.label}
                        </option>
                      ))}
                    </select>
                  </motion.div>

                  <motion.div variants={fadeUp}>
                    <label
                      htmlFor="message"
                      className="block font-medium text-[var(--color-forest)] mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="input resize-none"
                      placeholder="Tell us about your dog and how we can help..."
                    />
                  </motion.div>

                  {/* Honeypot field for spam protection */}
                  <input
                    type="text"
                    name="_gotcha"
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <motion.div variants={fadeUp}>
                    <button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className="btn btn-primary w-full sm:w-auto disabled:opacity-70"
                    >
                      {formStatus === "submitting" ? (
                        <>Sending...</>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.div>
                </form>
              )}
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeUp} className="headline-section mb-8">
                Get in touch
              </motion.h2>

              <div className="space-y-6">
                {/* Phone */}
                <motion.div
                  variants={fadeUp}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--color-terracotta-light)] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[var(--color-forest)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--color-forest)] mb-1">
                      Phone
                    </h3>
                    <a
                      href="tel:651-788-9797"
                      className="text-[var(--color-terracotta)] text-lg font-semibold hover:underline"
                    >
                      651-788-9797
                    </a>
                    <p className="text-sm text-[var(--color-charcoal)] mt-1">
                      Best for quick questions or booking
                    </p>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div
                  variants={fadeUp}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--color-sage)]/30 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[var(--color-forest)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--color-forest)] mb-1">
                      Email
                    </h3>
                    <a
                      href="mailto:contact@houndaroundresort.com"
                      className="text-[var(--color-terracotta)] hover:underline"
                    >
                      contact@houndaroundresort.com
                    </a>
                    <p className="text-sm text-[var(--color-charcoal)] mt-1">
                      We respond within 1 business day
                    </p>
                  </div>
                </motion.div>

                {/* Address */}
                <motion.div
                  variants={fadeUp}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--color-rose)]/30 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[var(--color-forest)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--color-forest)] mb-1">
                      Address
                    </h3>
                    <a
                      href="https://maps.google.com/?q=8607+W+Point+Douglas+Rd+S,+Cottage+Grove,+MN+55016"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--color-charcoal)] hover:text-[var(--color-terracotta)]"
                    >
                      8607 W Point Douglas Rd S
                      <br />
                      Cottage Grove, MN 55016
                    </a>
                    <p className="text-sm text-[var(--color-terracotta)] mt-1">
                      <a
                        href="https://maps.google.com/?q=8607+W+Point+Douglas+Rd+S,+Cottage+Grove,+MN+55016"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        Get directions →
                      </a>
                    </p>
                  </div>
                </motion.div>

                {/* Hours */}
                <motion.div
                  variants={fadeUp}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--color-gold)]/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-[var(--color-forest)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--color-forest)] mb-2">
                      Hours
                    </h3>
                    <ul className="space-y-1">
                      {hours.map((item) => (
                        <li
                          key={item.day}
                          className="flex justify-between text-[var(--color-charcoal)] text-sm"
                        >
                          <span>{item.day}</span>
                          <span className="font-medium ml-4">{item.time}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-sm text-[var(--color-sage)] mt-2">
                      Open 365 days/year
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          MAP SECTION
          ============================================ */}
      <section className="section bg-[var(--color-cream)] pt-0">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-[var(--radius-2xl)] overflow-hidden bg-[var(--color-sand)] aspect-[2/1] min-h-[300px]"
          >
            {/* Placeholder for Google Maps embed */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="w-12 h-12 text-[var(--color-forest)]/30 mx-auto mb-4" />
                <p className="text-[var(--color-charcoal)]/60 font-medium mb-4">
                  Google Maps Embed
                </p>
                <a
                  href="https://maps.google.com/?q=8607+W+Point+Douglas+Rd+S,+Cottage+Grove,+MN+55016"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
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
              Common questions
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
    </>
  );
}
