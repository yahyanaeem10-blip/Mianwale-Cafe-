"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { MenuItem } from "@/data/menu";

interface MenuCardProps {
  item: MenuItem;
  index: number;
}

export default function MenuCard({ item, index }: MenuCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group flex items-center justify-between py-3 px-3 rounded-xl hover:bg-cream transition-all duration-200 cursor-default"
    >
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-coffee-dark group-hover:text-caramel transition-colors">
          {item.name}
        </h4>
        {item.description && (
          <p className="text-xs text-coffee-mid/70 mt-0.5 truncate">
            {item.description}
          </p>
        )}
      </div>
      <span className="text-sm font-bold text-caramel ml-3 whitespace-nowrap tabular-nums">
        {item.price}
      </span>
    </motion.div>
  );
}
