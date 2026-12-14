import { useState, useEffect, useRef } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from './firebase';
import { OWNER_UID } from './config';
import { demoWorkout, demoDiet, demoSnapshots } from './data/demo';
import { getDietPlans, getWorkoutSplit, saveDietPlan, saveWorkoutDay, getSnapshots, isMember, joinApp, deleteAllUserData, getLimits, setMaxUsers } from './lib/firestore';
import Snapshot from './components/Snapshot';
import Workout from './components/Workout';
import Diet from './components/Diet';
import Supplements from './components/Supplements';
import Rules from './components/Rules';
import './App.css';

const TABS = [
  { id: 'snapshot', label: 'Snapshot' },
  { id: 'workout', label: 'Workout' },
  { id: 'diet', label: 'Diet' },
  { id: 'supplements', label: 'Supplements' },
  { id: 'rules', label: 'Rules' },
];

const EMPTY_PLAN = { meals: [] };
const DEMO_TIP = 'Demo data: an invented person, not real measurements. Edits and uploads stay in this tab and reset when you reload. Sign in with Google to save your own.';

// Owner-only: see and change how many people may join.
function UserLimit() {
  const [limits, setLimits] = useState(null);
  const [max, setMax] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    getLimits()
      .then(l => { setLimits(l); setMax(l ? String(l.maxUsers) : '20'); })
      .catch(e => setMsg(`Could not load (${e.code || e.message}).`));
  }, []);

  const save = async () => {
    const n = Number(max);
    if (!Number.isInteger(n) || n < 0) { setMsg('Enter a whole number, 0 or more.'); return; }
    try {
      await setMaxUsers(n);
      setLimits(await getLimits());
      setMsg('Saved.');
    } catch (e) {
      setMsg(`Not saved (${e.code || e.message}).`);
    }
  };

  return (
    <div className="card no-print" style={{ marginBottom: 16 }}>
      <div className="card-label">User limit (only you see this)</div>
      <div className="sec-sub" style={{ marginBottom: 12 }}>
        {limits ? `${limits.userCount} of ${limits.maxUsers} seats taken. You don't take a seat.` : 'Not set yet: nobody else can join until you save a limit.'}
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <input className="form-input" type="number" min={0} style={{ width: 100 }} value={max} onChange={e => setMax(e.target.value)} />
        <button className="btn btn-red" onClick={save}>Save limit</button>
        {msg && <span className="sec-sub" style={{ margin: 0 }}>{msg}</span>}
      </div>
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState('snapshot');
  const [isEditing, setIsEditing] = useState(false);
  // checking → (demo | loading → user | error)
  const [status, setStatus] = useState('checking');
  const [uid, setUid] = useState(null);
  const [notice, setNotice] = useState(null);
  const [error, setError] = useState(null);
  const [showLimit, setShowLimit] = useState(false);
  const [snapshots, setSnapshots] = useState([]);
  const [workout, setWorkout] = useState([]);
  const [diet, setDiet] = useState({ veg: EMPTY_PLAN, nv: EMPTY_PLAN });
  // Data exactly as loaded from Firestore; used to skip saving it straight back.
  const loaded = useRef({});
  const signedIn = status === 'user';
  const isOwner = signedIn && uid === OWNER_UID;

  useEffect(() => onAuthStateChanged(auth, async (user) => {
    setError(null);
    setShowLimit(false);
    if (!user) {
      // Demo mode: local data only, no Firestore calls at all.
      setUid(null);
      setSnapshots(demoSnapshots);
      setWorkout(demoWorkout);
      setDiet(demoDiet);
      setStatus('demo');
      return;
    }
    setStatus('loading');
    try {
      if (user.uid !== OWNER_UID && !(await isMember(user.uid))) await joinApp(user.uid);
      let [fsDiet, fsWorkout, fsSnaps] = await Promise.all([getDietPlans(user.uid), getWorkoutSplit(user.uid), getSnapshots(user.uid)]);
      if (fsWorkout.length === 0 && !fsDiet.veg && !fsDiet.nv) {
        // New user: start from the demo plans as a template. Body scans stay empty.
        await Promise.all([
          ...demoWorkout.map(day => saveWorkoutDay(user.uid, day.id, day)),
          saveDietPlan(user.uid, 'veg', demoDiet.veg),
          saveDietPlan(user.uid, 'nv', demoDiet.nv),
        ]);
        fsWorkout = demoWorkout;
        fsDiet = demoDiet;
      }
      if (auth.currentUser?.uid !== user.uid) return; // signed out while loading
      const nextDiet = { veg: fsDiet.veg || EMPTY_PLAN, nv: fsDiet.nv || EMPTY_PLAN };
      loaded.current = { workout: fsWorkout, diet: nextDiet };
      setUid(user.uid);
      setSnapshots(fsSnaps);
      setWorkout(fsWorkout);
      setDiet(nextDiet);
      setStatus('user');
    } catch (e) {
      if (e.code === 'app-full' || e.code === 'not-open' || e.code === 'permission-denied') {
        setNotice({
          'app-full': 'Sorry, the app is full right now. Showing the demo instead.',
          'not-open': "Sign-ups aren't open yet. Showing the demo instead.",
        }[e.code] || `${user.email || 'That account'} could not be signed in. Showing the demo instead.`);
        await signOut(auth); // fires this listener again with no user → demo
      } else {
        setError(`Could not load your data (${e.code || e.message}). Reload to try again.`);
        setStatus('error');
      }
    }
  }), []);

  // Save changes to Firestore. Signed-in users only, and never the data we just loaded.
  useEffect(() => {
    if (!signedIn || workout === loaded.current.workout) return;
    Promise.all(workout.map(day => saveWorkoutDay(uid, day.id, day)))
      .catch(e => setError(`Workout not saved (${e.code || e.message}).`));
  }, [workout, signedIn, uid]);

  useEffect(() => {
    if (!signedIn || diet === loaded.current.diet) return;
    Promise.all([saveDietPlan(uid, 'veg', diet.veg), saveDietPlan(uid, 'nv', diet.nv)])
      .catch(e => setError(`Diet not saved (${e.code || e.message}).`));
  }, [diet, signedIn, uid]);

  const login = async () => {
    setNotice(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') {
        setNotice(`Sign-in failed (${e.code || e.message}).`);
      }
    }
  };
  const logout = () => { setIsEditing(false); signOut(auth); };

  const deleteMyData = async () => {
    if (!window.confirm('Delete all your snapshots, workout and diet data? This cannot be undone. You will be signed out and your seat freed.')) return;
    try {
      await deleteAllUserData(uid);
      setNotice('Your data was deleted.');
      logout();
    } catch (e) {
      setError(`Could not delete your data (${e.code || e.message}).`);
    }
  };

  if (status === 'checking' || status === 'loading') {
    return <div className="loading-screen">Loading...</div>;
  }

  if (status === 'error') {
    return (
      <div className="loading-screen" style={{ flexDirection: 'column', gap: 16, padding: 20, textAlign: 'center' }}>
        <div>{error}</div>
        <button className="btn btn-ghost" onClick={logout}>Sign out</button>
      </div>
    );
  }

  const latest = snapshots[0];
  const heroStats = [
    [latest ? `${latest.weight} kg` : '—', 'Current weight'],
    [latest ? `${latest.bodyFatPct}%` : '—', 'Body fat'],
    [latest ? `${latest.muscleMass} kg` : '—', 'Muscle mass'],
    [latest?.height ? `${latest.height} cm` : '—', 'Height'],
    ...(latest?.age ? [[`${latest.age} yr`, 'Age']] : []),
  ];

  return (
    <div className={`app ${isEditing ? 'mode-editing' : ''}`}>
      <div className="noise" />
      <header className="hero">
        <div className="hero-bg-text">RECOMP</div>
        <div className="hero-tag">
          <span className="hero-tag-line" />
          Body Recomposition
        </div>

        {/* GLOBAL EDIT TOGGLE + LOGIN */}
        <div className="global-edit-toggle no-print">
          {!signedIn && <span className="badge badge-amber" title={DEMO_TIP} style={{ cursor: 'help' }}>Demo data</span>}
          <span>Edit Mode</span>
          <label className="toggle-switch">
            <input type="checkbox" checked={isEditing} onChange={e => setIsEditing(e.target.checked)} />
            <span className="slider round"></span>
          </label>
          {isOwner && <button className="btn btn-ghost btn-sm" onClick={() => setShowLimit(s => !s)}>Users</button>}
          {signedIn
            ? <button className="btn btn-ghost btn-sm" onClick={logout}>Sign out</button>
            : <button className="btn btn-ghost btn-sm" onClick={login}>Sign in with Google</button>}
        </div>

        <h1 className="hero-title">Body <span>Recomp</span> Protocol</h1>
        <div className="hero-stats">
          {heroStats.map(([v,l]) => (
            <div key={l} className="hero-stat">
              <div className="hero-stat-val">{v}</div>
              <div className="hero-stat-lbl">{l}</div>
            </div>
          ))}
        </div>
      </header>

      <nav className="nav">
        {TABS.map(t => (
          <button key={t.id} className={`nav-btn${activeTab === t.id ? ' active' : ''}`} onClick={() => setActiveTab(t.id)}>
            {t.label}
          </button>
        ))}
      </nav>

      {/* key: remount tabs when switching demo/user so no old selection carries over */}
      <main className="content" key={`${status}-${uid}`}>
        {(notice || error) && (
          <div className="alert no-print">
            <span className="alert-icon">⚠</span>
            <span style={{ flex: 1 }}>{error || notice}</span>
            <button className="btn btn-ghost btn-sm" onClick={() => { setNotice(null); setError(null); }}>✕</button>
          </div>
        )}
        {isOwner && showLimit && <UserLimit />}
        {activeTab === 'snapshot' && <Snapshot isEditing={isEditing} isDemo={!signedIn} uid={uid} snapshots={snapshots} setSnapshots={setSnapshots} />}
        {activeTab === 'workout' && <Workout workout={workout} setWorkout={setWorkout} isEditing={isEditing} isDemo={!signedIn} />}
        {activeTab === 'diet' && <Diet diet={diet} setDiet={setDiet} isEditing={isEditing} isDemo={!signedIn} />}
        {activeTab === 'supplements' && <Supplements isEditing={isEditing} />}
        {activeTab === 'rules' && <Rules isEditing={isEditing} />}
      </main>

      <footer className="sec-sub no-print" style={{ textAlign: 'center', padding: '24px 20px' }}>
        {signedIn
          ? <>Your data is private to your Google account. <button className="btn btn-ghost btn-sm" style={{ marginLeft: 8 }} onClick={deleteMyData}>Delete my data</button></>
          : 'Sign in with Google to save your own data. It stays private to your account.'}
      </footer>
    </div>
  );
}

export default App;
