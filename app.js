// ---------------- Recipe Data ----------------
// Original data NEVER changes
const recipes = [
  { id: 1, title: "Classic Spaghetti Carbonara", time: 25, difficulty: "easy", description: "A creamy Italian pasta dish." },
  { id: 2, title: "Chicken Tikka Masala", time: 45, difficulty: "medium", description: "Tender chicken in spiced sauce." },
  { id: 3, title: "Homemade Croissants", time: 180, difficulty: "hard", description: "Buttery French pastries." },
  { id: 4, title: "Greek Salad", time: 15, difficulty: "easy", description: "Fresh vegetables and feta." },
  { id: 5, title: "Beef Wellington", time: 120, difficulty: "hard", description: "Beef wrapped in pastry." },
  { id: 6, title: "Vegetable Stir Fry", time: 20, difficulty: "easy", description: "Quick mixed vegetables." },
  { id: 7, title: "Pad Thai", time: 30, difficulty: "medium", description: "Thai noodles with sauce." },
  { id: 8, title: "Margherita Pizza", time: 60, difficulty: "medium", description: "Classic pizza." }
];

// ---------------- DOM Elements ----------------
const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll(".filters button");
const sortButtons = document.querySelectorAll(".sorts button");

// ---------------- App State ----------------
let currentFilter = "all";
let currentSort = "none";

// ---------------- Pure Functions ----------------

// Create ONE recipe card
const createRecipeCard = (recipe) => `
  <div class="recipe-card">
    <h3>${recipe.title}</h3>
    <p>${recipe.time} min | ${recipe.difficulty}</p>
    <p>${recipe.description}</p>
  </div>
`;

// Filter recipes
const filterRecipes = (recipes, filter) => {
  if (filter === "all") return recipes;
  if (filter === "quick") return recipes.filter(r => r.time <= 30);
  return recipes.filter(r => r.difficulty === filter);
};

// Sort recipes
const sortRecipes = (recipes, sortType) => {
  if (sortType === "name") {
    return [...recipes].sort((a, b) => a.title.localeCompare(b.title));
  }
  if (sortType === "time") {
    return [...recipes].sort((a, b) => a.time - b.time);
  }
  return recipes;
};

// ---------------- Render ----------------
const renderRecipes = (recipesToRender) => {
  recipeContainer.innerHTML = recipesToRender
    .map(createRecipeCard)
    .join("");
};

// ---------------- Update Display (MAIN FUNCTION) ----------------
const updateDisplay = () => {
  const filtered = filterRecipes(recipes, currentFilter);
  const sorted = sortRecipes(filtered, currentSort);
  renderRecipes(sorted);
};

// ---------------- Event Listeners ----------------
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    updateDisplay();
  });
});

sortButtons.forEach(button => {
  button.addEventListener("click", () => {
    sortButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    currentSort = button.dataset.sort;
    updateDisplay();
  });
});

// ---------------- Initial Load ----------------
updateDisplay();