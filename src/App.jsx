import { useState, useEffect } from 'react';
import { defaultWorkout, defaultDiet } from './data/defaults';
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
  const [workout, setWorkout] = useState(() => {
    try { const s = localStorage.getItem('rc_workout'); return s ? JSON.parse(s) : defaultWorkout; } catch { return defaultWorkout; }
  });
  const [diet, setDiet] = useState(() => {
    try { const s = localStorage.getItem('rc_diet'); return s ? JSON.parse(s) : defaultDiet; } catch { return defaultDiet; }
  });

  useEffect(() => { localStorage.setItem('rc_workout', JSON.stringify(workout)); }, [workout]);
  useEffect(() => { localStorage.setItem('rc_diet', JSON.stringify(diet)); }, [diet]);

  return (
    <div className="app">
      <div className="noise" />
      <header className="hero">
        <div className="hero-bg-text">RECOMP</div>
        <div className="hero-tag"><span className="hero-tag-line" />Gold's Gym · Pimple Saudagar · April 2026</div>
        <h1 className="hero-title">Body<br /><span>Recomp</span><br />Protocol</h1>
        <div className="hero-stats">
          {[['92.5 kg','Current weight'],['24%','Body fat'],['40.0 kg','Muscle mass'],['187 cm','Height'],['23 yr','Age']].map(([v,l]) => (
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
        {activeTab === 'snapshot' && <Snapshot />}
        {activeTab === 'workout' && <Workout workout={workout} setWorkout={setWorkout} />}
        {activeTab === 'diet' && <Diet diet={diet} setDiet={setDiet} />}
        {activeTab === 'supplements' && <Supplements />}
        {activeTab === 'rules' && <Rules />}
      </main>
    </div>
  );
}

export default App;
