# Body Recomposition Protocol — React App

A comprehensive web application designed to track and manage fitness progress, including custom diet plans, workout splits, supplement schedules, and body composition snapshots.

## Features

- **Progress Snapshots**: Track weight, body fat percentage, muscle mass, and other metrics with interactive visual progress bars.
- **Workout Split Management**: Customize and track weekly workout routines, categorized by push, pull, legs, or specific muscle groups.
- **Diet Planning**: Build detailed meal plans, log food items, and monitor macros (protein, carbs, fats, calories) with real-time calculations.
- **Firebase Integration**: Cloud-based data storage and retrieval using Firebase Firestore, ensuring data is synced across devices.
- **Body Snapshot Parser**: Analyze physical progress using structured data from sources like `Body_snapshot.txt`.

## Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- Firebase account

### Local Setup

1. **Clone the repository** (if you haven't already).

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   - Create a `.env` file in the root directory.
   - Use `.env.example` as a reference.
   - Add your Firebase project configuration keys:
     ```env
     VITE_FIREBASE_API_KEY="YOUR_API_KEY"
     VITE_FIREBASE_AUTH_DOMAIN="YOUR_PROJECT_ID.firebaseapp.com"
     VITE_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
     VITE_FIREBASE_STORAGE_BUCKET="YOUR_PROJECT_ID.firebasestorage.app"
     VITE_FIREBASE_MESSAGING_SENDER_ID="YOUR_SENDER_ID"
     VITE_FIREBASE_APP_ID="YOUR_APP_ID"
     ```

4. **Run the Development Server**:
   ```bash
   npm start
   ```
   *The app will open at `http://localhost:3000` (or the port specified).*

## File Structure Highlights

- `src/firebase.js`: Contains the Firebase initialization code.
- `src/lib/firestore.js`: Utility functions for interacting with Firestore.
- `Body_snapshot.txt`: An anonymized sample of InBody scan data used for progress tracking and testing the app's parsing capabilities. 
- `.env.example`: A template for the environment variables required to run the application securely.

## Building for Production

To create an optimized production build:

```bash
npm run build
```

This creates a `dist/` or `build/` folder ready for deployment.

---

## Deployment Options

### Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root and follow the prompts.

### Firebase Hosting
1. Install Firebase tools: `npm install -g firebase-tools`
2. Run `firebase login` and `firebase init` (select Hosting).
3. Run `firebase deploy`.

### Netlify
1. Run `npm run build`.
2. Drag and drop the build folder into Netlify's web interface.
