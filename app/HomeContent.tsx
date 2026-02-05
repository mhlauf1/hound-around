"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  PawPrint,
  Bed,
  Scissors,
  Bath,
  Video,
  Heart,
  Shield,
  Users,
  Play,
  Star,
  ArrowRight,
  Phone,
  Calendar,
} from "lucide-react";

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
    name: "Daycare",
    description:
      "A full day of friends, fun, and freedom. 8,800 sq ft of play space to explore.",
    icon: PawPrint,
    href: "/services/daycare",
  },
  {
    name: "Boarding",
    description:
      "Sleepovers they'll actually enjoy. Spacious suites with TVs and comfy beds.",
    icon: Bed,
    href: "/services/boarding",
  },
  {
    name: "Grooming",
    description:
      "Breed-specific cuts and spa-level care from our expert groomers.",
    icon: Scissors,
    href: "/services/grooming",
  },
  {
    name: "Self-Wash",
    description:
      "DIY with all the good stuff. Professional products, your elbow grease.",
    icon: Bath,
    href: "/services/self-wash",
  },
];

const stats = [
  { value: "12+", label: "Years of Care", suffix: "" },
  { value: "8,800", label: "Sq Ft Play Space", suffix: "" },
  { value: "4.4", label: "Google Rating", suffix: "★" },
  { value: "365", label: "Days a Year", suffix: "" },
];

const differentiators = [
  {
    title: "Live Webcams",
    description:
      "The only facility in the SE Metro with live webcams. Watch your pup play anytime.",
    icon: Video,
  },
  {
    title: "Suites, Not Kennels",
    description:
      "Spacious 4×6 to 6×8 ft suites with flat-panel TVs, comfy beds, and room to relax.",
    icon: Bed,
  },
  {
    title: "Genuine Care",
    description:
      "We remember every dog's name, their favorite spot to nap, and their quirks.",
    icon: Heart,
  },
  {
    title: "Expert Staff",
    description:
      "Trained professionals who treat your dog like their own. Special needs? We've got you.",
    icon: Shield,
  },
  {
    title: "Play Included",
    description:
      "Unlike other facilities, socialized play is included—not an extra charge.",
    icon: Play,
  },
  {
    title: "Family Owned",
    description:
      "Founded in 2013 by Conrade and Rick Perry. Local roots, neighborhood values.",
    icon: Users,
  },
];

const testimonials = [
  {
    quote:
      "This is the BEST place I have used for boarding, and I have tried many across the country.",
    author: "Michon B.",
    dog: "Multi-dog family",
    rating: 5,
  },
  {
    quote:
      "All I need to say is 'hound around' and he pops up and wants to go.",
    author: "Jeannie H.",
    dog: "Dog parent",
    rating: 5,
  },
  {
    quote:
      "They truly get to know your dog and treat them like one of their own!",
    author: "Bridget M.",
    dog: "Regular daycare client",
    rating: 5,
  },
];

export default function HomeContent() {
  return (
    <>
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-cream)] via-[var(--color-cream)] to-[var(--color-sand)]" />

        {/* Decorative blob shapes */}
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-[var(--color-terracotta-light)]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--color-sage)]/20 rounded-full blur-3xl" />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-center lg:text-left"
            >
              <motion.div variants={fadeUp} className="label mb-4">
                Cottage Grove&apos;s Premier Pet Resort
              </motion.div>

              <motion.h1 variants={fadeUp} className="headline-hero mb-6">
                Your dog&apos;s home
                <br />
                <span className="text-[var(--color-terracotta)]">
                  away from home
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="body-large max-w-xl mx-auto lg:mx-0 mb-8"
              >
                More than daycare. It&apos;s a resort. Where every pup gets the royal
                treatment—from spacious suites to all-day play. Family-owned
                since 2013.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link href="/contact" className="btn btn-primary">
                  <Calendar className="w-5 h-5" />
                  Schedule Your Free Orientation
                </Link>
                <Link href="/pricing" className="btn btn-secondary">
                  View Pricing
                </Link>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex items-center gap-4 justify-center lg:justify-start"
              >
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-[var(--color-sand)] border-2 border-[var(--color-cream)] flex items-center justify-center"
                    >
                      <PawPrint className="w-4 h-4 text-[var(--color-terracotta)]" />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="font-semibold text-[var(--color-forest)]">
                    Trusted by hundreds
                  </div>
                  <div className="text-[var(--color-charcoal)]">
                    of Cottage Grove families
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
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--color-sand)] to-[var(--color-terracotta-light)]/30">
                  <div className="text-center p-8">
                    <PawPrint className="w-16 h-16 text-[var(--color-terracotta)]/40 mx-auto mb-4" />
                    <p className="text-[var(--color-charcoal)]/60 font-medium">
                      Hero image
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-[var(--radius-xl)] p-4 shadow-[var(--shadow-lg)] hidden sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-terracotta-light)] flex items-center justify-center">
                    <Video className="w-6 h-6 text-[var(--color-terracotta)]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[var(--color-forest)]">
                      Live Webcams
                    </div>
                    <div className="text-sm text-[var(--color-charcoal)]">
                      Watch anytime
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          TRUST BAR
          ============================================ */}
      <section className="py-12 bg-[var(--color-forest)]">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                className="text-center"
              >
                <div className="font-[family-name:var(--font-fraunces)] text-4xl md:text-5xl font-semibold text-[var(--color-cream)]">
                  {stat.value}
                  <span className="text-[var(--color-terracotta)]">
                    {stat.suffix}
                  </span>
                </div>
                <div className="text-[var(--color-sage)] mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          SERVICES SECTION
          ============================================ */}
      <section className="section">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeUp} className="label mb-4">
              Our Services
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              One place for everything
              <br />
              your dog needs
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((service) => (
              <motion.div key={service.name} variants={fadeUp}>
                <Link
                  href={service.href}
                  className="card block p-6 h-full group"
                >
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-[var(--radius-lg)] bg-[var(--color-terracotta-light)] flex items-center justify-center mb-4 group-hover:bg-[var(--color-terracotta)] transition-colors">
                    <service.icon className="w-7 h-7 text-[var(--color-forest)] group-hover:text-white transition-colors" />
                  </div>

                  {/* Content */}
                  <h3 className="headline-card mb-2">{service.name}</h3>
                  <p className="text-[var(--color-charcoal)] mb-4">
                    {service.description}
                  </p>

                  {/* Link */}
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
          WHY HOUND AROUND
          ============================================ */}
      <section className="section bg-[var(--color-sand)]/50">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeUp} className="label mb-4">
              Why Hound Around
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              Suites, not kennels.
              <br />
              There&apos;s a difference.
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {differentiators.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="flex gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-[var(--shadow-sm)]">
                  <item.icon className="w-6 h-6 text-[var(--color-terracotta)]" />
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
          WEBCAM TEASER
          ============================================ */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Video Preview */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="relative aspect-video rounded-[var(--radius-2xl)] overflow-hidden bg-[var(--color-forest)]">
                {/* Placeholder for webcam preview */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-white/20 transition-colors">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                    <p className="text-white/70">Webcam preview</p>
                  </div>
                </div>

                {/* Live indicator */}
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/50 rounded-full px-3 py-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-white text-sm font-medium">LIVE</span>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="label mb-4">Peace of Mind</div>
              <h2 className="headline-section mb-6">
                Watch the fun unfold—
                <span className="text-[var(--color-terracotta)]">live</span>
              </h2>
              <p className="body-large mb-6">
                We&apos;re the only facility in the SE Metro with live webcams.
                Check in on your pup anytime, from anywhere. See them play, nap,
                and make friends—all from your phone.
              </p>
              <p className="text-[var(--color-charcoal)] mb-8">
                No more wondering &quot;Is my dog okay?&quot; Now you can see for
                yourself.
              </p>
              <Link href="/webcams" className="btn btn-primary">
                <Video className="w-5 h-5" />
                View Webcams
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          TESTIMONIALS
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
              What Pet Parents Say
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="headline-section !text-[var(--color-cream)]"
            >
              Don&apos;t take our word for it
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                className="bg-white rounded-[var(--radius-xl)] p-6"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-[var(--color-gold)] text-[var(--color-gold)]"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-[var(--color-charcoal)] text-lg mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-cream)] flex items-center justify-center">
                    <PawPrint className="w-5 h-5 text-[var(--color-terracotta)]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[var(--color-forest)]">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-[var(--color-charcoal)]">
                      {testimonial.dog}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Google rating badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 text-center"
          >
            <a
              href="https://g.page/houndaroundresort/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white/10 rounded-full px-6 py-3 hover:bg-white/20 transition-colors"
            >
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < 4
                        ? "fill-[var(--color-gold)] text-[var(--color-gold)]"
                        : "fill-[var(--color-gold)]/50 text-[var(--color-gold)]/50"
                    }`}
                  />
                ))}
              </div>
              <span className="text-[var(--color-cream)] font-medium">
                4.4 on Google Reviews
              </span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          FINAL CTA
          ============================================ */}
      <section className="section">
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
              <h2 className="font-[family-name:var(--font-fraunces)] text-3xl md:text-5xl font-semibold text-white mb-4">
                Ready to give your pup
                <br />
                the vacation they deserve?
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
                  Schedule Free Orientation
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
