"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface ReviewCardProps {
  name: string;
  rating: number;
  text: string;
  image: string;
  index: number;
}

export default function ReviewCard({ name, rating, text, image, index }: ReviewCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative bg-warm-white border border-foam rounded-2xl p-6 hover:border-caramel/20 hover:shadow-lg hover:shadow-coffee-dark/5 transition-all duration-300 group"
    >
      {/* Quote icon */}
      <Quote className="absolute top-4 right-4 w-8 h-8 text-caramel/10 group-hover:text-caramel/20 transition-colors" />

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? "text-caramel fill-caramel" : "text-foam"
            }`}
          />
        ))}
      </div>

      {/* Text */}
      <p className="text-sm text-coffee-mid/80 leading-relaxed mb-5 italic">
        &ldquo;{text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-foam">
          <Image
            src={image}
            alt={name}
            width={40}
            height={40}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-semibold text-coffee-dark">{name}</p>
          <p className="text-xs text-coffee-mid/60">Customer</p>
        </div>
      </div>
    </motion.div>
  );
}
