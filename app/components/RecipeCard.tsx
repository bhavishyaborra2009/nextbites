// app/components/RecipeCard.tsx
import Link from "next/link";
import type { Recipe } from "../data/recipes";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link
      className="recipe-card"
      href={`/recipe/${recipe.id}`}
      aria-label={`View ${recipe.title} recipe`}
    >
      <article>
        <div className={`recipe-art recipe-art--${recipe.tone}`}>
          <span className="recipe-art__emoji" role="img" aria-label={recipe.title}>
            {recipe.emoji}
          </span>
          <span className="recipe-art__label">A little inspiration</span>
        </div>
        <div className="recipe-card__body">
          <div className="recipe-card__topline">
            <span className="recipe-card__cuisine">{recipe.cuisine}</span>
            <span className="recipe-card__difficulty">{recipe.difficulty}</span>
          </div>
          <h3>{recipe.title}</h3>
          <p>{recipe.description}</p>
          <div className="recipe-card__footer">
            <span className="recipe-card__time">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                focusable="false"
              >
                <circle cx="10" cy="10" r="7.25" />
                <path d="M10 5.5v4.75l3 1.75" />
              </svg>
              {recipe.minutes} min
            </span>
            <span className="recipe-card__arrow" aria-hidden="true">
              ↗
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
