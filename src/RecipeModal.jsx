function RecipeModal({ recipe, onClose }) {
  return (
    <div className="modal-overlay">

      <div className="modal">

        <button
          className="close-btn"
          onClick={onClose}
        >
          X
        </button>

        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
        />

        <h2>{recipe.strMeal}</h2>

        <h4>Category</h4>
        <p>{recipe.strCategory}</p>

        <h4>Cuisine</h4>
        <p>{recipe.strArea}</p>

        <h4>Instructions</h4>
        <p>{recipe.strInstructions}</p>

      </div>
    </div>
  );
}

export default RecipeModal;