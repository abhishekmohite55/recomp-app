// Demo data for visitors who are not signed in.
// An invented person. Not based on any real measurements.
// Run `npm test` to check that the numbers add up.

export const demoSnapshots = [
  {
    "id": "demo_2026-11-23",
    "date": "2026-11-23T07:30:00.000Z",
    "weight": 78.1,
    "fatMass": 16.6,
    "fatFreeMass": 61.5,
    "muscleMass": 34.7,
    "bodyFatPct": 21.3,
    "visceralFat": 8,
    "bmr": 1698,
    "score": 78,
    "bmi": 26.4,
    "height": 172,
    "gender": "Male",
    "age": 34,
    "segmental": {
      "fat": {
        "trunk": 8.7,
        "leftArm": 1,
        "rightArm": 0.9,
        "leftLeg": 2.5,
        "rightLeg": 2.5
      },
      "lean": {
        "trunk": 27.7,
        "leftArm": 4.04,
        "rightArm": 4.26,
        "leftLeg": 9.63,
        "rightLeg": 9.74
      }
    }
  },
  {
    "id": "demo_2026-10-19",
    "date": "2026-10-19T07:30:00.000Z",
    "weight": 79,
    "fatMass": 17.9,
    "fatFreeMass": 61.1,
    "muscleMass": 34.5,
    "bodyFatPct": 22.7,
    "visceralFat": 9,
    "bmr": 1690,
    "score": 76,
    "bmi": 26.7,
    "height": 172,
    "gender": "Male",
    "age": 34,
    "segmental": {
      "fat": {
        "trunk": 9.4,
        "leftArm": 1,
        "rightArm": 1,
        "leftLeg": 2.7,
        "rightLeg": 2.7
      },
      "lean": {
        "trunk": 27.5,
        "leftArm": 4.01,
        "rightArm": 4.23,
        "leftLeg": 9.57,
        "rightLeg": 9.68
      }
    }
  },
  {
    "id": "demo_2026-09-07",
    "date": "2026-09-07T07:30:00.000Z",
    "weight": 80.2,
    "fatMass": 19.6,
    "fatFreeMass": 60.6,
    "muscleMass": 34.2,
    "bodyFatPct": 24.4,
    "visceralFat": 10,
    "bmr": 1679,
    "score": 73,
    "bmi": 27.1,
    "height": 172,
    "gender": "Male",
    "age": 34,
    "segmental": {
      "fat": {
        "trunk": 10.3,
        "leftArm": 1.1,
        "rightArm": 1.1,
        "leftLeg": 2.9,
        "rightLeg": 2.9
      },
      "lean": {
        "trunk": 27.3,
        "leftArm": 3.98,
        "rightArm": 4.2,
        "leftLeg": 9.49,
        "rightLeg": 9.6
      }
    }
  },
  {
    "id": "demo_2026-07-27",
    "date": "2026-07-27T07:30:00.000Z",
    "weight": 81.4,
    "fatMass": 21.4,
    "fatFreeMass": 60,
    "muscleMass": 33.9,
    "bodyFatPct": 26.3,
    "visceralFat": 11,
    "bmr": 1666,
    "score": 70,
    "bmi": 27.5,
    "height": 172,
    "gender": "Male",
    "age": 34,
    "segmental": {
      "fat": {
        "trunk": 11.3,
        "leftArm": 1.2,
        "rightArm": 1.2,
        "leftLeg": 3.2,
        "rightLeg": 3.2
      },
      "lean": {
        "trunk": 27,
        "leftArm": 3.94,
        "rightArm": 4.16,
        "leftLeg": 9.4,
        "rightLeg": 9.5
      }
    }
  }
];

export const demoWorkout = [
  {
    "id": "day1",
    "day": "MON",
    "label": "Upper",
    "sublabel": "Push focus",
    "color": "#1a4fd4",
    "groups": [
      {
        "id": "g1",
        "name": "Chest",
        "exercises": [
          {
            "id": "e1",
            "name": "Barbell bench press",
            "sets": 4,
            "reps": "6–8",
            "note": "Leave 1–2 reps in reserve"
          },
          {
            "id": "e2",
            "name": "Incline dumbbell press",
            "sets": 3,
            "reps": "8–10",
            "note": ""
          }
        ]
      },
      {
        "id": "g2",
        "name": "Shoulders",
        "exercises": [
          {
            "id": "e3",
            "name": "Seated dumbbell press",
            "sets": 3,
            "reps": "8–10",
            "note": ""
          },
          {
            "id": "e4",
            "name": "Lateral raise",
            "sets": 3,
            "reps": "12–15",
            "note": "Slow and controlled"
          }
        ]
      },
      {
        "id": "g3",
        "name": "Triceps",
        "exercises": [
          {
            "id": "e5",
            "name": "Rope pushdown",
            "sets": 3,
            "reps": "10–12",
            "note": ""
          }
        ]
      }
    ]
  },
  {
    "id": "day2",
    "day": "TUE",
    "label": "Lower",
    "sublabel": "Quad focus",
    "color": "#d4860a",
    "groups": [
      {
        "id": "g4",
        "name": "Legs",
        "exercises": [
          {
            "id": "e6",
            "name": "Back squat",
            "sets": 4,
            "reps": "6–8",
            "note": "Main lift"
          },
          {
            "id": "e7",
            "name": "Leg press",
            "sets": 3,
            "reps": "10–12",
            "note": ""
          },
          {
            "id": "e8",
            "name": "Walking lunge",
            "sets": 3,
            "reps": "10/side",
            "note": ""
          },
          {
            "id": "e9",
            "name": "Leg extension",
            "sets": 3,
            "reps": "12–15",
            "note": ""
          }
        ]
      },
      {
        "id": "g5",
        "name": "Calves",
        "exercises": [
          {
            "id": "e10",
            "name": "Standing calf raise",
            "sets": 4,
            "reps": "12–15",
            "note": "Pause at the bottom"
          }
        ]
      }
    ]
  },
  {
    "id": "day3",
    "day": "WED",
    "label": "Upper",
    "sublabel": "Pull focus",
    "color": "#1f7a45",
    "groups": [
      {
        "id": "g6",
        "name": "Back",
        "exercises": [
          {
            "id": "e11",
            "name": "Pull-up (or assisted)",
            "sets": 4,
            "reps": "6–10",
            "note": ""
          },
          {
            "id": "e12",
            "name": "Chest-supported row",
            "sets": 3,
            "reps": "8–10",
            "note": ""
          },
          {
            "id": "e13",
            "name": "Lat pulldown",
            "sets": 3,
            "reps": "10–12",
            "note": ""
          }
        ]
      },
      {
        "id": "g7",
        "name": "Rear delts",
        "exercises": [
          {
            "id": "e14",
            "name": "Face pull",
            "sets": 3,
            "reps": "15–20",
            "note": ""
          }
        ]
      },
      {
        "id": "g8",
        "name": "Biceps",
        "exercises": [
          {
            "id": "e15",
            "name": "Dumbbell curl",
            "sets": 3,
            "reps": "10–12",
            "note": ""
          }
        ]
      }
    ]
  },
  {
    "id": "day4",
    "day": "THU",
    "label": "Lower",
    "sublabel": "Hinge focus",
    "color": "#d4860a",
    "groups": [
      {
        "id": "g9",
        "name": "Legs",
        "exercises": [
          {
            "id": "e16",
            "name": "Romanian deadlift",
            "sets": 4,
            "reps": "6–8",
            "note": "Main lift"
          },
          {
            "id": "e17",
            "name": "Hip thrust",
            "sets": 3,
            "reps": "8–10",
            "note": ""
          },
          {
            "id": "e18",
            "name": "Lying leg curl",
            "sets": 3,
            "reps": "10–12",
            "note": ""
          }
        ]
      },
      {
        "id": "g10",
        "name": "Core",
        "exercises": [
          {
            "id": "e19",
            "name": "Hanging knee raise",
            "sets": 3,
            "reps": "10–15",
            "note": ""
          },
          {
            "id": "e20",
            "name": "Plank",
            "sets": 3,
            "reps": "45 sec",
            "note": ""
          }
        ]
      }
    ]
  },
  {
    "id": "day5",
    "day": "FRI",
    "label": "Full Body",
    "sublabel": "Strength",
    "color": "#7c3aed",
    "groups": [
      {
        "id": "g11",
        "name": "Compound",
        "exercises": [
          {
            "id": "e21",
            "name": "Trap bar deadlift",
            "sets": 3,
            "reps": "5",
            "note": ""
          },
          {
            "id": "e22",
            "name": "Overhead press",
            "sets": 3,
            "reps": "6–8",
            "note": ""
          },
          {
            "id": "e23",
            "name": "Weighted dip",
            "sets": 3,
            "reps": "8–10",
            "note": ""
          },
          {
            "id": "e24",
            "name": "Barbell row",
            "sets": 3,
            "reps": "8–10",
            "note": ""
          }
        ]
      }
    ]
  },
  {
    "id": "day6",
    "day": "SAT",
    "label": "Conditioning",
    "sublabel": "Cardio + Core",
    "color": "#1f7a45",
    "groups": [
      {
        "id": "g12",
        "name": "Cardio",
        "exercises": [
          {
            "id": "e25",
            "name": "Incline treadmill walk",
            "sets": 1,
            "reps": "30 min",
            "note": "Zone 2"
          },
          {
            "id": "e26",
            "name": "Rowing intervals",
            "sets": 6,
            "reps": "1 min on / 1 min off",
            "note": ""
          }
        ]
      },
      {
        "id": "g13",
        "name": "Core",
        "exercises": [
          {
            "id": "e27",
            "name": "Cable crunch",
            "sets": 3,
            "reps": "12–15",
            "note": ""
          },
          {
            "id": "e28",
            "name": "Side plank",
            "sets": 3,
            "reps": "30 sec/side",
            "note": ""
          }
        ]
      }
    ]
  }
];

export const demoDiet = {
  "veg": {
    "totalCalories": 1974,
    "totalProtein": 133,
    "totalCarbs": 248,
    "totalFats": 50,
    "meals": [
      {
        "id": "vm1",
        "timing": "Breakfast",
        "protein": 40,
        "carbs": 55,
        "fats": 13,
        "foods": [
          {
            "id": "vf1",
            "name": "Oats",
            "quantity": "60g",
            "protein": 8,
            "carbs": 40,
            "fats": 4,
            "calories": 228
          },
          {
            "id": "vf2",
            "name": "Milk (toned)",
            "quantity": "250ml",
            "protein": 8,
            "carbs": 12,
            "fats": 8,
            "calories": 152
          },
          {
            "id": "vf3",
            "name": "Whey protein",
            "quantity": "1 scoop",
            "protein": 24,
            "carbs": 3,
            "fats": 1,
            "calories": 117
          }
        ]
      },
      {
        "id": "vm2",
        "timing": "Lunch",
        "protein": 40,
        "carbs": 80,
        "fats": 14,
        "foods": [
          {
            "id": "vf4",
            "name": "Wheat rotis",
            "quantity": "2 medium",
            "protein": 6,
            "carbs": 36,
            "fats": 2,
            "calories": 186
          },
          {
            "id": "vf5",
            "name": "Dal (cooked)",
            "quantity": "200g",
            "protein": 14,
            "carbs": 32,
            "fats": 2,
            "calories": 202
          },
          {
            "id": "vf6",
            "name": "Tofu stir-fry",
            "quantity": "150g",
            "protein": 18,
            "carbs": 4,
            "fats": 10,
            "calories": 178
          },
          {
            "id": "vf7",
            "name": "Mixed salad",
            "quantity": "1 bowl",
            "protein": 2,
            "carbs": 8,
            "fats": 0,
            "calories": 40
          }
        ]
      },
      {
        "id": "vm3",
        "timing": "Snack",
        "protein": 20,
        "carbs": 33,
        "fats": 4,
        "foods": [
          {
            "id": "vf8",
            "name": "Greek yogurt",
            "quantity": "200g",
            "protein": 20,
            "carbs": 8,
            "fats": 4,
            "calories": 148
          },
          {
            "id": "vf9",
            "name": "Apple",
            "quantity": "1 medium",
            "protein": 0,
            "carbs": 25,
            "fats": 0,
            "calories": 100
          }
        ]
      },
      {
        "id": "vm4",
        "timing": "Dinner",
        "protein": 25,
        "carbs": 58,
        "fats": 17,
        "foods": [
          {
            "id": "vf10",
            "name": "Basmati rice (cooked)",
            "quantity": "150g",
            "protein": 4,
            "carbs": 42,
            "fats": 0,
            "calories": 184
          },
          {
            "id": "vf11",
            "name": "Paneer bhurji",
            "quantity": "100g",
            "protein": 18,
            "carbs": 4,
            "fats": 14,
            "calories": 214
          },
          {
            "id": "vf12",
            "name": "Mixed vegetables",
            "quantity": "150g",
            "protein": 3,
            "carbs": 12,
            "fats": 3,
            "calories": 87
          }
        ]
      },
      {
        "id": "vm5",
        "timing": "Before bed",
        "protein": 8,
        "carbs": 22,
        "fats": 2,
        "foods": [
          {
            "id": "vf13",
            "name": "Roasted chana",
            "quantity": "40g",
            "protein": 8,
            "carbs": 22,
            "fats": 2,
            "calories": 138
          }
        ]
      }
    ]
  },
  "nv": {
    "totalCalories": 1970,
    "totalProtein": 150,
    "totalCarbs": 194,
    "totalFats": 66,
    "meals": [
      {
        "id": "nm1",
        "timing": "Breakfast",
        "protein": 27,
        "carbs": 57,
        "fats": 17,
        "foods": [
          {
            "id": "nf1",
            "name": "Whole eggs",
            "quantity": "3 large",
            "protein": 18,
            "carbs": 2,
            "fats": 15,
            "calories": 215
          },
          {
            "id": "nf2",
            "name": "Whole grain toast",
            "quantity": "2 slices",
            "protein": 8,
            "carbs": 28,
            "fats": 2,
            "calories": 162
          },
          {
            "id": "nf3",
            "name": "Banana",
            "quantity": "1 medium",
            "protein": 1,
            "carbs": 27,
            "fats": 0,
            "calories": 112
          }
        ]
      },
      {
        "id": "nm2",
        "timing": "Lunch",
        "protein": 53,
        "carbs": 58,
        "fats": 6,
        "foods": [
          {
            "id": "nf4",
            "name": "Basmati rice (cooked)",
            "quantity": "180g",
            "protein": 5,
            "carbs": 50,
            "fats": 1,
            "calories": 229
          },
          {
            "id": "nf5",
            "name": "Chicken breast (grilled)",
            "quantity": "150g",
            "protein": 46,
            "carbs": 0,
            "fats": 5,
            "calories": 229
          },
          {
            "id": "nf6",
            "name": "Mixed salad",
            "quantity": "1 bowl",
            "protein": 2,
            "carbs": 8,
            "fats": 0,
            "calories": 40
          }
        ]
      },
      {
        "id": "nm3",
        "timing": "Snack",
        "protein": 19,
        "carbs": 10,
        "fats": 13,
        "foods": [
          {
            "id": "nf7",
            "name": "Greek yogurt",
            "quantity": "150g",
            "protein": 15,
            "carbs": 6,
            "fats": 3,
            "calories": 111
          },
          {
            "id": "nf8",
            "name": "Almonds",
            "quantity": "20g",
            "protein": 4,
            "carbs": 4,
            "fats": 10,
            "calories": 122
          }
        ]
      },
      {
        "id": "nm4",
        "timing": "Dinner",
        "protein": 39,
        "carbs": 54,
        "fats": 14,
        "foods": [
          {
            "id": "nf9",
            "name": "Fish curry (rohu)",
            "quantity": "150g",
            "protein": 30,
            "carbs": 6,
            "fats": 8,
            "calories": 216
          },
          {
            "id": "nf10",
            "name": "Wheat rotis",
            "quantity": "2 medium",
            "protein": 6,
            "carbs": 36,
            "fats": 2,
            "calories": 186
          },
          {
            "id": "nf11",
            "name": "Sauteed vegetables",
            "quantity": "150g",
            "protein": 3,
            "carbs": 12,
            "fats": 4,
            "calories": 96
          }
        ]
      },
      {
        "id": "nm5",
        "timing": "Before bed",
        "protein": 12,
        "carbs": 15,
        "fats": 16,
        "foods": [
          {
            "id": "nf12",
            "name": "Milk (toned)",
            "quantity": "250ml",
            "protein": 8,
            "carbs": 12,
            "fats": 8,
            "calories": 152
          },
          {
            "id": "nf13",
            "name": "Peanut butter",
            "quantity": "1 tbsp",
            "protein": 4,
            "carbs": 3,
            "fats": 8,
            "calories": 100
          }
        ]
      }
    ]
  }
};
