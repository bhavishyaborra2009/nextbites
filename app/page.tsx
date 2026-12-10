import RecipeCard from "./components/recipecard";
import { recipes } from "./data/recipe";

export default function Home() {
  return (
    <main>
      <h1>Find your next bite.</h1>

      <div className="grid">
        {recipes.map((item) => (
          <RecipeCard key={item.id} recipe={item} />
        ))}
      </div>
    </main>
  );
}