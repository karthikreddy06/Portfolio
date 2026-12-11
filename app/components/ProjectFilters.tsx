"use client";

import { useState, type ReactNode } from "react";
import { categories, type Category } from "../data/categories";

type Filter = "All" | Category;

export default function ProjectFilters({
  cards,
}: {
  cards: { slug: string; categories: Category[]; content: ReactNode }[];
}) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = cards.filter((card) => filter === "All" || card.categories.includes(filter));

  return (
    <>
      <div className="filter-row">
        <div className="filters" role="group" aria-label="Filter projects">
          {(["All", ...categories] as const).map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              aria-controls="project-results"
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <p className="filter-count" role="status">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      </div>
      <div id="project-results" className="project-grid">
        {visible.map((card) => <div key={card.slug}>{card.content}</div>)}
      </div>
    </>
  );
}
