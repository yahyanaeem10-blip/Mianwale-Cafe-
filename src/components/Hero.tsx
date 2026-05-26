"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Coffee } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/60 via-espresso/80 to-espresso" />
      </div>

      {/* Decorative circles */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-caramel/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-caramel-light/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 border border-caramel-light/40 text-caramel-light text-xs tracking-[3px] uppercase px-5 py-2 rounded-full font-medium mb-6">
            <Coffee className="w-3.5 h-3.5" />
            Welcome to Mianwale Cafe
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-warm-white font-black leading-[1.05] mb-6"
        >
          Fresh Tea.
          <br />
          <span className="text-caramel-light italic">Coffee &amp; More.</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-warm-white/60 text-base sm:text-lg max-w-xl mx-auto mb-10 font-light leading-relaxed"
        >
          Your favorite spot in Jaranwala for the finest tea, aromatic coffee,
          and delicious fast food. Come for the taste, stay for the ambiance.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/menu"
            className="group inline-flex items-center gap-2 bg-caramel hover:bg-caramel/90 text-white px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg shadow-caramel/20"
          >
            View Our Menu
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-warm-white/30 text-warm-white hover:bg-white/10 px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-300"
          >
            Visit Us
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-warm-white/30 text-[10px] tracking-[3px] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-0.5 h-8 bg-gradient-to-b from-transparent to-warm-white/40"
        />
      </motion.div>
    </section>
  );
}
