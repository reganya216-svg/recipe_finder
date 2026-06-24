function RecipeCard({ recipe, onView }) {
  return (
    <div className="recipe-card">

      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
      />

      <h3>{recipe.strMeal}</h3>

      <button
        onClick={() => onView(recipe.idMeal)}
      >
        View Recipe
      </button>

    </div>
  );
}

export default RecipeCard;