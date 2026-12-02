import { useState } from "react";
import axios from "axios";
import RecipeCard from "./RecipeCard.jsx";
import RecipeDetail from "./RecipeDetail.jsx";
import "./App.css";

const RECIPES_API = import.meta.env.VITE_API_URL || "/api/recipes";

function getErrorMessage(error) {
  return error.response?.data?.error || "We couldn’t reach the recipe service. Please try again.";
}

function App() {
  const [ingredient, setIngredient] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function runRequest(message, request) {
    setLoading(true);
    setError("");
    setNotice(message);
    try {
      await request();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      setNotice("");
    } finally {
      setLoading(false);
    }
  }

  function searchRecipes(event) {
    event.preventDefault();
    const query = ingredient.trim();
    if (!query) {
      setError("Add an ingredient first, like chicken or tomato.");
      return;
    }

    void runRequest(`Looking for recipes with ${query}…`, async () => {
      const { data } = await axios.get(`${RECIPES_API}/search`, {
        params: { ingredient: query },
      });
      setRecipes(data);
      setSelectedRecipe(null);
      setNotice(data.length === 0 ? `No recipes found with ${query}. Try another ingredient.` : "");
    });
  }

  function getRandomRecipe() {
    void runRequest("Finding something delicious…", async () => {
      const { data } = await axios.get(`${RECIPES_API}/random`);
      setSelectedRecipe(data);
      setRecipes([]);
      setNotice("");
    });
  }

  function selectRecipe(id) {
    void runRequest("Getting the full recipe…", async () => {
      const { data } = await axios.get(`${RECIPES_API}/${encodeURIComponent(id)}`);
      setSelectedRecipe(data);
      setNotice("");
    });
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="My Restaurant home">
          <span className="brand-mark" aria-hidden="true">m.</span>
          <span>my restaurant</span>
        </a>
        <span className="topbar-note">GOOD FOOD, NO GUESSWORK</span>
      </header>

      <section className="search-hero">
        <div className="hero-copy">
          <p className="eyebrow">YOUR KITCHEN, YOUR NEXT FAVORITE</p>
          <h1>Make something<br /><em>wonderful.</em></h1>
          <p className="hero-description">
            Tell us what’s in your kitchen. We’ll find the recipe that makes it a meal.
          </p>
          <form className="search-form" onSubmit={searchRecipes}>
            <label className="visually-hidden" htmlFor="ingredient">Search by ingredient</label>
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input
              id="ingredient"
              value={ingredient}
              onChange={(event) => setIngredient(event.target.value)}
              placeholder="Try “chicken” or “tomato”"
              maxLength={80}
            />
            <button className="search-button" type="submit" disabled={loading}>
              Find recipes <span aria-hidden="true">→</span>
            </button>
          </form>
          <div className="hero-actions">
            <span className="hero-hint">Not sure what you want?</span>
            <button className="random-button" type="button" onClick={getRandomRecipe} disabled={loading}>
              Surprise me <span aria-hidden="true">✳</span>
            </button>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-ring" />
          <div className="hero-art-sticker"><span>made<br />with love</span><b>✳</b></div>
          <div className="hero-art-caption">A little inspiration<br />goes a long way.</div>
        </div>
      </section>

      <section className="results-section" aria-live="polite">
        <div className="results-heading">
          <div>
            <p className="eyebrow">{selectedRecipe ? "SOMETHING DELICIOUS" : "FRESH FROM THE KITCHEN"}</p>
            <h2>{selectedRecipe ? "The recipe" : "Let’s find your next meal."}</h2>
          </div>
          {recipes.length > 0 && (
            <span className="result-count">{recipes.length} {recipes.length === 1 ? "recipe" : "recipes"}</span>
          )}
        </div>

        {error && <p className="status-message status-error" role="alert">{error}</p>}
        {loading && <p className="status-message" role="status">{notice}</p>}
        {!loading && notice && !error && recipes.length === 0 && !selectedRecipe && (
          <p className="status-message">{notice}</p>
        )}

        {selectedRecipe ? (
          <RecipeDetail recipe={selectedRecipe} onBack={() => setSelectedRecipe(null)} />
        ) : recipes.length > 0 ? (
          <div className="recipe-grid">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.idMeal} recipe={recipe} onSelect={selectRecipe} disabled={loading} />
            ))}
          </div>
        ) : !loading && !error && !notice ? (
          <div className="empty-state">
            <span className="empty-spark" aria-hidden="true">✳</span>
            <p>Search for an ingredient or let us pick something for you.</p>
          </div>
        ) : null}
      </section>

      <footer className="site-footer">
        <span>MY RESTAURANT</span>
        <span>Made for the love of a good meal.</span>
        <span>Recipes by TheMealDB</span>
      </footer>
    </main>
  );
}

export default App;
