import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, recipes } from "../../data/recipes";

export const instant = false;

export function generateStaticParams() {
  return recipes.map((recipe) => ({ id: recipe.id }));
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="recipe-detail shell">
      <Link className="recipe-detail__back" href="/#recipes">
        <span aria-hidden="true">←</span> Back to all recipes
      </Link>

      <header className="recipe-detail__hero">
        <div className={`recipe-detail__art recipe-art--${recipe.tone}`}>
          <span className="recipe-detail__emoji" role="img" aria-label={recipe.title}>
            {recipe.emoji}
          </span>
        </div>
        <div className="recipe-detail__intro">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {recipe.cuisine}
          </p>
          <h1>{recipe.title}</h1>
          <p className="recipe-detail__description">{recipe.description}</p>
          <div className="recipe-detail__meta">
            <span>
              <span aria-hidden="true">◷</span> {recipe.minutes} minutes
            </span>
            <span>{recipe.difficulty}</span>
          </div>
        </div>
      </header>

      <div className="recipe-detail__content">
        <section aria-labelledby="ingredients-title">
          <p className="eyebrow">WHAT YOU&apos;LL NEED</p>
          <h2 id="ingredients-title">Ingredients</h2>
          <ul className="recipe-detail__list recipe-detail__ingredients">
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="steps-title">
          <p className="eyebrow">LET&apos;S MAKE IT</p>
          <h2 id="steps-title">The steps</h2>
          <ol className="recipe-detail__list recipe-detail__steps">
            {recipe.steps.map((step, index) => (
              <li key={step}>
                <span className="recipe-detail__step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}
