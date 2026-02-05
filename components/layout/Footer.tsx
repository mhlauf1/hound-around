import Link from "next/link";
import {
  PawPrint,
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
} from "lucide-react";

const services = [
  { name: "Daycare", href: "/services/daycare" },
  { name: "Boarding", href: "/services/boarding" },
  { name: "Grooming", href: "/services/grooming" },
  { name: "Self-Wash", href: "/services/self-wash" },
];

const company = [
  { name: "About Us", href: "/about" },
  { name: "Pricing", href: "/pricing" },
  { name: "Webcams", href: "/webcams" },
  { name: "New Clients", href: "/new-clients" },
];

const hours = [
  { day: "Monday - Friday", time: "6:30 AM - 7:00 PM" },
  { day: "Saturday", time: "8:00 AM - 7:00 PM" },
  { day: "Sunday", time: "8:00 AM - 6:00 PM" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-forest)] text-[var(--color-cream)]">
      {/* Main Footer Content */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-cream)] flex items-center justify-center">
                <PawPrint className="w-5 h-5 text-[var(--color-forest)]" />
              </div>
              <div className="flex flex-col">
                <span className="font-[family-name:var(--font-fraunces)] text-lg font-semibold text-[var(--color-cream)] leading-tight">
                  Hound Around
                </span>
                <span className="text-xs text-[var(--color-sage)] tracking-wide">
                  Resort
                </span>
              </div>
            </Link>
            <p className="text-[var(--color-sage)] mb-6 max-w-xs">
              Your dog&apos;s home away from home. Family-owned and operated since 2013,
              providing exceptional care in Cottage Grove, MN.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              <a
                href="https://facebook.com/houndaroundresort"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[var(--color-forest)] border border-[var(--color-sage)]/30 flex items-center justify-center hover:bg-[var(--color-terracotta)] hover:border-[var(--color-terracotta)] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/houndaroundresort"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[var(--color-forest)] border border-[var(--color-sage)]/30 flex items-center justify-center hover:bg-[var(--color-terracotta)] hover:border-[var(--color-terracotta)] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-semibold text-[var(--color-cream)] mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-[var(--color-sage)] hover:text-[var(--color-cream)] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-semibold text-[var(--color-cream)] mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-[var(--color-sage)] hover:text-[var(--color-cream)] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-semibold text-[var(--color-cream)] mb-4">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://maps.google.com/?q=8607+W+Point+Douglas+Rd+S,+Cottage+Grove,+MN+55016"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[var(--color-sage)] hover:text-[var(--color-cream)] transition-colors"
                >
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>
                    8607 W Point Douglas Rd S
                    <br />
                    Cottage Grove, MN 55016
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="tel:651-788-9797"
                  className="flex items-center gap-3 text-[var(--color-sage)] hover:text-[var(--color-cream)] transition-colors"
                >
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <span>651-788-9797</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@houndaroundresort.com"
                  className="flex items-center gap-3 text-[var(--color-sage)] hover:text-[var(--color-cream)] transition-colors"
                >
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <span>contact@houndaroundresort.com</span>
                </a>
              </li>
            </ul>

            {/* Hours */}
            <div className="mt-6 pt-6 border-t border-[var(--color-sage)]/20">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-[var(--color-terracotta)]" />
                <span className="font-semibold text-[var(--color-cream)]">
                  Hours
                </span>
              </div>
              <ul className="space-y-1">
                {hours.map((item) => (
                  <li
                    key={item.day}
                    className="flex justify-between text-sm text-[var(--color-sage)]"
                  >
                    <span>{item.day}</span>
                    <span>{item.time}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[var(--color-sage)]/70 mt-2">
                Open 365 days/year
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--color-sage)]/20">
        <div className="container py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[var(--color-sage)]">
            &copy; {currentYear} Hound Around Resort. Part of the{" "}
            <a
              href="https://embarkpetservices.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-cream)] transition-colors"
            >
              Embark Pet Services
            </a>{" "}
            family.
          </p>
          <div className="flex gap-6 text-sm text-[var(--color-sage)]">
            <Link
              href="/privacy"
              className="hover:text-[var(--color-cream)] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[var(--color-cream)] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
