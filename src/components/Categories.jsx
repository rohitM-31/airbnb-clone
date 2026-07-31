import { useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiSliders } from "react-icons/fi";
import { categories } from "../data/listings";

export default function Categories({ active, onSelect }) {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 240, behavior: "smooth" });
  };

  return (
    <div className="categories-bar">
      <button
        className="categories-arrow categories-arrow-left"
        onClick={() => scroll(-1)}
        aria-label="Scroll categories left"
      >
        <FiChevronLeft />
      </button>

      <div className="categories-list" ref={scrollRef}>
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={
              "category-item" + (active === cat.id ? " category-active" : "")
            }
            onClick={() => onSelect(cat.id)}
          >
            <span className="category-icon">{cat.icon}</span>
            <span className="category-label">{cat.label}</span>
          </button>
        ))}
      </div>

      <button
        className="categories-arrow categories-arrow-right"
        onClick={() => scroll(1)}
        aria-label="Scroll categories right"
      >
        <FiChevronRight />
      </button>

      <button className="filters-btn">
        <FiSliders />
        <span>Filters</span>
      </button>
    </div>
  );
}
