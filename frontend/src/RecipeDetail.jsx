function getIngredients(recipe) {
  return Array.from({ length: 20 }, (_, index) => {
    const ingredient = recipe[`strIngredient${index + 1}`]?.trim();
    const measure = recipe[`strMeasure${index + 1}`]?.trim();
    return ingredient ? { ingredient, measure } : null;
  }).filter(Boolean);
}

function RecipeDetail({ recipe, onBack }) {
  const ingredients = getIngredients(recipe);
  const instructions = (recipe.strInstructions || "")
    .split(/\r?\n/)
    .map((step) => step.trim())
    .filter(Boolean);

  return (
    <article className="recipe-detail">
      <button className="back-button" type="button" onClick={onBack}>
        <span aria-hidden="true">←</span> Back to recipes
      </button>
      <div className="detail-hero">
        {recipe.strMealThumb && (
          <img className="detail-image" src={recipe.strMealThumb} alt={recipe.strMeal} />
        )}
        <div className="detail-heading">
          <p className="eyebrow">THE GOOD STUFF</p>
          <h2>{recipe.strMeal}</h2>
          <div className="detail-tags">
            {recipe.strArea && <span>{recipe.strArea}</span>}
            {recipe.strCategory && <span>{recipe.strCategory}</span>}
          </div>
        </div>
      </div>
      <div className="detail-columns">
        <section className="ingredients-panel">
          <p className="eyebrow">WHAT YOU’LL NEED</p>
          <h3>Ingredients</h3>
          {ingredients.length ? (
            <ul className="ingredient-list">
              {ingredients.map(({ ingredient, measure }) => (
                <li key={ingredient}>
                  <span>{ingredient}</span>
                  <span>{measure || "to taste"}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted-copy">No ingredient list is available for this recipe.</p>
          )}
        </section>
        <section className="instructions-panel">
          <p className="eyebrow">LET’S GET COOKING</p>
          <h3>Instructions</h3>
          {instructions.length ? (
            <ol className="instruction-list">
              {instructions.map((step, index) => (
                <li key={`${index}-${step.slice(0, 24)}`}>
                  <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="muted-copy">No cooking instructions are available for this recipe.</p>
          )}
          {recipe.strSource && (
            <a className="source-link" href={recipe.strSource} target="_blank" rel="noreferrer">
              View recipe source <span aria-hidden="true">↗</span>
            </a>
          )}
        </section>
      </div>
    </article>
  );
}

export default RecipeDetail;
