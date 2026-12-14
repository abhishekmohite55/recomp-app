import { doc, getDoc, setDoc, collection, getDocs, query, orderBy, deleteDoc, runTransaction, writeBatch } from "firebase/firestore";
import { db } from "../firebase";

// All functions throw on failure. The caller decides what to show.
// Each signed-in user's data lives under users/{uid}/... (see firestore.rules).

const userCol = (uid, name) => collection(db, "users", uid, name);
const userDoc = (uid, name, id) => doc(db, "users", uid, name, id);
const limitsRef = doc(db, "config", "limits");
const memberRef = (uid) => doc(db, "members", uid);

// Diet Plans
export const saveDietPlan = (uid, type, data) => setDoc(userDoc(uid, "diet_plans", type), data);

export const getDietPlans = async (uid) => {
  const querySnapshot = await getDocs(userCol(uid, "diet_plans"));
  const plans = {};
  querySnapshot.forEach((doc) => {
    plans[doc.id] = doc.data();
  });
  return plans;
};

// Workout Split
export const saveWorkoutDay = (uid, dayId, data) => setDoc(userDoc(uid, "workout_split", dayId), data);

export const getWorkoutSplit = async (uid) => {
  const q = query(userCol(uid, "workout_split"), orderBy("id"));
  const querySnapshot = await getDocs(q);
  const split = [];
  querySnapshot.forEach((doc) => {
    split.push({ id: doc.id, ...doc.data() });
  });
  return split;
};

// Progress Snapshots
export const addSnapshot = (uid, data) => {
  const id = `snap_${new Date(data.date).getTime()}`;
  return setDoc(userDoc(uid, "progress_snapshots", id), data);
};

export const getSnapshots = async (uid) => {
  const q = query(userCol(uid, "progress_snapshots"), orderBy("date", "desc"));
  const querySnapshot = await getDocs(q);
  const snaps = [];
  querySnapshot.forEach((doc) => {
    snaps.push({ id: doc.id, ...doc.data() });
  });
  return snaps;
};

export const deleteSnapshot = (uid, id) => deleteDoc(userDoc(uid, "progress_snapshots", id));

// ── Seats: at most config/limits.maxUsers members (the owner doesn't take a seat) ──

export const getLimits = async () => {
  const snap = await getDoc(limitsRef);
  return snap.exists() ? snap.data() : null;
};

// Owner only (enforced by firestore.rules). Creates the doc the first time.
export const setMaxUsers = async (maxUsers) => {
  const current = await getLimits();
  return setDoc(limitsRef, current ? { ...current, maxUsers } : { maxUsers, userCount: 0 });
};

export const isMember = async (uid) => (await getDoc(memberRef(uid))).exists();

// Claim a seat. Throws { code: 'not-open' } before the owner sets a limit,
// { code: 'app-full' } when no seat is free.
export const joinApp = (uid) => runTransaction(db, async (tx) => {
  const limits = await tx.get(limitsRef);
  if (!limits.exists()) throw Object.assign(new Error('No limit set'), { code: 'not-open' });
  if (limits.data().userCount >= limits.data().maxUsers) {
    throw Object.assign(new Error('No free seats'), { code: 'app-full' });
  }
  tx.update(limitsRef, { userCount: limits.data().userCount + 1 });
  tx.set(memberRef(uid), { joinedAt: new Date().toISOString() });
});

// Delete all of a user's data. If they hold a seat, give it back.
export const deleteAllUserData = async (uid) => {
  const batch = writeBatch(db);
  for (const name of ["progress_snapshots", "workout_split", "diet_plans"]) {
    (await getDocs(userCol(uid, name))).forEach((d) => batch.delete(d.ref));
  }
  await batch.commit();
  if (await isMember(uid)) {
    await runTransaction(db, async (tx) => {
      const limits = await tx.get(limitsRef);
      tx.update(limitsRef, { userCount: limits.data().userCount - 1 });
      tx.delete(memberRef(uid));
    });
  }
};
