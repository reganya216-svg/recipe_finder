import { useState } from "react";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [ingredient, setIngredient] = useState("");
  const [loading, setLoading] = useState(false);

  const searchRecipes = async (term) => {
    if (!term.trim()) return;

    setLoading(true);

    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${term}`
      );

      const data = await res.json();
      setRecipes(data.meals || []);
    } catch (err) {
      console.error(err);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const getRecipeDetails = async (id) => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );

    const data = await res.json();

    if (data.meals) {
      setSelectedRecipe(data.meals[0]);
    }
  };

  return (
    <div className="container">
      <h1>🍽 Recipe Finder</h1>

      <div className="search-box">
        <input
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
          placeholder="Enter ingredient..."
        />

        <button onClick={() => searchRecipes(ingredient)}>
          Search
        </button>
      </div>

      <div className="categories">
        <button onClick={() => searchRecipes("chicken")}>Chicken</button>
        <button onClick={() => searchRecipes("beef")}>Beef</button>
        <button onClick={() => searchRecipes("rice")}>Rice</button>
      </div>

      {loading && <h2>Loading...</h2>}

      {!loading && recipes.length === 0 && (
        <p>No recipes found</p>
      )}

      <div className="recipe-grid">
        {recipes.map((r) => (
          <div key={r.idMeal} className="recipe-card">
            <img src={r.strMealThumb} />
            <h3>{r.strMeal}</h3>
            <button onClick={() => getRecipeDetails(r.idMeal)}>
              View
            </button>
          </div>
        ))}
      </div>

      {selectedRecipe && (
        <div className="modal-overlay">
          <div className="modal">
            <button onClick={() => setSelectedRecipe(null)}>
              ✖
            </button>

            <h2>{selectedRecipe.strMeal}</h2>
            <img src={selectedRecipe.strMealThumb} />
            <p>{selectedRecipe.strInstructions}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;