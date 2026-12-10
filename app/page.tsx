import RecipeCard from "./components/RecipeCard";
import { recipes } from "./data/recipes";

export default function Home() {
  const cuisineCount = new Set(recipes.map((recipe) => recipe.cuisine)).size;

  return (
    <main>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            A fresh take on what&apos;s for dinner
          </p>
          <h1 id="hero-title">
            Good food,
            <br />
            <span>good mood.</span>
          </h1>
          <p className="hero__description">
            Little cooking wins for whatever kind of day you&apos;re having.
            Find something lovely, gather a few ingredients, and make it yours.
          </p>
          <a className="button-primary" href="#recipes">
            Explore the recipes <span aria-hidden="true">↓</span>
          </a>
          <div className="hero__stats" aria-label="Recipe collection facts">
            <div>
              <strong>{recipes.length}</strong>
              <span>fresh ideas</span>
            </div>
            <span className="hero__stat-divider" aria-hidden="true" />
            <div>
              <strong>{cuisineCount}</strong>
              <span>cuisines to explore</span>
            </div>
          </div>
        </div>
        <div className="hero__art" aria-hidden="true">
          <div className="hero__sun" />
          <div className="hero__plate">
            <span className="hero__plate-emoji">🥗</span>
          </div>
          <span className="hero__spark hero__spark--one">✳</span>
          <span className="hero__spark hero__spark--two">✦</span>
        </div>
      </section>

      <section
        className="recipes-section shell"
        id="recipes"
        aria-labelledby="recipes-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE RECIPE BOX</p>
            <h2 id="recipes-title">A few good things.</h2>
            <p className="section-heading__description">
              For slow Sundays, busy Tuesdays, and everything in between.
            </p>
          </div>
          <span className="recipe-count">
            <span className="recipe-count__dot" aria-hidden="true" />
            {recipes.length} recipes to try
          </span>
        </div>

        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      <footer className="site-footer" id="about">
        <div className="shell site-footer__inner">
          <p className="brand brand--footer">
            <span className="brand__mark" aria-hidden="true">
              n
            </span>
            <span>
              next<span className="brand__accent">bites</span>
            </span>
          </p>
          <p>Good food starts with one good idea.</p>
          <span>© 2026 NextBites</span>
        </div>
      </footer>
    </main>
  );
}