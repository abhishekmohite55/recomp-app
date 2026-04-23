# Body Recomposition Protocol — React App

## Local Setup

```bash
cd recomp-app
npm install
npm start
```

Opens at http://localhost:3000

## Build for Production

```bash
npm run build
```

Creates a `build/` folder — ready to deploy.

---

## Free Hosting Options

### Option 1: Vercel (Recommended — easiest)
1. Go to https://vercel.com → Sign up free
2. Install CLI: `npm i -g vercel`
3. Run: `vercel` inside the project folder
4. Follow prompts → Live in 60 seconds
5. Free custom domain: yourname.vercel.app

### Option 2: Netlify
1. Go to https://netlify.com → Sign up free
2. Run `npm run build`
3. Drag the `build/` folder onto netlify.com/drop
4. Instant deploy → yourname.netlify.app

### Option 3: GitHub Pages
1. Push to GitHub
2. Run: `npm install --save-dev gh-pages`
3. Add to package.json: `"homepage": "https://yourusername.github.io/recomp-app"`
4. Add scripts: `"predeploy": "npm run build"`, `"deploy": "gh-pages -d build"`
5. Run: `npm run deploy`

---

## Features

- **Workout editing**: Add/edit/delete exercises, muscle groups per day
- **Diet editing**: Add/edit/delete food items per meal with live macro calculation
- **Auto macro tracking**: Calories, protein, carbs, fats calculated automatically
- **Print diet plan**: A4-optimised print layout from the diet tab
- **Persistent storage**: All changes saved in browser localStorage
- **API-ready**: Diet macros calculated per food item, ready for nutrition API integration

## Future API Integration (Nutrition)

The diet data structure is ready for API integration. Each food item has:
```json
{ "name": "Chicken breast", "quantity": "180g", "protein": 42, "carbs": 0, "fats": 4, "calories": 204 }
```

When integrating a nutrition API (e.g. Open Food Facts, USDA FoodData):
1. Add a search input in the FoodModal
2. Call the API with the food name
3. Auto-populate protein/carbs/fats/calories from the response
4. User confirms and saves

The calculation layer is already built — just connect the data source.
