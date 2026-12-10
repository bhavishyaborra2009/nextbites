export type Recipe = {
  id: string;
  title: string;
  description: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  tone: "peach" | "green" | "lavender" | "yellow" | "blue" | "pink";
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
  },
];
