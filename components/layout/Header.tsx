"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  PawPrint,
  Bed,
  Scissors,
  Bath,
} from "lucide-react";

const services = [
  {
    name: "Daycare",
    href: "/services/daycare",
    description: "Full day of friends, fun, and freedom",
    icon: PawPrint,
  },
  {
    name: "Boarding",
    href: "/services/boarding",
    description: "Sleepovers they'll actually enjoy",
    icon: Bed,
  },
  {
    name: "Grooming",
    href: "/services/grooming",
    description: "Breed-specific cuts, spa-level care",
    icon: Scissors,
  },
  {
    name: "Self-Wash",
    href: "/services/self-wash",
    description: "DIY with all the good stuff",
    icon: Bath,
  },
];

const navigation = [
  { name: "Pricing", href: "/pricing" },
  { name: "Webcams", href: "/webcams" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-cream)]/95 backdrop-blur-sm border-b border-[var(--color-sand)]">
      <nav className="container flex items-center justify-between py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-[var(--color-forest)] flex items-center justify-center transition-transform group-hover:scale-105">
            <PawPrint className="w-5 h-5 text-[var(--color-cream)]" />
          </div>
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-fraunces)] text-lg font-semibold text-[var(--color-forest)] leading-tight">
              Hound Around
            </span>
            <span className="text-xs text-[var(--color-charcoal)] tracking-wide">
              Resort
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              className="flex items-center gap-1 text-[var(--color-charcoal)] hover:text-[var(--color-forest)] transition-colors font-medium"
              aria-expanded={servicesOpen}
            >
              Services
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
                >
                  <div className="bg-white rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] p-2 min-w-[280px]">
                    {services.map((service) => (
                      <Link
                        key={service.name}
                        href={service.href}
                        className="flex items-start gap-3 p-3 rounded-[var(--radius-lg)] hover:bg-[var(--color-cream)] transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--color-terracotta-light)] flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-terracotta)] transition-colors">
                          <service.icon className="w-5 h-5 text-[var(--color-forest)] group-hover:text-white transition-colors" />
                        </div>
                        <div>
                          <div className="font-semibold text-[var(--color-forest)]">
                            {service.name}
                          </div>
                          <div className="text-sm text-[var(--color-charcoal)]">
                            {service.description}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Other Nav Links */}
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-[var(--color-charcoal)] hover:text-[var(--color-forest)] transition-colors font-medium"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:651-788-9797"
            className="flex items-center gap-2 text-[var(--color-charcoal)] hover:text-[var(--color-forest)] transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span className="font-medium">651-788-9797</span>
          </a>
          <Link href="/contact" className="btn btn-primary">
            Book a Visit
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 -mr-2 text-[var(--color-forest)]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-white border-t border-[var(--color-sand)]"
          >
            <div className="container py-6 space-y-6">
              {/* Services Section */}
              <div>
                <div className="label mb-3">Services</div>
                <div className="grid grid-cols-2 gap-3">
                  {services.map((service) => (
                    <Link
                      key={service.name}
                      href={service.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 p-3 rounded-[var(--radius-lg)] bg-[var(--color-cream)] hover:bg-[var(--color-sand)] transition-colors"
                    >
                      <service.icon className="w-5 h-5 text-[var(--color-terracotta)]" />
                      <span className="font-medium text-[var(--color-forest)]">
                        {service.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Other Links */}
              <div className="flex flex-col gap-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 text-[var(--color-charcoal)] hover:text-[var(--color-forest)] font-medium transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Mobile CTA */}
              <div className="flex flex-col gap-3 pt-4 border-t border-[var(--color-sand)]">
                <a
                  href="tel:651-788-9797"
                  className="btn btn-secondary justify-center"
                >
                  <Phone className="w-4 h-4" />
                  Call 651-788-9797
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn btn-primary justify-center"
                >
                  Book a Visit
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
