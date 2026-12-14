import { useState } from 'react';
import { addSnapshot, deleteSnapshot } from '../lib/firestore';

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

/* ── Delta indicator for trend comparison ── */
function Delta({ current, previous, unit, invert = false, decimals = 1 }) {
  const diff = current - previous;
  if (diff === 0) return <span className="delta delta-neutral">—</span>;
  const isPositive = diff > 0;
  // For fat/visceral, lower is better (invert), for muscle/score, higher is better
  const isGood = invert ? !isPositive : isPositive;
  const arrow = isPositive ? '▲' : '▼';
  const cls = isGood ? 'delta-good' : 'delta-bad';
  return (
    <span className={`delta ${cls}`}>
      {arrow} {Math.abs(diff).toFixed(decimals)}{unit}
    </span>
  );
}

// Shown only when there are no snapshots yet. All zeros: never real or demo values.
const emptySeg = { trunk: 0, leftArm: 0, rightArm: 0, leftLeg: 0, rightLeg: 0 };
const defaultData = {
  id: 'default',
  date: null,
  weight: 0,
  fatMass: 0,
  muscleMass: 0,
  bodyFatPct: 0,
  visceralFat: 0,
  bmr: 0,
  score: 0,
  segmental: { fat: emptySeg, lean: emptySeg }
};

// Gender-based body composition constants
const BODY_CONSTANTS = {
  Male: { idealBmi: 22, idealFatPct: 0.15, idealLeanPct: 0.85 },
  Female: { idealBmi: 21, idealFatPct: 0.25, idealLeanPct: 0.75 }
};

export default function Snapshot({ isEditing, isDemo, uid, snapshots = [], setSnapshots }) {
  const [selectedId, setSelectedId] = useState(snapshots[0]?.id || 'default');
  const [compareId, setCompareId] = useState(null);
  const [uploadError, setUploadError] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  // Fallback height/gender for when InBody file doesn't include them
  const [fallbackHeight, setFallbackHeight] = useState(175);
  const [fallbackGender, setFallbackGender] = useState('Male');

  const currentSnap = snapshots.find(s => s.id === selectedId) || snapshots[0] || defaultData;
  const compareSnap = compareId ? snapshots.find(s => s.id === compareId) : null;
  const isDefault = snapshots.length === 0;

  // Determine height/gender: prefer snapshot data, fall back to user settings
  const activeHeight = currentSnap.height || fallbackHeight;
  const activeGender = currentSnap.gender || fallbackGender;

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadError(null);

    // Validate file type
    if (!file.name.endsWith('.txt')) {
      setUploadError('Invalid file type. Please upload a .txt file from InBody.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      setUploadError('Failed to read file. Please try again.');
    };
    reader.onload = async (event) => {
      const text = event.target.result;

      // Validate it looks like an InBody report
      if (!text.includes('Parameter') || !text.includes('Value')) {
        setUploadError('This doesn\'t appear to be a valid InBody report. Expected "- Parameter:" and "Value:" fields.');
        return;
      }

      const parsedData = parseInBodyText(text);

      if (!parsedData) {
        setUploadError('Failed to parse InBody data. The file format may be unsupported.');
        return;
      }

      // Validate critical fields
      const errors = [];
      if (!parsedData.weight || parsedData.weight <= 0) errors.push('Weight');
      if (!parsedData.date) errors.push('Test Date');
      if (!parsedData.muscleMass && !parsedData.fatMass) errors.push('Muscle/Fat Mass');

      if (errors.length > 0) {
        setUploadError(`Missing critical data: ${errors.join(', ')}. Check that your InBody file is complete.`);
        return;
      }

      // Check for duplicate date
      const newTimestamp = new Date(parsedData.date).getTime();
      const isDuplicate = snapshots.some(s => {
        const existingTimestamp = new Date(s.date).getTime();
        return Math.abs(existingTimestamp - newTimestamp) < 60000; // Within 1 minute
      });
      if (isDuplicate) {
        setUploadError('A snapshot from this date/time already exists.');
        return;
      }

      try {
        const id = `snap_${newTimestamp}`;
        const newSnap = { id, ...parsedData };
        // Demo: keep it in memory only. Signed in: save to Firestore.
        if (!isDemo) await addSnapshot(uid, newSnap);

        // Refresh local state
        setSnapshots(prev => [newSnap, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date)));
        setSelectedId(id);
        setUploadError(null);
      } catch (err) {
        setUploadError('Failed to save snapshot to cloud. Check your connection.');
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset input
  };

  const handleDelete = async () => {
    if (isDefault || !currentSnap || currentSnap.id === 'default') return;
    if (!window.confirm(`Delete snapshot from ${new Date(currentSnap.date).toLocaleDateString('en-GB')}? This cannot be undone.`)) return;

    try {
      if (!isDemo) await deleteSnapshot(uid, currentSnap.id);
    } catch (err) {
      setUploadError('Failed to delete snapshot from cloud. Check your connection.');
      return;
    }
    const remaining = snapshots.filter(s => s.id !== currentSnap.id);
    setSnapshots(remaining);
    setSelectedId(remaining[0]?.id || 'default');
    // Clear comparison if we deleted the compared snapshot
    if (compareId === currentSnap.id) setCompareId(null);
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
      if (!val) return 0;
      const num = parseFloat(val);
      return isNaN(num) ? 0 : num;
    };

    const rawDate = getVal('Test Date / Time');
    let dateObj = new Date();
    if (rawDate) {
      try {
        const [datePart, timePart] = rawDate.split(' ');
        const [dd, mm, yyyy] = datePart.split('.');
        dateObj = new Date(`${yyyy}-${mm}-${dd}T${timePart || '00:00'}:00`);
        if (isNaN(dateObj.getTime())) {
          dateObj = new Date(); // Fallback to now if date parse fails
        }
      } catch {
        dateObj = new Date();
      }
    }

    // Extract height and gender from the InBody file itself
    const height = getNum('Height') || null;
    const gender = getVal('Gender') || null;
    const age = getNum('Age') || null;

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
      height,
      gender,
      age,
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

  // ── FFMI-based "Henry Cavill" physique target (Dynamic) ──
  // FFMI 23.5 = elite natural physique ceiling (Cavill is ~23–24 at peak)
  // Formula: idealLean = FFMI × height(m)²
  const heightInMeters = activeHeight / 100;
  const TARGET_FFMI = 23.5;          // Elite natural physique (Cavill-level)
  const TARGET_FAT_PCT = 0.10;       // 10% body fat — lean but not shredded
  
  const idealLean = TARGET_FFMI * (heightInMeters * heightInMeters); 
  const idealFat  = idealLean * (TARGET_FAT_PCT / (1 - TARGET_FAT_PCT)); 

  // Ideal kg for each segment
  const idealKg = {
    fat: { trunk: idealFat * 0.45, arm: idealFat * 0.075, leg: idealFat * 0.20 },
    lean: { trunk: idealLean * 0.43, arm: idealLean * 0.07, leg: idealLean * 0.22 }
  };
  // e.g. at 172 cm: lean arm ~4.9 kg, lean leg ~15.3 kg, lean trunk ~29.9 kg
  // e.g. at 172 cm: fat  arm ~0.58 kg, fat  leg ~1.54 kg, fat  trunk ~3.5 kg

  // Visual bar max capacities — scaled up to fit elite targets with room to spare
  const maxCap = {
    fat: { trunk: 20, arm: 3, leg: 6 },
    lean: { trunk: 55, arm: 9, leg: 25 }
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

  // 6-month targets, derived from the current scan (no hardcoded personal goals)
  const bodyConst = BODY_CONSTANTS[activeGender] || BODY_CONSTANTS.Male;
  const leanNow = currentSnap.weight - currentSnap.fatMass;
  const goal = {
    bodyFat: Math.max(Math.round(currentSnap.bodyFatPct - 7), Math.round(bodyConst.idealFatPct * 100)),
    muscle: Math.round(currentSnap.muscleMass + 3),
    visceral: Math.max(currentSnap.visceralFat - 3, 1),
    score: Math.min(currentSnap.score + 10, 100),
  };
  goal.weight = Math.round((leanNow + 2) / (1 - goal.bodyFat / 100));

  // Build comparison data when a compare snapshot is selected
  const showComparison = compareSnap && compareSnap.id !== currentSnap.id;
  const daysBetween = showComparison
    ? Math.round((new Date(currentSnap.date) - new Date(compareSnap.date)) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 4 }}>
        <div>
          <div className="sec-title">Body Snapshot</div>
          <div className="sec-sub">
            {isDefault ? 'No snapshots yet — upload an InBody .txt file' : `InBody analysis — ${new Date(currentSnap.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}`}
            {isDemo && ' · Demo: uploads and deletes reset on reload'}
          </div>
        </div>

        {/* Dropdown & Upload Controls */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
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
            {isDefault && <option value="default">No snapshots yet</option>}
          </select>

          <label className="btn btn-outline-red" style={{ cursor: 'pointer', margin: 0 }}>
            + Upload Txt
            <input type="file" accept=".txt" style={{ display: 'none' }} onChange={handleFileUpload} />
          </label>

          {isEditing && !isDefault && (
            <button
              className="btn btn-outline-red"
              style={{ margin: 0, opacity: 0.8 }}
              onClick={handleDelete}
              title="Delete this snapshot"
            >
              🗑 Delete
            </button>
          )}

          {isEditing && (
            <button
              className="btn btn-ghost btn-sm"
              style={{ margin: 0 }}
              onClick={() => setShowSettings(!showSettings)}
              title="Body settings"
            >
              ⚙ Settings
            </button>
          )}
        </div>
      </div>

      {/* Upload Error Banner */}
      {uploadError && (
        <div className="snap-error">
          <span className="snap-error-icon">⚠</span>
          <span>{uploadError}</span>
          <button className="snap-error-close" onClick={() => setUploadError(null)}>✕</button>
        </div>
      )}

      {/* Settings Panel — configurable height/gender when InBody file doesn't have them */}
      {showSettings && isEditing && (
        <div className="card" style={{ marginBottom: 14 }}>
          <div className="card-label">Body profile settings</div>
          <div className="sec-sub" style={{ marginBottom: 12 }}>
            These values are used when an InBody file doesn't include height/gender. Currently using: <strong style={{ color: 'var(--white)' }}>{activeHeight}cm, {activeGender}</strong>
          </div>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <div>
              <label className="form-label">Height (cm)</label>
              <input
                type="number"
                className="form-input"
                style={{ width: 100 }}
                value={fallbackHeight}
                onChange={(e) => setFallbackHeight(Number(e.target.value) || 170)}
                min={100} max={230}
              />
            </div>
            <div>
              <label className="form-label">Gender</label>
              <select
                className="form-input"
                style={{ width: 120 }}
                value={fallbackGender}
                onChange={(e) => setFallbackGender(e.target.value)}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>
        </div>
      )}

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
              ['Body fat %', `${currentSnap.bodyFatPct}%`, `${goal.bodyFat - 1}–${goal.bodyFat + 1}%`, `${(goal.bodyFat - currentSnap.bodyFatPct).toFixed(1)}%`],
              ['Muscle mass', `${currentSnap.muscleMass} kg`, `${goal.muscle - 1}–${goal.muscle + 1} kg`, `+${(goal.muscle - currentSnap.muscleMass).toFixed(1)} kg`],
              ['Visceral fat', `Level ${currentSnap.visceralFat}`, `Level ${goal.visceral}`, `${goal.visceral - currentSnap.visceralFat} lvls`],
              ['InBody score', `${currentSnap.score}`, `${goal.score - 2}–${Math.min(goal.score + 2, 100)}`, `+${goal.score - currentSnap.score} pts`],
              ['Weight', `${currentSnap.weight} kg`, `${goal.weight - 1}–${goal.weight + 1} kg`, `${(goal.weight - currentSnap.weight).toFixed(1)} kg`],
            ].map(([m, c, t, g]) => (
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

      {/* ── Progress Comparison ── */}
      {!isDefault && snapshots.length >= 2 && (
        <div className="card">
          <div className="card-label">Progress comparison</div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'DM Mono, monospace', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Compare with:
            </span>
            <select
              className="form-input"
              style={{ width: 'auto', padding: '5px 10px', fontSize: 12 }}
              value={compareId || ''}
              onChange={(e) => setCompareId(e.target.value || null)}
            >
              <option value="">— Select snapshot —</option>
              {snapshots
                .filter(s => s.id !== selectedId)
                .map(s => (
                  <option key={s.id} value={s.id}>
                    {new Date(s.date).toLocaleDateString('en-GB')} ({s.weight}kg)
                  </option>
                ))}
            </select>
            {showComparison && (
              <span className="badge badge-purple" style={{ fontSize: 10 }}>
                {daysBetween > 0 ? `${daysBetween} days later` : daysBetween < 0 ? `${Math.abs(daysBetween)} days earlier` : 'Same day'}
              </span>
            )}
          </div>

          {showComparison ? (
            <div className="trend-grid">
              {[
                { label: 'Weight',       current: currentSnap.weight,     prev: compareSnap.weight,     unit: 'kg', invert: true,  icon: '⚖️' },
                { label: 'Muscle Mass',   current: currentSnap.muscleMass, prev: compareSnap.muscleMass, unit: 'kg', invert: false, icon: '💪' },
                { label: 'Fat Mass',      current: currentSnap.fatMass,    prev: compareSnap.fatMass,    unit: 'kg', invert: true,  icon: '🔻' },
                { label: 'Body Fat %',    current: currentSnap.bodyFatPct, prev: compareSnap.bodyFatPct, unit: '%',  invert: true,  icon: '📊' },
                { label: 'LBM (Lean)',    current: (currentSnap.weight - currentSnap.fatMass).toFixed(1), prev: (compareSnap.weight - compareSnap.fatMass).toFixed(1), unit: 'kg', invert: false, icon: '🧊' },
                { label: 'InBody Score',  current: currentSnap.score,      prev: compareSnap.score,      unit: 'pts',invert: false, icon: '⭐' },
                { label: 'Visceral Fat',  current: currentSnap.visceralFat,prev: compareSnap.visceralFat,unit: '',   invert: true,  icon: '🎯', decimals: 0 },
                { label: 'BMR',           current: currentSnap.bmr,        prev: compareSnap.bmr,        unit: 'kcal',invert: false,icon: '🔥', decimals: 0 },
              ].map(m => (
                <div key={m.label} className="trend-cell">
                  <div className="trend-icon">{m.icon}</div>
                  <div className="trend-label">{m.label}</div>
                  <div className="trend-values">
                    <span className="trend-prev">{m.prev}{m.unit === '%' ? '%' : ''}</span>
                    <span className="trend-arrow">→</span>
                    <span className="trend-current">{m.current}{m.unit === '%' ? '%' : ''}</span>
                  </div>
                  <div className="trend-delta">
                    <Delta current={m.current} previous={m.prev} unit={m.unit === '%' ? '%' : ` ${m.unit}`} invert={m.invert} decimals={m.decimals ?? 1} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--muted)', fontSize: 13 }}>
              Select a snapshot above to compare progress over time
            </div>
          )}
        </div>
      )}
    </div>
  );
}
