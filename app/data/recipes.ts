export type Recipe = {
  id: string;
  title: string;
  description: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  tone: "peach" | "green" | "lavender" | "yellow" | "blue" | "pink";
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "lemony-orzo",
    title: "Lemony Garden Orzo",
    description: "A bright, one-pan bowl with greens, peas, and a little parmesan.",
    emoji: "🍋",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    tone: "peach",
    ingredients: [
      "250 g orzo",
      "1 lemon, zested and juiced",
      "150 g frozen peas",
      "2 handfuls baby spinach",
      "600 ml vegetable stock",
      "40 g grated parmesan",
    ],
    steps: [
      "Warm a splash of olive oil in a deep pan and toast the orzo for a minute.",
      "Pour in the stock, bring to a simmer, and cook for 8–10 minutes, stirring often.",
      "Stir in the peas and spinach until the peas are tender and the greens wilt.",
      "Finish with lemon zest, lemon juice, parmesan, and black pepper.",
    ],
  },
  {
    id: "miso-salmon-bowl",
    title: "Sticky Miso Salmon Bowl",
    description: "Glossy miso salmon, fluffy rice, and crisp cucumber in every bite.",
    emoji: "🍣",
    minutes: 30,
    difficulty: "Medium",
    cuisine: "Japanese-inspired",
    tone: "green",
    ingredients: [
      "2 salmon fillets",
      "2 tbsp white miso",
      "1 tbsp honey",
      "1 tbsp soy sauce",
      "200 g rice",
      "1 cucumber, thinly sliced",
    ],
    steps: [
      "Cook the rice according to the package directions.",
      "Mix the miso, honey, and soy sauce, then brush it over the salmon.",
      "Bake the salmon at 220°C for 10–12 minutes, until just cooked through.",
      "Serve over rice with sliced cucumber and any leftover glaze.",
    ],
  },
  {
    id: "crispy-chickpea-tacos",
    title: "Crispy Chickpea Tacos",
    description: "Smoky chickpeas tucked into warm tortillas with quick lime slaw.",
    emoji: "🌮",
    minutes: 20,
    difficulty: "Easy",
    cuisine: "Mexican-inspired",
    tone: "lavender",
    ingredients: [
      "1 can chickpeas, drained",
      "1 tsp smoked paprika",
      "8 small corn tortillas",
      "150 g shredded red cabbage",
      "1 lime",
      "4 tbsp plain yogurt",
    ],
    steps: [
      "Pat the chickpeas dry, toss with olive oil, smoked paprika, and a pinch of salt.",
      "Roast at 220°C for 20–25 minutes until golden and crisp.",
      "Toss the cabbage with lime juice and a pinch of salt.",
      "Warm the tortillas and fill with chickpeas, slaw, and a spoonful of yogurt.",
    ],
  },
  {
    id: "tomato-butter-beans",
    title: "Tomato Butter Beans",
    description: "Creamy beans simmered in a rich tomato sauce with crusty-bread energy.",
    emoji: "🍅",
    minutes: 35,
    difficulty: "Easy",
    cuisine: "Italian-inspired",
    tone: "yellow",
    ingredients: [
      "2 cans butter beans, drained",
      "1 can crushed tomatoes",
      "2 garlic cloves, minced",
      "1 tsp dried oregano",
      "2 tbsp olive oil",
      "Crusty bread, to serve",
    ],
    steps: [
      "Warm the olive oil in a skillet and gently cook the garlic until fragrant.",
      "Add tomatoes, oregano, and a pinch of salt; simmer for 10 minutes.",
      "Stir in the butter beans and simmer for another 10–12 minutes.",
      "Serve warm with crusty bread and a drizzle of olive oil.",
    ],
  },
  {
    id: "green-goddess-wrap",
    title: "Green Goddess Wrap",
    description: "Crunchy vegetables and herby yogurt wrapped up for an easy lunch.",
    emoji: "🥑",
    minutes: 15,
    difficulty: "Easy",
    cuisine: "Californian",
    tone: "blue",
    ingredients: [
      "2 large tortillas",
      "1 ripe avocado",
      "1 small cucumber, sliced",
      "1 cup shredded lettuce",
      "100 g plain Greek yogurt",
      "1 handful fresh herbs",
    ],
    steps: [
      "Stir the yogurt with finely chopped herbs, a squeeze of lemon, and a pinch of salt.",
      "Spread the herby yogurt over each tortilla.",
      "Layer on the avocado, cucumber, and lettuce.",
      "Fold in the sides, roll tightly, and slice in half to serve.",
    ],
  },
  {
    id: "coconut-curry-noodles",
    title: "Coconut Curry Noodles",
    description: "Comforting noodles in a silky coconut broth with a gentle kick.",
    emoji: "🍜",
    minutes: 25,
    difficulty: "Medium",
    cuisine: "Thai-inspired",
    tone: "pink",
    ingredients: [
      "200 g rice noodles",
      "1 can coconut milk",
      "2 tbsp red curry paste",
      "500 ml vegetable stock",
      "150 g sugar snap peas",
      "1 lime",
    ],
    steps: [
      "Soak or cook the rice noodles according to the package directions, then drain.",
      "Fry the curry paste in a saucepan for a minute until fragrant.",
      "Add the coconut milk and stock; simmer gently for 8 minutes.",
      "Add the snap peas and cook for 2 minutes, then serve with noodles and lime.",
    ],
  },
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}
