// Recipe Data
const recipes = {
  pancakes: {
    title: "Pancakes",
    img: "https://source.unsplash.com/600x400/?pancakes",
    ingredients: ["1 cup flour", "2 eggs", "1 cup milk", "1 tbsp sugar", "Honey"],
    steps: ["Mix ingredients.", "Pour batter on pan.", "Cook both sides.", "Serve with honey."]
  },
  salad: {
    title: "Veggie Salad",
    img: "https://source.unsplash.com/600x400/?salad",
    ingredients: ["Lettuce", "Tomatoes", "Cucumber", "Olives", "Olive oil"],
    steps: ["Chop veggies.", "Mix in a bowl.", "Add olive oil & seasoning.", "Serve fresh."]
  },
  pasta: {
    title: "Italian Pasta",
    img: "https://source.unsplash.com/600x400/?pasta",
    ingredients: ["Pasta", "Tomato sauce", "Garlic", "Cheese", "Basil"],
    steps: ["Boil pasta.", "Prepare sauce.", "Mix pasta with sauce.", "Top with cheese & basil."]
  },
  cake: {
    title: "Chocolate Cake",
    img: "https://source.unsplash.com/600x400/?chocolate-cake",
    ingredients: ["Flour", "Cocoa powder", "Eggs", "Sugar", "Butter"],
    steps: ["Mix dry ingredients.", "Add eggs & butter.", "Bake at 180°C for 30 mins.", "Cool & serve."]
  }
};

// Show Recipe Popup
function showRecipe(key) {
  const recipe = recipes[key];
  document.getElementById("recipe-title").textContent = recipe.title;
  document.getElementById("recipe-img").src = recipe.img;

  // Ingredients
  const ingList = document.getElementById("recipe-ingredients");
  ingList.innerHTML = "";
  recipe.ingredients.forEach(item => {
    let li = document.createElement("li");
    li.textContent = item;
    ingList.appendChild(li);
  });

  // Steps
  const stepList = document.getElementById("recipe-steps");
  stepList.innerHTML = "";
  recipe.steps.forEach(step => {
    let li = document.createElement("li");
    li.textContent = step;
    stepList.appendChild(li);
  });

  document.getElementById("recipe-modal").style.display = "flex";
}

// Close Modal
function closeModal() {
  document.getElementById("recipe-modal").style.display = "none";
}

// Filter Recipes by Category
function filterRecipes(category) {
  const cards = document.querySelectorAll(".recipe-card");
  cards.forEach(card => {
    if (category === "all" || card.dataset.category === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// Search Recipes
document.getElementById("search").addEventListener("keyup", function() {
  let query = this.value.toLowerCase();
  const cards = document.querySelectorAll(".recipe-card");
  cards.forEach(card => {
    let title = card.querySelector("h3").textContent.toLowerCase();
    card.style.display = title.includes(query) ? "block" : "none";
  });
});

// Dark/Light Mode
document.getElementById("toggle-theme").addEventListener("click", function() {
  document.body.classList.toggle("dark");
  this.textContent = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});
