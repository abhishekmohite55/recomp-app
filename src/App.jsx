import { useState, useEffect } from 'react';
import { defaultWorkout, defaultDiet } from './data/defaults';
import { getDietPlans, getWorkoutSplit, saveDietPlan, saveWorkoutDay, getSnapshots } from './lib/firestore';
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

function App() {
  const [activeTab, setActiveTab] = useState('snapshot');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [snapshots, setSnapshots] = useState([]);
  
  const [workout, setWorkout] = useState(() => {
    try { 
      const s = localStorage.getItem('rc_workout'); 
      const parsed = s ? JSON.parse(s) : null;
      return (parsed && parsed.length > 0) ? parsed : defaultWorkout;
    } catch { return defaultWorkout; }
  });
  const [diet, setDiet] = useState(() => {
    try { 
      const s = localStorage.getItem('rc_diet'); 
      const parsed = s ? JSON.parse(s) : null;
      return (parsed && parsed.veg && parsed.nv) ? parsed : defaultDiet;
    } catch { return defaultDiet; }
  });

  // Load from Firestore on Mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const fsDiet = await getDietPlans();
      const fsWorkout = await getWorkoutSplit();
      const fsSnaps = await getSnapshots();

      if (fsDiet && fsDiet.veg && fsDiet.nv) setDiet(fsDiet);
      if (fsWorkout && fsWorkout.length > 0) setWorkout(fsWorkout);
      if (fsSnaps && fsSnaps.length > 0) setSnapshots(fsSnaps);
      
      setLoading(false);
    };
    loadData();
  }, []);

  // Save to LocalStorage (as backup) and Firestore
  useEffect(() => { 
    localStorage.setItem('rc_workout', JSON.stringify(workout));
    // We only save individual days to keep it efficient
    workout.forEach(day => {
      saveWorkoutDay(day.id, day);
    });
  }, [workout]);

  useEffect(() => { 
    localStorage.setItem('rc_diet', JSON.stringify(diet));
    if (diet.veg) saveDietPlan('veg', diet.veg);
    if (diet.nv) saveDietPlan('nv', diet.nv);
  }, [diet]);

  if (loading) {
    return <div className="loading-screen">Synchronizing with Cloud...</div>;
  }

  return (
    <div className={`app ${isEditing ? 'mode-editing' : ''}`}>
      <div className="noise" />
      <header className="hero">
        <div className="hero-bg-text">RECOMP</div>
        <div className="hero-tag">
          <span className="hero-tag-line" />
          Body Recomposition
        </div>
        
        {/* GLOBAL EDIT TOGGLE */}
        <div className="global-edit-toggle no-print">
          <span>Edit Mode</span>
          <label className="toggle-switch">
            <input type="checkbox" checked={isEditing} onChange={e => setIsEditing(e.target.checked)} />
            <span className="slider round"></span>
          </label>
        </div>

        <h1 className="hero-title">Body <span>Recomp</span> Protocol</h1>
        <div className="hero-stats">
          {[ 
            [`${snapshots[0]?.weight || 92.5} kg`, 'Current weight'], 
            [`${snapshots[0]?.bodyFatPct || 24}%`, 'Body fat'], 
            [`${snapshots[0]?.muscleMass || 40.0} kg`, 'Muscle mass'], 
            [`${snapshots[0]?.height || 187} cm`, 'Height'], 
            ['23 yr', 'Age'] 
          ].map(([v,l]) => (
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

      <main className="content">
        {activeTab === 'snapshot' && <Snapshot isEditing={isEditing} snapshots={snapshots} setSnapshots={setSnapshots} />}
        {activeTab === 'workout' && <Workout workout={workout} setWorkout={setWorkout} isEditing={isEditing} />}
        {activeTab === 'diet' && <Diet diet={diet} setDiet={setDiet} isEditing={isEditing} />}
        {activeTab === 'supplements' && <Supplements isEditing={isEditing} />}
        {activeTab === 'rules' && <Rules isEditing={isEditing} />}
      </main>
    </div>
  );
}

export default App;
