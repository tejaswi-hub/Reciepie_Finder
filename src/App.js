import React, { useState } from "react";
import axios from "axios";
import SearchBar from "./components/sb";
import RecipeList from "./components/rl";
import "./style.css";

function App() {
  const [recipes, setRecipes] = useState([]);

  const searchRecipes = async (ingredient) => {
    // Free public API (TheMealDB)
    const url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`;

    try {
      const response = await axios.get(url);
      console.log("API response:", response.data); // check console
      setRecipes(response.data.meals || []); // meals array or empty
    } catch (error) {
      console.error("Error fetching recipes:", error.message);
    }
  };

  return (
    <div className="App">
      <h1>Recipe Finder</h1>
      <SearchBar onSearch={searchRecipes} />
      <RecipeList recipes={recipes} />
      {recipes.length === 0 && <p>No recipes found. Try another ingredient.</p>}
    </div>
  );
}

export default App;
