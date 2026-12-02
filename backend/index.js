import axios from "axios";
import cors from "cors";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = Number(process.env.PORT) || 3002;
const frontendOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:5173";
const mealDbUrl = "https://www.themealdb.com/api/json/v1/1";
const frontendDist = fileURLToPath(new URL("../frontend/dist/", import.meta.url));

app.use(cors({ origin: frontendOrigin }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

function handleProviderError(res, error) {
  console.error("TheMealDB request failed:", error.message);
  return res.status(502).json({
    error: "The recipe service is temporarily unavailable. Please try again.",
  });
}

app.get("/api/recipes/random", async (_req, res) => {
  try {
    const { data } = await axios.get(`${mealDbUrl}/random.php`, { timeout: 10000 });
    const recipe = data.meals?.[0];
    if (!recipe) {
      return res.status(502).json({ error: "The recipe service returned no recipe." });
    }
    return res.json(recipe);
  } catch (error) {
    return handleProviderError(res, error);
  }
});

app.get("/api/recipes/search", async (req, res) => {
  const ingredient = typeof req.query.ingredient === "string"
    ? req.query.ingredient.trim()
    : "";

  if (!ingredient) {
    return res.status(400).json({ error: "Enter an ingredient to search for." });
  }
  if (ingredient.length > 80) {
    return res.status(400).json({ error: "Ingredient searches must be 80 characters or fewer." });
  }

  try {
    const { data } = await axios.get(`${mealDbUrl}/filter.php`, {
      params: { i: ingredient },
      timeout: 10000,
    });
    return res.json(Array.isArray(data.meals) ? data.meals : []);
  } catch (error) {
    return handleProviderError(res, error);
  }
});

app.get("/api/recipes/:id", async (req, res) => {
  const { id } = req.params;
  if (!/^\d+$/.test(id)) {
    return res.status(400).json({ error: "Recipe ID must contain only digits." });
  }

  try {
    const { data } = await axios.get(`${mealDbUrl}/lookup.php`, {
      params: { i: id },
      timeout: 10000,
    });
    const recipe = data.meals?.[0];
    if (!recipe) {
      return res.status(404).json({ error: "Recipe not found." });
    }
    return res.json(recipe);
  } catch (error) {
    return handleProviderError(res, error);
  }
});

app.use(express.static(frontendDist));
app.get(/.*/, (req, res, next) => {
  if (req.path.startsWith("/api/")) {
    return next();
  }

  res.sendFile(path.join(frontendDist, "index.html"), (error) => {
    if (error) {
      next(error);
    }
  });
});

app.listen(port, () => {
  console.log(`My Restaurant API listening on http://localhost:${port}`);
});
