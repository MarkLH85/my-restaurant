function RecipeCard({ recipe, onSelect, disabled }) {
  return (
    <button
      className="recipe-card"
      type="button"
      onClick={() => onSelect(recipe.idMeal)}
      disabled={disabled}
      aria-label={`View recipe for ${recipe.strMeal}`}
    >
      <span className="recipe-card-image-wrap">
        {recipe.strMealThumb ? (
          <img className="recipe-card-image" src={recipe.strMealThumb} alt="" loading="lazy" />
        ) : (
          <span className="recipe-card-placeholder" aria-hidden="true">MR</span>
        )}
        <span className="recipe-card-arrow" aria-hidden="true">↗</span>
      </span>
      <span className="recipe-card-caption">
        <span className="recipe-card-kicker">A GOOD THING TO MAKE</span>
        <span className="recipe-card-title">{recipe.strMeal}</span>
      </span>
    </button>
  );
}

export default RecipeCard;
