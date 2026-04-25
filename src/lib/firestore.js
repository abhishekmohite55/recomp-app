import { doc, getDoc, setDoc, updateDoc, collection, getDocs, query, orderBy, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";

// Diet Plans
export const saveDietPlan = async (type, data) => {
  try {
    await setDoc(doc(db, "diet_plans", type), data);
  } catch (e) {
    console.error("Error saving diet plan: ", e);
  }
};

export const getDietPlans = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "diet_plans"));
    const plans = {};
    querySnapshot.forEach((doc) => {
      plans[doc.id] = doc.data();
    });
    return plans;
  } catch (e) {
    console.error("Error getting diet plans: ", e);
    return null;
  }
};

// Workout Split
export const saveWorkoutDay = async (dayId, data) => {
  try {
    await setDoc(doc(db, "workout_split", dayId), data);
  } catch (e) {
    console.error("Error saving workout day: ", e);
  }
};

export const getWorkoutSplit = async () => {
  try {
    const q = query(collection(db, "workout_split"), orderBy("id"));
    const querySnapshot = await getDocs(q);
    const split = [];
    querySnapshot.forEach((doc) => {
      split.push({ id: doc.id, ...doc.data() });
    });
    return split.length > 0 ? split : null;
  } catch (e) {
    console.error("Error getting workout split: ", e);
    return null;
  }
};

// Progress Snapshots
export const addSnapshot = async (data) => {
  try {
    const id = `snap_${new Date(data.date).getTime()}`;
    await setDoc(doc(db, "progress_snapshots", id), data);
  } catch (e) {
    console.error("Error adding snapshot: ", e);
  }
};

export const getSnapshots = async () => {
  try {
    const q = query(collection(db, "progress_snapshots"), orderBy("date", "desc"));
    const querySnapshot = await getDocs(q);
    const snaps = [];
    querySnapshot.forEach((doc) => {
      snaps.push({ id: doc.id, ...doc.data() });
    });
    return snaps;
  } catch (e) {
    console.error("Error getting snapshots: ", e);
    return [];
  }
};

export const deleteSnapshot = async (id) => {
  try {
    await deleteDoc(doc(db, "progress_snapshots", id));
  } catch (e) {
    console.error("Error deleting snapshot: ", e);
  }
};
