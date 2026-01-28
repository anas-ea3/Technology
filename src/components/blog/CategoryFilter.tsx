"use client";

import { motion } from "framer-motion";

import type { BlogCategory } from "@/types/blog.types";

interface CategoryFilterProps {
  /** Available categories to filter by */
  categories: BlogCategory[];
  /** Currently selected category (null for all) */
  selected: BlogCategory | null;
  /** Callback when category is selected */
  onSelect: (category: BlogCategory | null) => void;
}

/**
 * Category filter pills for filtering blog posts.
 */
export function CategoryFilter({
  categories,
  selected,
  onSelect,
}: CategoryFilterProps) {
  const allCategories: (BlogCategory | null)[] = [null, ...categories];

  return (
    <div className="mb-8 flex flex-wrap justify-center gap-2">
      {allCategories.map((category) => {
        const isSelected = selected === category;
        const label = category || "All";

        return (
          <motion.button
            key={label}
            onClick={() => onSelect(category)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              isSelected
                ? "bg-gradient-to-r from-[#703a95] to-[#532b6e] text-white shadow-lg shadow-[#703a95]/25"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            }`}
          >
            {label}
          </motion.button>
        );
      })}
    </div>
  );
}
