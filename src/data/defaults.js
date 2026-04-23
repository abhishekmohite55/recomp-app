export const defaultWorkout = [
  {
    id: 'day1',
    day: 'MON',
    label: 'Push',
    sublabel: 'Chest + Triceps',
    color: '#1a4fd4',
    groups: [
      {
        id: 'g1', name: 'Chest',
        exercises: [
          { id: 'e1', name: 'Dumbbell flat bench press', sets: 4, reps: '8–10', note: 'Control descent' },
          { id: 'e2', name: 'Dumbbell incline bench press', sets: 4, reps: '8–10', note: '30–45° only' },
          { id: 'e3', name: 'Cable fly low-to-high', sets: 3, reps: '12–15', note: 'Replaces Pec Dec ⚠' },
          { id: 'e4', name: 'Cable fly high-to-low', sets: 3, reps: '12–15', note: 'Lower chest' },
        ]
      },
      {
        id: 'g2', name: 'Triceps',
        exercises: [
          { id: 'e5', name: 'Tricep cable pushdown (rope)', sets: 4, reps: '10–12', note: '' },
          { id: 'e6', name: 'Overhead tricep extension (cable)', sets: 3, reps: '10–12', note: 'Long head' },
          { id: 'e7', name: 'Tricep dips', sets: 3, reps: '8–10', note: 'Stop if shoulder pain' },
        ]
      }
    ]
  },
  {
    id: 'day2',
    day: 'TUE',
    label: 'Pull',
    sublabel: 'Back + Biceps',
    color: '#1f7a45',
    groups: [
      {
        id: 'g3', name: 'Back',
        exercises: [
          { id: 'e8', name: 'Deadlift', sets: 4, reps: '6–8', note: 'Primary mass — go heavy' },
          { id: 'e9', name: 'Lat pulldown wide grip', sets: 4, reps: '8–10', note: 'Kept per request' },
          { id: 'e10', name: 'Lat pulldown close grip', sets: 3, reps: '10–12', note: '' },
          { id: 'e11', name: 'Seated cable row (wide grip)', sets: 3, reps: '10–12', note: 'Added for thickness' },
          { id: 'e12', name: 'Single arm dumbbell row', sets: 3, reps: '10–12/side', note: 'Full stretch at bottom' },
        ]
      },
      {
        id: 'g4', name: 'Biceps',
        exercises: [
          { id: 'e13', name: 'EZ bar / barbell curl', sets: 4, reps: '8–10', note: '' },
          { id: 'e14', name: 'Hammer curl', sets: 3, reps: '10–12', note: 'Forearm thickness' },
          { id: 'e15', name: 'Incline dumbbell curl', sets: 3, reps: '10–12', note: 'Full bicep stretch' },
        ]
      }
    ]
  },
  {
    id: 'day3',
    day: 'WED',
    label: 'Legs',
    sublabel: 'Quad Dominant',
    color: '#d4860a',
    groups: [
      {
        id: 'g5', name: 'Quads + Glutes',
        exercises: [
          { id: 'e16', name: 'Barbell back squat', sets: 4, reps: '6–10', note: 'Primary mass builder' },
          { id: 'e17', name: 'Leg press', sets: 4, reps: '10–12', note: 'High foot for glutes' },
          { id: 'e18', name: 'Hack squat machine', sets: 3, reps: '10–12', note: 'Replaces walking lunges' },
          { id: 'e19', name: 'Leg extension (machine)', sets: 4, reps: '12–15', note: 'Quad isolation' },
        ]
      },
      {
        id: 'g6', name: 'Calves',
        exercises: [
          { id: 'e20', name: 'Standing calf raise', sets: 4, reps: '12–15', note: 'Slow negative' },
          { id: 'e21', name: 'Seated calf raise', sets: 3, reps: '15–20', note: 'Soleus focus' },
        ]
      }
    ]
  },
  {
    id: 'day4',
    day: 'THU',
    label: 'Arms',
    sublabel: 'Shoulders + Biceps + Triceps',
    color: '#7c3aed',
    groups: [
      {
        id: 'g7', name: 'Shoulders',
        exercises: [
          { id: 'e22', name: 'Dumbbell overhead press (seated)', sets: 4, reps: '8–10', note: 'No pain confirmed' },
          { id: 'e23', name: 'Dumbbell lateral raise', sets: 4, reps: '12–15', note: 'Controlled — no swing' },
          { id: 'e24', name: 'Cable lateral raise', sets: 3, reps: '12–15', note: 'Constant tension' },
          { id: 'e25', name: 'Rear delt cable fly', sets: 3, reps: '12–15', note: 'Posture + shoulder health' },
          { id: 'e26', name: 'Face pulls (cable)', sets: 3, reps: '15–20', note: 'Rotator cuff — do not skip' },
        ]
      },
      {
        id: 'g8', name: 'Biceps',
        exercises: [
          { id: 'e27', name: 'EZ bar preacher curl', sets: 4, reps: '8–10', note: '' },
          { id: 'e28', name: 'Cable curl', sets: 3, reps: '12–15', note: '' },
        ]
      },
      {
        id: 'g9', name: 'Triceps',
        exercises: [
          { id: 'e29', name: 'Skull crushers (EZ bar)', sets: 4, reps: '8–10', note: '' },
          { id: 'e30', name: 'Cable pushdown (bar)', sets: 3, reps: '12–15', note: '' },
        ]
      }
    ]
  },
  {
    id: 'day5',
    day: 'FRI',
    label: 'Legs',
    sublabel: 'Posterior Chain',
    color: '#d4860a',
    groups: [
      {
        id: 'g10', name: 'Hamstrings + Glutes',
        exercises: [
          { id: 'e31', name: 'Romanian deadlift', sets: 4, reps: '8–10', note: 'Deep stretch, controlled' },
          { id: 'e32', name: 'Sumo squat', sets: 3, reps: '8–10', note: 'Inner quad + glute' },
          { id: 'e33', name: 'Leg curl (lying machine)', sets: 4, reps: '10–12', note: 'Hamstring isolation' },
          { id: 'e34', name: 'Leg curl (seated machine)', sets: 3, reps: '12–15', note: 'Different angle' },
          { id: 'e35', name: 'Bulgarian split squat', sets: 3, reps: '10/leg', note: 'Brutal — essential' },
        ]
      },
      {
        id: 'g11', name: 'Calves',
        exercises: [
          { id: 'e36', name: 'Seated calf raise', sets: 4, reps: '15–20', note: '' },
        ]
      }
    ]
  },
  {
    id: 'day6',
    day: 'SAT',
    label: 'Core',
    sublabel: 'Core + Cardio',
    color: '#1f7a45',
    groups: [
      {
        id: 'g12', name: 'Cardio (pick one or combine)',
        exercises: [
          { id: 'e37', name: 'Treadmill incline walk', sets: 1, reps: '20–30 min', note: 'Speed 5–6, incline 8–12' },
          { id: 'e38', name: 'Cycling (moderate)', sets: 1, reps: '20 min', note: 'Steady pace' },
          { id: 'e39', name: 'HIIT rounds', sets: 8, reps: '30s on/30s off', note: 'Max 2x per week' },
        ]
      },
      {
        id: 'g13', name: 'Core',
        exercises: [
          { id: 'e40', name: 'Plank', sets: 3, reps: '45–60 sec', note: '' },
          { id: 'e41', name: 'Cable crunch', sets: 3, reps: '15–20', note: 'Weighted' },
          { id: 'e42', name: 'Hanging leg raise', sets: 3, reps: '12–15', note: 'Lower abs' },
          { id: 'e43', name: 'Russian twist', sets: 3, reps: '20/side', note: 'Obliques' },
          { id: 'e44', name: 'Ab wheel rollout', sets: 3, reps: '10–12', note: '' },
        ]
      }
    ]
  }
];

export const defaultDiet = {
  veg: {
    totalCalories: 2380,
    totalProtein: 185,
    totalCarbs: 255,
    totalFats: 65,
    meals: [
      {
        id: 'vm1', timing: 'After Waking', protein: 38, carbs: 50, fats: 18,
        foods: [
          { id: 'vf1', name: 'Boiled chickpeas', quantity: '150g', protein: 12, carbs: 30, fats: 3, calories: 195 },
          { id: 'vf2', name: 'Paneer (no oil)', quantity: '100g', protein: 18, carbs: 2, fats: 14, calories: 206 },
          { id: 'vf3', name: 'Whole wheat bread', quantity: '2 slices', protein: 8, carbs: 28, fats: 2, calories: 162 },
        ]
      },
      {
        id: 'vm2', timing: 'Mid Morning', protein: 22, carbs: 30, fats: 14,
        foods: [
          { id: 'vf4', name: 'Greek yogurt / hung curd', quantity: '150g', protein: 15, carbs: 6, fats: 4, calories: 120 },
          { id: 'vf5', name: 'Mixed nuts (almonds + walnuts)', quantity: '25g', protein: 5, carbs: 5, fats: 13, calories: 153 },
          { id: 'vf6', name: 'Banana', quantity: '1 medium', protein: 1, carbs: 27, fats: 0, calories: 112 },
        ]
      },
      {
        id: 'vm3', timing: 'Lunch', protein: 42, carbs: 85, fats: 12,
        foods: [
          { id: 'vf7', name: 'Brown rice / 2 wheat rotis', quantity: '120g cooked', protein: 4, carbs: 44, fats: 1, calories: 200 },
          { id: 'vf8', name: 'Rajma / chole / dal', quantity: '200g cooked', protein: 15, carbs: 30, fats: 2, calories: 198 },
          { id: 'vf9', name: 'Paneer sabzi', quantity: '80g', protein: 14, carbs: 3, fats: 10, calories: 158 },
          { id: 'vf10', name: 'Salad (cucumber, tomato, onion)', quantity: 'Full plate', protein: 2, carbs: 10, fats: 0, calories: 48 },
        ]
      },
      {
        id: 'vm4', timing: 'Pre-Workout', protein: 27, carbs: 30, fats: 2,
        foods: [
          { id: 'vf11', name: 'Protein shake (1 scoop)', quantity: '1 scoop', protein: 25, carbs: 5, fats: 2, calories: 138 },
          { id: 'vf12', name: 'White rice / banana', quantity: '80g or 1 banana', protein: 2, carbs: 27, fats: 0, calories: 116 },
        ]
      },
      {
        id: 'vm5', timing: 'Post-Workout', protein: 38, carbs: 38, fats: 10,
        foods: [
          { id: 'vf13', name: 'Protein shake (1 scoop)', quantity: '1 scoop', protein: 25, carbs: 5, fats: 2, calories: 138 },
          { id: 'vf14', name: 'Sweet potato (boiled)', quantity: '120g', protein: 2, carbs: 28, fats: 0, calories: 120 },
          { id: 'vf15', name: 'Paneer', quantity: '60g', protein: 11, carbs: 1, fats: 9, calories: 129 },
        ]
      },
      {
        id: 'vm6', timing: 'Before Sleep', protein: 18, carbs: 22, fats: 9,
        foods: [
          { id: 'vf16', name: 'Sprouted moong / chana', quantity: '100g', protein: 8, carbs: 14, fats: 1, calories: 97 },
          { id: 'vf17', name: 'Greek yogurt', quantity: '100g', protein: 10, carbs: 4, fats: 5, calories: 105 },
        ]
      },
    ]
  },
  nv: {
    totalCalories: 2370,
    totalProtein: 197,
    totalCarbs: 211,
    totalFats: 52,
    meals: [
      {
        id: 'nm1', timing: 'After Waking', protein: 37, carbs: 28, fats: 15,
        foods: [
          { id: 'nf1', name: 'Whole eggs', quantity: '3 eggs', protein: 18, carbs: 2, fats: 15, calories: 211 },
          { id: 'nf2', name: 'Egg whites', quantity: '3 whites', protein: 11, carbs: 0, fats: 0, calories: 51 },
          { id: 'nf3', name: 'Whole wheat bread', quantity: '2 slices', protein: 8, carbs: 28, fats: 2, calories: 162 },
        ]
      },
      {
        id: 'nm2', timing: 'Mid Morning', protein: 20, carbs: 28, fats: 10,
        foods: [
          { id: 'nf4', name: 'Boiled chana / sprouted moong', quantity: '150g', protein: 12, carbs: 22, fats: 2, calories: 154 },
          { id: 'nf5', name: 'Mixed nuts', quantity: '20g', protein: 4, carbs: 4, fats: 11, calories: 131 },
          { id: 'nf6', name: 'Banana', quantity: '1 medium', protein: 1, carbs: 27, fats: 0, calories: 112 },
        ]
      },
      {
        id: 'nm3', timing: 'Lunch', protein: 52, carbs: 80, fats: 8,
        foods: [
          { id: 'nf7', name: 'Brown rice / 2 wheat rotis', quantity: '120g cooked', protein: 4, carbs: 44, fats: 1, calories: 200 },
          { id: 'nf8', name: 'Chicken breast (grilled/boiled)', quantity: '180g', protein: 42, carbs: 0, fats: 4, calories: 204 },
          { id: 'nf9', name: 'Dal or sabzi', quantity: '150g', protein: 6, carbs: 20, fats: 2, calories: 122 },
          { id: 'nf10', name: 'Salad', quantity: 'Full plate', protein: 2, carbs: 8, fats: 0, calories: 40 },
        ]
      },
      {
        id: 'nm4', timing: 'Pre-Workout', protein: 27, carbs: 30, fats: 2,
        foods: [
          { id: 'nf11', name: 'Protein shake (1 scoop)', quantity: '1 scoop', protein: 25, carbs: 5, fats: 2, calories: 138 },
          { id: 'nf12', name: 'White rice / banana', quantity: '80g or 1 banana', protein: 2, carbs: 27, fats: 0, calories: 116 },
        ]
      },
      {
        id: 'nm5', timing: 'Post-Workout', protein: 39, carbs: 35, fats: 12,
        foods: [
          { id: 'nf13', name: 'Protein shake (1 scoop)', quantity: '1 scoop', protein: 25, carbs: 5, fats: 2, calories: 138 },
          { id: 'nf14', name: 'Sweet potato (boiled)', quantity: '120g', protein: 2, carbs: 28, fats: 0, calories: 120 },
          { id: 'nf15', name: 'Boiled eggs', quantity: '2 whole', protein: 12, carbs: 1, fats: 10, calories: 142 },
        ]
      },
      {
        id: 'nm6', timing: 'Before Sleep', protein: 22, carbs: 10, fats: 5,
        foods: [
          { id: 'nf16', name: 'Canned tuna / boiled chicken', quantity: '100g', protein: 20, carbs: 0, fats: 3, calories: 107 },
          { id: 'nf17', name: 'Sprouted chana', quantity: '80g', protein: 6, carbs: 12, fats: 1, calories: 81 },
        ]
      },
    ]
  }
};
