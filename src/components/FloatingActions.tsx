"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { cafeInfo } from "@/data/menu";

const waNumber = cafeInfo.phone.replace(/[^0-9]/g, "");
const waLink = `https://wa.me/${waNumber}`;

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* WhatsApp */}
      <motion.a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 300 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:shadow-[#25D366]/40 transition-shadow duration-300"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-espresso text-cream text-xs font-medium px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-lg pointer-events-none">
          Chat on WhatsApp
        </span>
      </motion.a>

      {/* Call Now */}
      <motion.a
        href={`tel:${cafeInfo.phone}`}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.7, type: "spring", stiffness: 300 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-caramel text-white shadow-lg shadow-caramel/30 hover:shadow-xl hover:shadow-caramel/40 transition-shadow duration-300"
        aria-label="Call Now"
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-espresso text-cream text-xs font-medium px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-lg pointer-events-none">
          Call Now
        </span>
      </motion.a>
    </div>
  );
}
