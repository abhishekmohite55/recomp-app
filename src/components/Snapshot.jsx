import { useState } from 'react';
import { addSnapshot } from '../lib/firestore';

function ProgBar({ name, val, label, width, color, badge, badgeClass, rangeLeft, rangeWidth }) {
  return (
    <div className="prog-row">
      <div className="prog-header">
        <span className="prog-name">{name}</span>
        <span className="prog-right">
          {val} <span className={`badge ${badgeClass}`}>{badge}</span>
        </span>
      </div>
      <div className="prog-track">
        {rangeLeft && rangeWidth && (
          <div className="prog-range" style={{ left: rangeLeft, width: rangeWidth }} />
        )}
        <div className="prog-fill" style={{ width, background: color }} />
      </div>
    </div>
  );
}

const defaultData = {
  id: 'default',
  date: '2026-04-01T19:07:00Z',
  weight: 92.5,
  fatMass: 22.2,
  muscleMass: 40.0,
  bodyFatPct: 24,
  visceralFat: 10,
  bmr: 1888,
  score: 75,
  segmental: {
    fat: { trunk: 12.7, leftArm: 1.3, rightArm: 1.2, leftLeg: 2.8, rightLeg: 2.9 },
    lean: { trunk: 31.9, leftArm: 4.15, rightArm: 4.25, leftLeg: 10.82, rightLeg: 10.95 }
  }
};

export default function Snapshot({ isEditing, snapshots = [], setSnapshots }) {
  const [selectedId, setSelectedId] = useState(snapshots[0]?.id || 'default');
  
  const currentSnap = snapshots.find(s => s.id === selectedId) || snapshots[0] || defaultData;
  const isDefault = snapshots.length === 0;

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target.result;
      const parsedData = parseInBodyText(text);
      if (parsedData) {
        // Save to Firestore
        const id = `snap_${new Date(parsedData.date).getTime()}`;
        const newSnap = { id, ...parsedData };
        await addSnapshot(newSnap);
        
        // Refresh local state
        setSnapshots(prev => [newSnap, ...prev].sort((a,b) => new Date(b.date) - new Date(a.date)));
        setSelectedId(id);
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset input
  };

  const parseInBodyText = (text) => {
    const getVal = (param) => {
      // Create a regex that searches for the parameter name exactly
      const escaped = param.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
      const regex = new RegExp(`- Parameter:\\s*${escaped}\\s*\\n\\s*Value:\\s*(.+)`, 'i');
      const match = text.match(regex);
      return match ? match[1].trim() : null;
    };
    const getNum = (param) => {
      const val = getVal(param);
      return val ? parseFloat(val) : 0;
    };

    const rawDate = getVal('Test Date / Time');
    let dateObj = new Date();
    if (rawDate) {
      const [datePart, timePart] = rawDate.split(' ');
      const [dd, mm, yyyy] = datePart.split('.');
      dateObj = new Date(`${yyyy}-${mm}-${dd}T${timePart || '00:00'}:00`);
    }

    return {
      date: dateObj.toISOString(),
      weight: getNum('Weight'),
      muscleMass: getNum('SMM (Skeletal Muscle Mass)'),
      fatMass: getNum('Body Fat Mass'),
      bodyFatPct: getNum('PBF (Percent Body Fat)'),
      visceralFat: getNum('Visceral Fat Level'),
      bmr: getNum('Basal Metabolic Rate'),
      score: getNum('InBody Score'),
      bmi: getNum('BMI (Body Mass Index)'),
      segmental: {
        fat: {
          trunk: getNum('Trunk Fat Mass'),
          leftArm: getNum('Left Arm Fat Mass'),
          rightArm: getNum('Right Arm Fat Mass'),
          leftLeg: getNum('Left Leg Fat Mass'),
          rightLeg: getNum('Right Leg Fat Mass')
        },
        lean: {
          trunk: getNum('Trunk Lean Mass'),
          leftArm: getNum('Left Arm Lean Mass'),
          rightArm: getNum('Right Arm Lean Mass'),
          leftLeg: getNum('Left Leg Lean Mass'),
          rightLeg: getNum('Right Leg Lean Mass')
        }
      }
    };
  };

  // Safe accessor to prevent crashes if segmental data is missing
  const seg = currentSnap.segmental || defaultData.segmental;

  // ── FFMI-based "Henry Cavill" physique target (187cm male) ──
  // FFMI 23.5 = elite natural physique ceiling (Cavill is ~23–24 at peak)
  // Formula: idealLean = FFMI × height(m)²
  // At 10% body fat: idealFat = idealLean × (10/90)
  const heightInMeters = 1.87;
  const TARGET_FFMI = 23.5;          // Elite natural physique (Cavill-level)
  const TARGET_FAT_PCT = 0.10;       // 10% body fat — lean but not shredded
  const idealLean = TARGET_FFMI * (heightInMeters * heightInMeters); // ~82.2 kg
  const idealFat  = idealLean * (TARGET_FAT_PCT / (1 - TARGET_FAT_PCT)); // ~9.1 kg

  // Segmental distribution ratios (standard InBody proportions)
  // Lean: trunk 43%, each leg 22%, each arm 7%
  // Fat:  trunk 45%, each leg 20%, each arm 7.5%
  const idealKg = {
    fat:  { trunk: idealFat  * 0.45,  arm: idealFat  * 0.075, leg: idealFat  * 0.20 },
    lean: { trunk: idealLean * 0.43,  arm: idealLean * 0.07,  leg: idealLean * 0.22 }
  };
  // e.g. lean arm target ~5.75 kg, lean leg target ~18.1 kg, lean trunk ~35.3 kg
  // e.g. fat  arm target ~0.68 kg, fat  leg target ~1.82 kg, fat  trunk ~4.1 kg

  // Visual bar max capacities — scaled up to fit elite targets with room to spare
  const maxCap = {
    fat:  { trunk: 20, arm: 3,  leg: 6  },
    lean: { trunk: 55, arm: 9,  leg: 25 }
  };

  const getFatProps = (val, part) => {
    const ideal = idealKg.fat[part];
    const max = maxCap.fat[part];
    const minRange = ideal * 0.8;
    const maxRange = ideal * 1.6;
    return {
      val: `${val} kg`,
      width: `${Math.min((val / max) * 100, 100)}%`,
      rangeLeft: `${(minRange / max) * 100}%`,
      rangeWidth: `${((maxRange - minRange) / max) * 100}%`,
      badge: val > maxRange ? 'Over' : (val < minRange ? 'Low' : 'Normal'),
      badgeClass: val > maxRange ? 'badge-red' : (val < minRange ? 'badge-amber' : 'badge-green')
    };
  };

  const getLeanProps = (val, part) => {
    const ideal = idealKg.lean[part];
    const max = maxCap.lean[part];
    const minRange = ideal * 0.9;
    const maxRange = ideal * 1.1;
    return {
      val: `${val} kg`,
      width: `${Math.min((val / max) * 100, 100)}%`,
      rangeLeft: `${(minRange / max) * 100}%`,
      rangeWidth: `${((maxRange - minRange) / max) * 100}%`,
      badge: val < minRange ? 'Weak' : 'Normal',
      badgeClass: val < minRange ? 'badge-amber' : 'badge-blue'
    };
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 4 }}>
        <div>
          <div className="sec-title">Body Snapshot</div>
          <div className="sec-sub">InBody analysis — {new Date(currentSnap.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
        </div>
        
        {/* Dropdown & Upload Controls */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <select 
            className="form-input" 
            style={{ width: 'auto', padding: '6px 12px' }} 
            value={selectedId} 
            onChange={(e) => setSelectedId(e.target.value)}
          >
            {snapshots.map(s => (
              <option key={s.id} value={s.id}>
                {new Date(s.date).toLocaleDateString('en-GB')} ({s.weight}kg)
              </option>
            ))}
            {isDefault && <option value="default">Sample Data (01 Apr 2026)</option>}
          </select>
          
          <label className="btn btn-outline-red" style={{ cursor: 'pointer', margin: 0 }}>
            + Upload Txt
            <input type="file" accept=".txt" style={{ display: 'none' }} onChange={handleFileUpload} />
          </label>
        </div>
      </div>

      <div className="stat-grid" style={{ marginTop: 12 }}>
        <div className="stat-cell"><div className="stat-val red">{currentSnap.fatMass}</div><div className="stat-lbl">Fat mass kg</div></div>
        <div className="stat-cell"><div className="stat-val">{currentSnap.muscleMass}</div><div className="stat-lbl">Muscle mass kg</div></div>
        <div className="stat-cell"><div className="stat-val red">{currentSnap.bodyFatPct}%</div><div className="stat-lbl">Body fat %</div></div>
        <div className="stat-cell"><div className="stat-val amber">{currentSnap.visceralFat}</div><div className="stat-lbl">Visceral fat</div></div>
        <div className="stat-cell"><div className="stat-val">{currentSnap.bmr}</div><div className="stat-lbl">BMR kcal</div></div>
        <div className="stat-cell"><div className="stat-val amber">{currentSnap.score}</div><div className="stat-lbl">InBody score</div></div>
      </div>

      <div className="grid2">
        <div className="card">
          <div className="card-label">Segmental fat distribution</div>
          <ProgBar name="Trunk" color="var(--red)" {...getFatProps(seg.fat.trunk, 'trunk')} />
          <ProgBar name="Left arm" color="var(--amber)" {...getFatProps(seg.fat.leftArm, 'arm')} />
          <ProgBar name="Right arm" color="var(--amber)" {...getFatProps(seg.fat.rightArm, 'arm')} />
          <ProgBar name="Right leg" color="var(--green)" {...getFatProps(seg.fat.rightLeg, 'leg')} />
          <ProgBar name="Left leg" color="var(--green)" {...getFatProps(seg.fat.leftLeg, 'leg')} />
        </div>
        <div className="card">
          <div className="card-label">Segmental lean mass</div>
          <ProgBar name="Trunk" color="#6b9ef5" {...getLeanProps(seg.lean.trunk, 'trunk')} />
          <ProgBar name="Right leg" color="#6b9ef5" {...getLeanProps(seg.lean.rightLeg, 'leg')} />
          <ProgBar name="Left leg" color="#6b9ef5" {...getLeanProps(seg.lean.leftLeg, 'leg')} />
          <ProgBar name="Right arm" color="#6b9ef5" {...getLeanProps(seg.lean.rightArm, 'arm')} />
          <ProgBar name="Left arm" color="#6b9ef5" {...getLeanProps(seg.lean.leftArm, 'arm')} />
        </div>
      </div>

      <div className="card">
        <div className="card-label">6-month recomposition targets</div>
        <table className="target-table">
          <thead>
            <tr><th>Metric</th><th>Current</th><th>Target</th><th>Gap</th></tr>
          </thead>
          <tbody>
            {[
              ['Body fat %', `${currentSnap.bodyFatPct}%`, '15–17%', `${(16 - currentSnap.bodyFatPct).toFixed(1)}%`],
              ['Muscle mass', `${currentSnap.muscleMass} kg`, '43–45 kg', `+${(44 - currentSnap.muscleMass).toFixed(1)} kg`],
              ['Visceral fat', `Level ${currentSnap.visceralFat}`, 'Level 6–7', `${6 - currentSnap.visceralFat} lvls`],
              ['InBody score', `${currentSnap.score}`, '83–87', `+${85 - currentSnap.score} pts`],
              ['Weight', `${currentSnap.weight} kg`, '82-84 kg', `${(83 - currentSnap.weight).toFixed(1)} kg`],
            ].map(([m,c,t,g]) => (
              <tr key={m}>
                <td>{m}</td>
                <td style={{ fontFamily: 'DM Mono, monospace', fontSize: 12, color: 'var(--red)' }}>{c}</td>
                <td className="target-good">{t}</td>
                <td style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'DM Mono, monospace' }}>{g}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
