"use client";

import { useState } from "react";
import RecipeCard from "./RecipeCard";
import type { Recipe } from "../data/recipes";

export default function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredRecipes = recipes.filter(
    (recipe) =>
      recipe.title.toLowerCase().includes(normalizedQuery) ||
      recipe.cuisine.toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      <div className="recipe-search">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          focusable="false"
        >
          <circle cx="8.75" cy="8.75" r="5.75" />
          <path d="m13 13 4 4" />
        </svg>
        <input
          aria-label="Search recipes by name or cuisine"
          type="search"
          placeholder="Search recipes or cuisines..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <span className="recipe-search__count" aria-live="polite">
          {filteredRecipes.length} {filteredRecipes.length === 1 ? "recipe" : "recipes"}
        </span>
      </div>

      {filteredRecipes.length > 0 ? (
        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <p className="recipe-grid__empty" role="status">
          No recipes match &ldquo;{query.trim()}&rdquo;. Try another name or
          cuisine.
        </p>
      )}
    </>
  );
}
