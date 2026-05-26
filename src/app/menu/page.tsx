"use client";

import { motion } from "framer-motion";
import { Coffee, Utensils } from "lucide-react";
import { menu } from "@/data/menu";
import MenuCard from "@/components/MenuCard";

export default function MenuPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative pt-32 pb-16 lg:pb-20 overflow-hidden bg-espresso">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso via-espresso/95 to-espresso" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block text-xs tracking-[3px] uppercase text-caramel font-semibold mb-3">
              Our Menu
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-warm-white font-bold mb-4">
              What We Serve
            </h1>
            <p className="text-warm-white/60 text-lg max-w-xl mx-auto">
              From traditional chai to modern espresso — every item is made with
              love and the finest ingredients.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-16 lg:py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {menu.map((category, catIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{category.emoji}</span>
                  <h2 className="font-heading text-2xl sm:text-3xl text-coffee-dark font-bold">
                    {category.category}
                  </h2>
                  <div className="flex-1 h-px bg-foam ml-4" />
                </div>
                <div className="bg-warm-white border border-foam rounded-2xl p-3">
                  {category.items.map((item, i) => (
                    <MenuCard key={item.name} item={item} index={i} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
