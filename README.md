<div align="center">

# 🔴 RECOMP PROTOCOL

**A brutalist, data-driven body recomposition tracker**

*Built for people who take their physique seriously.*

[![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=white&style=flat-square)](https://reactjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore-FFCA28?logo=firebase&logoColor=white&style=flat-square)](https://firebase.google.com/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white&style=flat-square)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-Private-red?style=flat-square)]()

---

`GOOGLE SIGN-IN` · `PUBLIC DEMO` · `INBODY PARSER` · `FFMI TARGET: 23.5`

</div>

---

## What Is This?

Recomp Protocol is a **personal body recomposition command center** — not a generic fitness app. It ingests raw InBody scan data, calculates where you stand against an **elite natural physique** (Henry Cavill / FFMI 23.5), and gives you a brutally honest dashboard of what needs to change.

No motivational quotes. No stock photos. Just numbers, bars, and the gap between where you are and where you need to be.

---

## Features

### 📊 Body Snapshot Engine
- **InBody `.txt` parser** — Upload raw scan files and the app extracts 20+ parameters automatically
- **Segmental analysis** — Fat distribution and lean mass across trunk, arms, and legs with visual progress bars
- **FFMI-calibrated ideal ranges** — Bars are benchmarked against an elite natural physique (FFMI 23.5 at 10% BF), not a sedentary BMI 22 average
- **Dynamic height/gender** — Ideal targets scale automatically from your InBody data or manual settings
- **Snapshot history** — Dropdown selector with cloud-synced history, duplicate detection, and deletion
- **Error handling** — Validates file format, critical fields, and duplicates with a sliding error banner

### 📈 Progress Comparison
- **Side-by-side trends** — Compare any two snapshots across 8 key metrics
- **Delta indicators** — Color-coded arrows (▲▼) showing if each change is good or bad for your goals
- **Metrics tracked**: Weight, Muscle Mass, Fat Mass, Body Fat %, LBM (Lean Body Mass), InBody Score, Visceral Fat, BMR

### 🏋️ Workout Split Manager
- **6-day PPL split** with full exercise breakdowns
- **Inline editing** — Add, remove, and reorder exercises in Edit Mode
- **Per-exercise notes** — Sets, reps, tempo, and coaching cues
- **Cloud-synced** — Every change persists to Firestore automatically

### 🥩 Diet Planner
- **Dual meal plans** — Switch between Vegetarian and Non-Vegetarian with one click
- **Macro tracking** — Protein, carbs, fats, and calories calculated per meal and daily total
- **Expandable meal blocks** — Click to reveal individual food items with quantities
- **Fully editable** — Add/remove meals, edit food items, adjust portions in real-time

### 💊 Supplements & Rules
- **Supplement cards** — Dosage, timing, and notes for each supplement
- **Rules engine** — Do's and don'ts with visual icons for quick scanning

### 🔐 Sign-in, Private Data & Public Demo
- **Visitors see a demo** — An invented person's data from `src/data/demo.js`. No Firestore reads or writes. Edits and uploads stay in memory and reset on reload
- **Google sign-in** — Each user's data is stored privately under `users/{uid}/` in Firestore. New users start with the demo workout and diet plans as a template, and upload their own InBody scans
- **User limit** — At most `config/limits.maxUsers` people can join. The owner (`OWNER_UID` in `src/config.js` and `firestore.rules`) changes the limit in the app under **Users**, with no redeploy
- **Delete my data** — Users can delete all their data, which frees their seat
- **Enforced by Firestore rules** — `firestore.rules` checks ownership and the seat count on the server side, not just in the UI

### 🔧 Global Edit Mode
- **Single toggle** in the hero section enables editing across all tabs
- **Visual feedback** — Cards glow with a subtle red border when editing is active
- **Safety** — Delete actions require confirmation dialogs

---

## The Science: Why FFMI 23.5?

Most fitness apps use **BMI 22** as an "ideal" reference. That gives a 172cm male an ideal weight of ~65 kg — a skinny office worker, not an athlete. Your arms would show as "Normal" when they're actually undermuscled.

This app uses **Fat-Free Mass Index (FFMI)** instead:

```
idealLean = FFMI × height(m)²
idealFat  = idealLean × (targetBF% / (1 - targetBF%))
```

| Reference | Weight | Lean Mass | Fat Mass | Body Fat |
|-----------|--------|-----------|----------|----------|
| BMI 22 (average person) | 65.1 kg | 55.3 kg | 9.8 kg | 15% |
| **FFMI 23.5 (Cavill-level)** | **~77 kg** | **~69.5 kg** | **~7.7 kg** | **10%** |

At FFMI 23.5 (example: 172 cm), the segmental targets become genuinely challenging:

| Segment | Lean Target | Fat Target |
|---------|------------|------------|
| Trunk | 29.9 kg | 3.5 kg |
| Each Leg | 15.3 kg | 1.5 kg |
| Each Arm | 4.9 kg | 0.58 kg |

Now the bars tell the truth.

---

## Architecture

```
recomp-app/
├── index.html                 # Vite entry point
├── vite.config.js             # Build configuration
├── .env.example               # Firebase config template
│
├── src/
│   ├── index.jsx              # React DOM render
│   ├── App.jsx                # Root component, login, demo/owner mode, Firestore sync
│   ├── App.css                # Full design system (brutalist dark theme)
│   ├── firebase.js            # Firebase + Auth initialization
│   ├── config.js              # Owner UID (must match firestore.rules)
│   │
│   ├── components/
│   │   ├── Snapshot.jsx       # InBody parser, FFMI engine, comparison trends
│   │   ├── Workout.jsx        # PPL split manager with inline editing
│   │   ├── Diet.jsx           # Dual meal planner with macro calculations
│   │   ├── Supplements.jsx    # Supplement cards with dosage/timing
│   │   └── Rules.jsx          # Do's and don'ts display
│   │
│   ├── data/
│   │   └── demo.js            # Invented demo data for visitors
│   │
│   └── lib/
│       └── firestore.js       # Firestore CRUD per user + seat limit
│
├── firestore.rules             # Per-user data + user limit security rules
├── tests/demo.test.js          # Checks that the demo numbers add up (npm test)
├── Body_snapshot.txt           # Demo InBody scan for testing uploads
└── database_schema.json        # Firestore collection structure
```

---

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **UI** | React 18 | Component model, hooks, fast re-renders |
| **Build** | Vite 5 | Sub-second HMR, ES modules |
| **Backend** | Firebase Firestore | Serverless, real-time sync, free tier |
| **Styling** | Vanilla CSS | Full control, no framework bloat |
| **Fonts** | Bebas Neue + DM Sans + DM Mono | Brutalist typography stack |
| **Deploy** | Vercel | Zero-config, git-push deploys |

---

## Quick Start

```bash
# 1. Clone
git clone https://github.com/abhishekmohite55/recomp-app.git
cd recomp-app

# 2. Install
npm install

# 3. Configure Firebase
cp .env.example .env
# Edit .env with your Firebase project credentials

# 4. Run
npm start
# → http://localhost:5173

# 5. Test the demo data
npm test
```

---

## Environment Variables

Create a `.env` file from `.env.example`:

```env
VITE_FIREBASE_API_KEY="your-api-key"
VITE_FIREBASE_AUTH_DOMAIN="your-project.firebaseapp.com"
VITE_FIREBASE_PROJECT_ID="your-project-id"
VITE_FIREBASE_STORAGE_BUCKET="your-project.firebasestorage.app"
VITE_FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
VITE_FIREBASE_APP_ID="your-app-id"
```

> ⚠️ Never commit `.env` to version control. It is already in `.gitignore`.

---

## Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init   # Select Hosting, set dist/ as public
npm run build
firebase deploy
```

---

## Design Philosophy

This isn't a pretty wellness app. It's a **command terminal for your body**.

- **Brutalist dark theme** — `#0a0a0a` background, sharp borders, no rounded corners
- **Data-first layout** — Numbers are huge (Bebas Neue), labels are tiny (DM Mono)
- **No decoration** — Every pixel serves a purpose
- **Monospace for data** — All metrics use `DM Mono` for clinical precision
- **Red as the only accent** — `#e63022` for urgency, progress, and action

---

<div align="center">

*Built with discipline. No shortcuts.*

**RECOMP PROTOCOL** · 2026

</div>
