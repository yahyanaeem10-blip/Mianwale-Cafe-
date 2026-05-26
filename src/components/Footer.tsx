"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Coffee, Heart, MapPin, Phone, Clock, ArrowUp } from "lucide-react";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-espresso text-cream/70">
      {/* Top border accent */}
      <div className="h-1 bg-gradient-to-r from-caramel via-caramel-light to-caramel" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Coffee className="w-6 h-6 text-caramel-light" />
              <span className="font-heading text-xl text-caramel-light font-bold">
                Mianwale Cafe
              </span>
            </Link>
            <p className="text-sm text-cream/50 leading-relaxed max-w-xs">
              Your favorite spot in Jaranwala for fresh tea, aromatic coffee, and delicious fast food since 2020.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-heading text-sm text-caramel-light font-bold uppercase tracking-widest mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/50 hover:text-caramel-light transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-heading text-sm text-caramel-light font-bold uppercase tracking-widest mb-4">
              Visit Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-cream/50">
                <MapPin className="w-4 h-4 text-caramel mt-0.5 shrink-0" />
                <span>West Canal Rd, Near Haider Garden, Jaranwala</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-cream/50">
                <Phone className="w-4 h-4 text-caramel shrink-0" />
                <a href="tel:+923007620568" className="hover:text-caramel-light transition-colors">
                  +92 300 7620568
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-cream/50">
                <Clock className="w-4 h-4 text-caramel shrink-0" />
                <span>7:00 AM – 11:00 PM</span>
              </li>
            </ul>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1"
          >
            <h3 className="font-heading text-sm text-caramel-light font-bold uppercase tracking-widest mb-4">
              Location
            </h3>
            <div className="rounded-xl overflow-hidden border border-cream/10 h-32">
              <iframe
                src="https://maps.google.com/maps?q=Jaranwala&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(0.5) invert(0.9)" }}
                loading="lazy"
                title="Mianwale Cafe Location"
              />
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-cream/10 my-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream/40">
            &copy; {new Date().getFullYear()} Mianwale Cafe. Built with{" "}
            <Heart className="w-3 h-3 inline text-caramel" /> using Next.js
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-cream/40 hover:text-caramel-light transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
