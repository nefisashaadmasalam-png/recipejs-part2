// ---------------- Recipe Data ----------------
// Original data NEVER changes
console.log("APP.JS LOADED");
const recipes = [
  {
    id: 1,
    title: "Classic Spaghetti Carbonara",
    time: 25,
    difficulty: "easy",
    description: "A creamy Italian pasta dish.",
    ingredients: ["Spaghetti", "Eggs", "Parmesan", "Pancetta", "Black pepper"],
    steps: [
      "Boil pasta",
      "Cook pancetta",
      {
        text: "Prepare sauce",
        substeps: ["Beat eggs with parmesan", "Mix with pancetta"]
      },
      "Combine pasta with sauce",
      "Serve hot"
    ]
  },
  {
    id: 2,
    title: "Chicken Tikka Masala",
    time: 45,
    difficulty: "medium",
    description: "Tender chicken in spiced sauce.",
    ingredients: ["Chicken", "Yogurt", "Garam masala", "Tomato puree", "Cream"],
    steps: [
      "Marinate chicken",
      "Cook chicken",
      {
        text: "Prepare sauce",
        substeps: ["Saute onions", "Add tomato puree", "Add cream and spices"]
      },
      "Combine chicken with sauce",
      "Garnish and serve"
    ]
  }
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
    .map(recipe => `
      <div class="recipe-card">
        <h3>${recipe.title}</h3>
        <p>${recipe.time} min | ${recipe.difficulty}</p>
        <p>${recipe.description}</p>

        <button class="toggle-btn" data-type="steps">Show Steps</button>
        <button class="toggle-btn" data-type="ingredients">Show Ingredients</button>

        <div class="steps-container" style="display:none;">
          <ul>
            ${recipe.steps.map(step =>
              typeof step === "string"
                ? `<li>${step}</li>`
                : `<li>${step.text}
                    <ul>
                      ${step.substeps.map(s => `<li>${s}</li>`).join("")}
                    </ul>
                  </li>`
            ).join("")}
          </ul>
        </div>

        <div class="ingredients-container" style="display:none;">
          <ul>
            ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
          </ul>
        </div>
      </div>
    `)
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
recipeContainer.addEventListener("click", (e) => {
  if (!e.target.classList.contains("toggle-btn")) return;

  const type = e.target.dataset.type;
  const card = e.target.closest(".recipe-card");
  const container = card.querySelector(`.${type}-container`);

  const isOpen = container.style.display === "block";
  container.style.display = isOpen ? "none" : "block";
  e.target.textContent = isOpen
    ? `Show ${type}`
    : `Hide ${type}`;
});
