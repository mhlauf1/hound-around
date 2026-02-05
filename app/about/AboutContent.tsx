"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart,
  Users,
  Calendar,
  MapPin,
  Star,
  Award,
  Building2,
  Phone,
  ArrowRight,
  PawPrint,
  Video,
  Bed,
  Shield,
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
const stats = [
  { value: "12+", label: "Years in Business", icon: Calendar },
  { value: "8,800", label: "Sq Ft Play Space", icon: MapPin },
  { value: "4.4", label: "Google Rating", icon: Star },
  { value: "365", label: "Days Open", icon: Shield },
];

const values = [
  {
    title: "Genuine Care",
    description:
      "We remember every dog's name, their favorite spot to nap, and their quirks. Your dog isn't just a number—they're family.",
    icon: Heart,
  },
  {
    title: "Transparency",
    description:
      "Live webcams, honest pricing, open communication. We believe you should always know exactly what's happening with your pup.",
    icon: Video,
  },
  {
    title: "Quality Over Quantity",
    description:
      "We limit capacity to ensure every dog gets the attention they deserve. Suites, not kennels. Staff who have time to care.",
    icon: Bed,
  },
  {
    title: "Community",
    description:
      "We're Cottage Grove's neighborhood pet resort. Local roots, local values, supporting local families since 2013.",
    icon: Users,
  },
];

const timeline = [
  {
    year: "2013",
    title: "The Beginning",
    description:
      "Conrade and Rick Perry founded Hound Around Resort in March 2013 with a simple belief: Cottage Grove deserved a better option for pet care.",
  },
  {
    year: "2015",
    title: "Growing the Pack",
    description:
      "Expanded our outdoor play area to 4,300 sq ft with pools, tunnels, and ramps. Added live webcams—the first in the SE Metro.",
  },
  {
    year: "2018",
    title: "Full-Service Grooming",
    description:
      "Welcomed our grooming team, including Meagan, who quickly became known for her breed-specific expertise.",
  },
  {
    year: "2020",
    title: "Community Recognition",
    description:
      "Named Nextdoor Neighborhood Favorite. Continued serving our community through challenging times.",
  },
  {
    year: "2023",
    title: "Joining Embark",
    description:
      "Became part of the Embark Pet Services family while maintaining our local ownership and values.",
  },
  {
    year: "Today",
    title: "Still Growing",
    description:
      "Over a decade of wagging tails and happy pet parents. Same family values, same commitment to exceptional care.",
  },
];

const team = [
  {
    name: "Meagan",
    role: "Lead Groomer",
    description:
      "Known for her breed-specific expertise and gentle touch. Pet parents consistently praise her ability to make dogs look exactly as they should.",
  },
  {
    name: "Our Daycare Team",
    role: "Dog Care Specialists",
    description:
      "Trained professionals who know every dog by name. They remember who likes belly rubs, who needs quiet time, and who's the pack leader.",
  },
];

export default function AboutContent() {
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
                About Us
              </motion.div>

              <motion.h1 variants={fadeUp} className="headline-hero mb-6">
                Family-owned.
                <br />
                <span className="text-[var(--color-terracotta)]">
                  Dog-obsessed.
                </span>
                <br />
                Since 2013.
              </motion.h1>

              <motion.p variants={fadeUp} className="body-large mb-8 max-w-xl">
                We started Hound Around Resort because Cottage Grove deserved
                better. A place where dogs are treated like family, not just
                clients. Over a decade later, that mission hasn&apos;t changed.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link href="/contact" className="btn btn-primary">
                  <Calendar className="w-5 h-5" />
                  Schedule a Tour
                </Link>
                <Link href="/new-clients" className="btn btn-secondary">
                  New Clients
                </Link>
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
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--color-cream)] to-[var(--color-sage)]/30">
                  <div className="text-center p-8">
                    <Users className="w-16 h-16 text-[var(--color-forest)]/40 mx-auto mb-4" />
                    <p className="text-[var(--color-charcoal)]/60 font-medium">
                      Founders / Team photo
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
                  <Award className="w-6 h-6 text-[var(--color-terracotta)]" />
                </div>
                <div>
                  <div className="font-semibold text-[var(--color-forest)]">
                    Neighborhood Favorite
                  </div>
                  <div className="text-sm text-[var(--color-charcoal)]">
                    Nextdoor Award
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          STATS SECTION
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
              <motion.div key={index} variants={fadeUp} className="text-center">
                <stat.icon className="w-8 h-8 text-[var(--color-terracotta)] mx-auto mb-3" />
                <div className="font-[family-name:var(--font-fraunces)] text-4xl md:text-5xl font-semibold text-[var(--color-cream)]">
                  {stat.value}
                </div>
                <div className="text-[var(--color-sage)] mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          OUR STORY SECTION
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
              Our Story
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section mb-6">
              A decade of wagging tails
            </motion.h2>
            <motion.p variants={fadeUp} className="body-large">
              What started as a dream to create something better has grown into
              Cottage Grove&apos;s most trusted pet resort. Here&apos;s how we got here.
            </motion.p>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto"
          >
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                variants={fadeUp}
                className="flex gap-6 mb-8 last:mb-0"
              >
                {/* Year */}
                <div className="flex-shrink-0 w-20">
                  <div className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[var(--color-terracotta)]">
                    {item.year}
                  </div>
                </div>

                {/* Line */}
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-[var(--color-terracotta)]" />
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-[var(--color-sand)] mt-2" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-8">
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
          VALUES SECTION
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
              Our Values
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              What we believe in
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8"
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={fadeUp}
                className="bg-white rounded-[var(--radius-xl)] p-8"
              >
                <div className="w-14 h-14 rounded-[var(--radius-lg)] bg-[var(--color-terracotta-light)] flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-[var(--color-forest)]" />
                </div>
                <h3 className="headline-card mb-3">{value.title}</h3>
                <p className="text-[var(--color-charcoal)]">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          TEAM SECTION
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
              The Team
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              The people behind the tail wags
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={fadeUp}
                className="text-center"
              >
                <div className="w-32 h-32 rounded-full bg-[var(--color-sand)] mx-auto mb-4 flex items-center justify-center">
                  <PawPrint className="w-12 h-12 text-[var(--color-terracotta)]/30" />
                </div>
                <h3 className="headline-card mb-1">{member.name}</h3>
                <p className="text-[var(--color-terracotta)] text-sm mb-3">
                  {member.role}
                </p>
                <p className="text-[var(--color-charcoal)]">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          EMBARK SECTION
          ============================================ */}
      <section className="section bg-[var(--color-sand)]/50">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div variants={fadeUp}>
              <Building2 className="w-12 h-12 text-[var(--color-forest)] mx-auto mb-4" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section mb-6">
              Part of the Embark family
            </motion.h2>
            <motion.p variants={fadeUp} className="body-large mb-6">
              In 2023, Hound Around Resort joined Embark Pet Services, a network
              of premium pet care facilities. While we&apos;re now part of a larger
              family, our local ownership, values, and commitment to exceptional
              care remain unchanged.
            </motion.p>
            <motion.p variants={fadeUp} className="text-[var(--color-charcoal)]">
              Same familiar faces. Same personal touch. Same dedication to your
              dog&apos;s happiness.
            </motion.p>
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
                Come see us for yourself
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Schedule a tour and meet the team. We&apos;d love to show you around
                and answer any questions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="btn bg-white text-[var(--color-terracotta)] hover:bg-[var(--color-cream)]"
                >
                  <Calendar className="w-5 h-5" />
                  Schedule a Tour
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
