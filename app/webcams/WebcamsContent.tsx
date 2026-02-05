"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Video,
  Play,
  Monitor,
  Smartphone,
  Clock,
  Eye,
  Heart,
  Calendar,
  Phone,
  ChevronDown,
  RefreshCw,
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
const cameras = [
  {
    id: "indoor",
    name: "Indoor Play Area",
    description: "4,500 sq ft of indoor fun",
  },
  {
    id: "outdoor",
    name: "Outdoor Play Area",
    description: "4,300 sq ft of outdoor space",
  },
];

const tips = [
  {
    title: "Best Viewing Times",
    description:
      "Dogs are most active in the morning (8-11 AM) and after afternoon naps (2-4 PM). Mid-day is typically nap time!",
    icon: Clock,
  },
  {
    title: "Works Everywhere",
    description:
      "View from any device—phone, tablet, or computer. No app required, just use your browser.",
    icon: Smartphone,
  },
  {
    title: "Can't Find Your Dog?",
    description:
      "Dogs move around! They might be in a different play group, taking a nap, or just out of camera view. Check back in a few minutes.",
    icon: Eye,
  },
];

const faqs = [
  {
    question: "What hours are the webcams available?",
    answer:
      "Webcams are live during our business hours when dogs are actively playing. During rest periods, you may see an empty play area—that just means the dogs are taking their well-deserved naps!",
  },
  {
    question: "Why can't I see my dog?",
    answer:
      "Our play areas are large, so dogs may be just out of camera view. They also rotate between indoor and outdoor areas and take nap breaks. Try checking both cameras and refreshing periodically.",
  },
  {
    question: "Is there audio?",
    answer:
      "The webcams are video-only. Given the nature of a playful dog pack, the audio would mostly be happy barking!",
  },
  {
    question: "Can I access the webcams on my phone?",
    answer:
      "Yes! The webcams work on any device with a web browser—smartphones, tablets, and computers. No app download required.",
  },
  {
    question: "Do you record the footage?",
    answer:
      "We maintain security recordings for safety purposes, but we don't provide recordings to pet parents. The live webcams are for real-time viewing only.",
  },
];

export default function WebcamsContent() {
  const [activeCamera, setActiveCamera] = useState("indoor");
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
              Live Webcams
            </motion.div>

            <motion.h1 variants={fadeUp} className="headline-hero mb-6">
              Watch the fun
              <br />
              <span className="text-[var(--color-terracotta)]">unfold live</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="body-large mb-4">
              We&apos;re the only facility in the SE Metro with live webcams. Check
              in on your pup anytime, from anywhere.
            </motion.p>

            <motion.p variants={fadeUp} className="text-[var(--color-charcoal)]">
              No more wondering &quot;Is my dog okay?&quot;—now you can see for yourself.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          WEBCAM VIEWER SECTION
          ============================================ */}
      <section className="section bg-[var(--color-forest)]">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {/* Camera Selector */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap justify-center gap-4 mb-8"
            >
              {cameras.map((camera) => (
                <button
                  key={camera.id}
                  onClick={() => setActiveCamera(camera.id)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all ${
                    activeCamera === camera.id
                      ? "bg-white text-[var(--color-forest)]"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {camera.name}
                </button>
              ))}
            </motion.div>

            {/* Webcam Display */}
            <motion.div
              variants={fadeUp}
              className="relative max-w-4xl mx-auto"
            >
              <div className="relative aspect-video rounded-[var(--radius-2xl)] overflow-hidden bg-black">
                {/* Placeholder for actual webcam embed */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-black/80 to-black/60">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6 cursor-pointer hover:bg-white/20 transition-colors">
                      <Play className="w-10 h-10 text-white ml-1" />
                    </div>
                    <p className="text-white/80 text-lg mb-2">
                      {cameras.find((c) => c.id === activeCamera)?.name}
                    </p>
                    <p className="text-white/50 text-sm">
                      {cameras.find((c) => c.id === activeCamera)?.description}
                    </p>
                  </div>
                </div>

                {/* Live indicator */}
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/50 rounded-full px-4 py-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-white font-medium">LIVE</span>
                </div>

                {/* Refresh button */}
                <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors">
                  <RefreshCw className="w-5 h-5" />
                </button>
              </div>

              <p className="text-center text-[var(--color-sage)] mt-4 text-sm">
                Webcam stream will appear here when available. If you see a
                blank screen, the dogs may be resting or in a different area.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          TIPS SECTION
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
              Tips
            </motion.div>
            <motion.h2 variants={fadeUp} className="headline-section">
              Get the most from our webcams
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {tips.map((tip) => (
              <motion.div
                key={tip.title}
                variants={fadeUp}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[var(--color-terracotta-light)] flex items-center justify-center mx-auto mb-4">
                  <tip.icon className="w-8 h-8 text-[var(--color-forest)]" />
                </div>
                <h3 className="headline-card mb-3">{tip.title}</h3>
                <p className="text-[var(--color-charcoal)]">{tip.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          PEACE OF MIND SECTION
          ============================================ */}
      <section className="section bg-[var(--color-cream)]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="relative aspect-square rounded-[var(--radius-2xl)] overflow-hidden bg-[var(--color-sand)]">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--color-cream)] to-[var(--color-terracotta-light)]/30">
                  <div className="text-center p-8">
                    <Heart className="w-16 h-16 text-[var(--color-terracotta)]/30 mx-auto mb-4" />
                    <p className="text-[var(--color-charcoal)]/60 font-medium">
                      Peace of mind
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp} className="label mb-4">
                Why Webcams?
              </motion.div>
              <motion.h2 variants={fadeUp} className="headline-section mb-6">
                Because you shouldn&apos;t have to wonder
              </motion.h2>
              <motion.p variants={fadeUp} className="body-large mb-6">
                Leaving your dog can be stressful—for you and for them. That&apos;s
                why we were the first facility in the SE Metro to offer live
                webcams. Now you can see for yourself that your pup is having a
                great time.
              </motion.p>
              <motion.ul variants={staggerContainer} className="space-y-4">
                {[
                  "Check in anytime, from anywhere",
                  "See your dog playing with friends",
                  "Peace of mind while you're at work or traveling",
                  "No app required—works in any browser",
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    variants={fadeUp}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-[var(--color-terracotta)] flex items-center justify-center flex-shrink-0">
                      <Video className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-[var(--color-charcoal)]">{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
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
              Webcam FAQs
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
          NOT A CLIENT CTA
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
                Not a client yet?
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Schedule your free orientation and soon you&apos;ll be able to watch
                your own pup playing with the pack.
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
