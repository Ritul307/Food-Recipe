const searchBox = document.querySelector('.searchBox');
const searchBtn = document.querySelector('.searchBtn');
const recipeContainer = document.querySelector('.recipe-container');
const recipeDetails = document.querySelector('.recipe-details');
const recipeDetailsContent = document.querySelector('.recipe-details-content');
const recipeCloseBtn = document.querySelector('.recipe-close-btn');

// Fetch recipes from API
const fetchRecipe = async (query) => {
  recipeContainer.innerHTML = "<h2>Fetching Recipes...</h2>";

  const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
  const response = await data.json();

  recipeContainer.innerHTML = "";

  if (!response.meals) {
    recipeContainer.innerHTML = "<h2>No recipes found. Try another search!</h2>";
    return;
  }

  response.meals.forEach(meal => {
    const recipeDiv = document.createElement('div');
    recipeDiv.classList.add('recipe');

    recipeDiv.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <h3>${meal.strMeal}</h3>
      <p>${meal.strArea} Dish</p>
      <p>Belongs to <span>${meal.strCategory}</span> Category</p>
      <button class="view-btn">View Recipe</button>
    `;

    recipeDiv.querySelector('.view-btn').addEventListener('click', () => {
      openRecipePopup(meal);
    });

    recipeContainer.appendChild(recipeDiv);
  });
};

// Generate ingredients list
const getIngredientsList = (meal) => {
  let ingredients = "";
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients += `<li>${measure} ${ingredient}</li>`;
    }
  }
  return ingredients;
};

// Open popup
const openRecipePopup = (meal) => {
  recipeDetailsContent.innerHTML = `
    <h2>${meal.strMeal}</h2>
    <h3>Ingredients:</h3>
    <ul>${getIngredientsList(meal)}</ul>
    <h3>Instructions:</h3>
    <p>${meal.strInstructions}</p>
    ${meal.strYoutube
      ? `<a href="${meal.strYoutube}" target="_blank" class="yt-link">Watch on YouTube</a>`
      : ""
    }
  `;
  recipeDetails.style.display = "block";
};

// Close popup
recipeCloseBtn.addEventListener('click', () => {
  recipeDetails.style.display = "none";
});

// Search event
searchBtn.addEventListener('click', (e) => {
  e.preventDefault();
  const searchInput = searchBox.value.trim();
  if (searchInput) fetchRecipe(searchInput);
});
