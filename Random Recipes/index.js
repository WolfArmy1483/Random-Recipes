// my api key for spoonacular (used to fetch random recipes)
const API_KEY = "275d58779ccf4e22af03e792e8819fff";

// grab the ul element where recipes will be shown
const recipeListEl = document.getElementById("recipe-list");

// function that takes recipes data and builds html elements
function displayRecipes(recipes) {
  // clear old results before adding new ones
  recipeListEl.innerHTML = "";

  // loop through each recipe and build a list item
  recipes.forEach((recipe) => {
    const recipeItemEl = document.createElement("li");
    recipeItemEl.classList.add("recipe-item");

    // recipe image
    recipeImageEl = document.createElement("img");
    recipeImageEl.src = recipe.image;
    recipeImageEl.alt = "recipe image"; // alt for accessiblity

    // recipe title
    recipeTitleEl = document.createElement("h2");
    recipeTitleEl.innerText = recipe.title;

    // ingredients list, joined with commas
    recipeIngredientsEl = document.createElement("p");
    recipeIngredientsEl.innerHTML = `
        <strong>Ingredients:</strong> ${recipe.extendedIngredients
          .map((ingredient) => ingredient.original)
          .join(", ")}
    `;

    // link to full recipe source
    recipeLinkEl = document.createElement("a");
    recipeLinkEl.href = recipe.sourceUrl;
    recipeLinkEl.innerText = "View Recipe";

    // put everything into li
    recipeItemEl.appendChild(recipeImageEl);
    recipeItemEl.appendChild(recipeTitleEl);
    recipeItemEl.appendChild(recipeIngredientsEl);
    recipeItemEl.appendChild(recipeLinkEl);

    // add li into the ul
    recipeListEl.appendChild(recipeItemEl);
  });
}

// async fn to fetch recipes from the api
async function getRecipes() {
  // fetch 20 random recipes from spoonacular api
  const response = await fetch(
    `https://api.spoonacular.com/recipes/random?number=20&apiKey=${API_KEY}`
  );

  // parse the response into json
  const data = await response.json();

  // return only the recipes part of the data
  return data.recipes;
}

// init app, fetch recipes, then display them
async function init() {
  const recipes = await getRecipes();
  displayRecipes(recipes);
}

// call init when page loads
init();