# My Restaurant

A recipe finder for making meals from ingredients you already have. Search by
ingredient, open full recipe details, or get a random idea. Recipe data is
provided by [TheMealDB](https://www.themealdb.com/).

## Stack

- React and Vite
- Express and Axios
- TheMealDB API

## Run locally

Requires Node.js 20.19+ or 22.12+.

In one terminal:

```powershell
cd backend
npm install
npm run dev
```

In another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. Vite proxies `/api` requests to the local Express
server on port 3002.

## Deploy on Render

The included `render.yaml` deploys the frontend and API together as one web
service. Render builds the Vite app, then Express serves both the static site
and `/api` routes. No API key is required; the app calls TheMealDB.

## Project features

- Ingredient search with input validation and empty-result messaging
- Random recipe discovery
- Recipe details with ingredients, measurements, instructions, and source link
- Loading and API error states
- Responsive React interface
