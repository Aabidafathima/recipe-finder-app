import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  useEffect(() => {
    fetchCategories();
    fetchRecipes("chicken");
  }, []);

  const fetchCategories = async () => {
    const res = await fetch(
      "https://www.themealdb.com/api/json/v1/1/categories.php"
    );
    const data = await res.json();
    setCategories(data.categories);
  };

  const fetchRecipes = async (query) => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const data = await res.json();
    setRecipes(data.meals || []);
  };

  const searchRecipes = () => {
    if (search.trim()) {
      fetchRecipes(search);
    }
  };

  const filterCategory = async (category) => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    const data = await res.json();
    setRecipes(data.meals || []);
  };

  const getRecipeDetails = async (id) => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    const data = await res.json();
    setSelectedRecipe(data.meals[0]);
  };

  return (
    <div className="app">
      <h1>🍽 Recipe Finder</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search Recipe..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={searchRecipes}>Search</button>

        <select onChange={(e) => filterCategory(e.target.value)}>
          <option>Select Category</option>

          {categories.map((cat) => (
            <option key={cat.idCategory} value={cat.strCategory}>
              {cat.strCategory}
            </option>
          ))}
        </select>
      </div>

      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <div className="card" key={recipe.idMeal}>
            <img src={recipe.strMealThumb} alt={recipe.strMeal} />

            <div className="card-content">
              <h3>{recipe.strMeal}</h3>

              <button
                onClick={() => getRecipeDetails(recipe.idMeal)}
              >
                View Recipe
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedRecipe && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedRecipe(null)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className="close"
              onClick={() => setSelectedRecipe(null)}
            >
              &times;
            </span>

            <h2>{selectedRecipe.strMeal}</h2>

            <img
              src={selectedRecipe.strMealThumb}
              alt={selectedRecipe.strMeal}
            />

            <p>
              <strong>Category:</strong>{" "}
              {selectedRecipe.strCategory}
            </p>

            <p>
              <strong>Area:</strong>{" "}
              {selectedRecipe.strArea}
            </p>

            <h3>Instructions</h3>

            <p>{selectedRecipe.strInstructions}</p>

            {selectedRecipe.strYoutube && (
              <a
                href={selectedRecipe.strYoutube}
                target="_blank"
                rel="noreferrer"
              >
                ▶ Watch Tutorial
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;