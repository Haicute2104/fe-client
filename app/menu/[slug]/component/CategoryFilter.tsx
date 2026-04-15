"use client";

import type { Category } from "@/types/category";

interface CategoryFilterProps {
  categories: Category[];
  activeCategory: string | null;
  onSelect: (id: string | null) => void;
}

export default function CategoryFilter({
  categories,
  activeCategory,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div className="flex gap-3 overflow-x-auto pt-1 scrollbar-hide pb-8">
      <button
        onClick={() => onSelect(null)}
        className={`shrink-0 rounded-full px-5 py-2 text-base font-medium transition-colors ${
          activeCategory === null
            ? "bg-[#ACCAE1] text-white"
            : "bg-slate-100 text-slate-600"
        }`}
      >
        Tất cả
      </button>
      {categories.map((c) => (
        <button
          key={c._id}
          onClick={() => onSelect(activeCategory === c._id ? null : c._id)}
          className={`shrink-0 rounded-full px-5 py-2 text-base font-medium transition-colors ${
            activeCategory === c._id
              ? "bg-[#ACCAE1] text-white"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}