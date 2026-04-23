import { useState } from 'react';

function genId() { return 'id_' + Math.random().toString(36).slice(2, 9); }

function ExerciseModal({ onSave, onClose, initial }) {
  const [name, setName] = useState(initial?.name || '');
  const [sets, setSets] = useState(initial?.sets || 3);
  const [reps, setReps] = useState(initial?.reps || '10–12');
  const [note, setNote] = useState(initial?.note || '');

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">{initial ? 'Edit Exercise' : 'Add Exercise'}</div>
        <div className="modal-sub">Fill in the exercise details below</div>
        <div className="form-group">
          <label className="form-label">Exercise name</label>
          <input className="form-input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Barbell squat" />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Sets</label>
            <input className="form-input" type="number" min={1} max={10} value={sets} onChange={e => setSets(Number(e.target.value))} />
          </div>
          <div className="form-group">
            <label className="form-label">Reps / Duration</label>
            <input className="form-input" value={reps} onChange={e => setReps(e.target.value)} placeholder="e.g. 8–12 or 30 sec" />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Note (optional)</label>
          <input className="form-input" value={note} onChange={e => setNote(e.target.value)} placeholder="e.g. Control the descent" />
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-red" onClick={() => { if (name.trim()) onSave({ name: name.trim(), sets: Number(sets), reps, note }); }}>
            {initial ? 'Save Changes' : 'Add Exercise'}
          </button>
        </div>
      </div>
    </div>
  );
}

function GroupModal({ onSave, onClose, initial }) {
  const [name, setName] = useState(initial?.name || '');
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">{initial ? 'Edit Group' : 'Add Muscle Group'}</div>
        <div className="modal-sub">Group name (e.g. Chest, Biceps, Core)</div>
        <div className="form-group">
          <label className="form-label">Group name</label>
          <input className="form-input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Chest" autoFocus />
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-red" onClick={() => { if (name.trim()) onSave(name.trim()); }}>
            {initial ? 'Save' : 'Add Group'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Workout({ workout, setWorkout }) {
  const [activeDay, setActiveDay] = useState(0);
  const [modal, setModal] = useState(null); // { type, dayIdx, groupIdx, exIdx }
  const [isEditing, setIsEditing] = useState(false);

  const day = workout[activeDay];

  const updateDay = (dayIdx, updater) => {
    setWorkout(prev => prev.map((d, i) => i === dayIdx ? updater(d) : d));
  };

  const updateExercise = (dayIdx, groupIdx, exIdx, field, value) => {
    updateDay(dayIdx, d => ({
      ...d,
      groups: d.groups.map((g, gi) => gi !== groupIdx ? g : {
        ...g,
        exercises: g.exercises.map((e, ei) => ei !== exIdx ? e : { ...e, [field]: value })
      })
    }));
  };

  const addExercise = (dayIdx, groupIdx, ex) => {
    updateDay(dayIdx, d => ({
      ...d,
      groups: d.groups.map((g, gi) => gi !== groupIdx ? g : {
        ...g, exercises: [...g.exercises, { id: genId(), ...ex }]
      })
    }));
    setModal(null);
  };

  const editExercise = (dayIdx, groupIdx, exIdx, ex) => {
    updateDay(dayIdx, d => ({
      ...d,
      groups: d.groups.map((g, gi) => gi !== groupIdx ? g : {
        ...g, exercises: g.exercises.map((e, ei) => ei !== exIdx ? e : { ...e, ...ex })
      })
    }));
    setModal(null);
  };

  const deleteExercise = (dayIdx, groupIdx, exIdx) => {
    updateDay(dayIdx, d => ({
      ...d,
      groups: d.groups.map((g, gi) => gi !== groupIdx ? g : {
        ...g, exercises: g.exercises.filter((_, ei) => ei !== exIdx)
      })
    }));
  };

  const addGroup = (dayIdx, name) => {
    updateDay(dayIdx, d => ({ ...d, groups: [...d.groups, { id: genId(), name, exercises: [] }] }));
    setModal(null);
  };

  const editGroup = (dayIdx, groupIdx, name) => {
    updateDay(dayIdx, d => ({
      ...d,
      groups: d.groups.map((g, gi) => gi !== groupIdx ? g : { ...g, name })
    }));
    setModal(null);
  };

  const deleteGroup = (dayIdx, groupIdx) => {
    if (window.confirm('Delete this muscle group and all its exercises?')) {
      updateDay(dayIdx, d => ({ ...d, groups: d.groups.filter((_, gi) => gi !== groupIdx) }));
    }
  };

  return (
    <div>
      <div className="sec-title">Workout Plan</div>
      <div className="sec-sub">6-day split · Click any day · Edit inline · Changes auto-saved</div>

      <div className="alert">
        <span className="alert-icon">⚠</span>
        <span>Shoulder protocol active. Machine bench press removed. Pec Dec replaced with cable flies. Face pulls mandatory every shoulder session.</span>
      </div>

      {/* WEEK STRIP */}
      <div className="week-strip">
        {workout.map((d, i) => (
          <div key={d.id} className={`day-chip${activeDay === i ? ' active' : ''}`} onClick={() => setActiveDay(i)}>
            <span className="day-chip-label">{d.day}</span>
            <span className="day-chip-sub">{d.label}</span>
          </div>
        ))}
        <div className="day-chip rest">
          <span className="day-chip-label">SUN</span>
          <span className="day-chip-sub">Rest</span>
        </div>
      </div>

      {/* DAY CONTENT */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 26, lineHeight: 1, marginBottom: 3 }}>
              {day.label} — {day.sublabel}
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>{day.groups.reduce((acc, g) => acc + g.exercises.length, 0)} exercises · {day.groups.length} muscle groups</div>
          </div>
          {isEditing && (
            <button className="btn btn-outline-red btn-sm no-print" onClick={() => setModal({ type: 'addGroup', dayIdx: activeDay })}>
              + Add Group
            </button>
          )}
        </div>

        {day.groups.map((group, gi) => (
          <div key={group.id} style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--red)' }}>
                {group.name}
              </div>
              {isEditing && (
                <div style={{ display: 'flex', gap: 6 }} className="no-print">
                  <button className="btn btn-ghost btn-sm" onClick={() => setModal({ type: 'editGroup', dayIdx: activeDay, groupIdx: gi, initial: group })}>Rename</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setModal({ type: 'addExercise', dayIdx: activeDay, groupIdx: gi })}>+ Exercise</button>
                  <button className="btn btn-ghost btn-sm" style={{ color: 'var(--red)' }} onClick={() => deleteGroup(activeDay, gi)}>Delete</button>
                </div>
              )}
            </div>

            <table className="ex-table">
              <thead>
                <tr>
                  <th>Exercise</th>
                  <th style={{ width: 60 }}>Sets</th>
                  <th style={{ width: 100 }}>Reps</th>
                  <th>Note</th>
                  {isEditing && <th className="no-print" style={{ width: 90 }}>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {group.exercises.map((ex, ei) => (
                  <tr key={ex.id}>
                    <td className="ex-name">{ex.name}</td>
                    <td className="mono">{ex.sets}</td>
                    <td className="mono">{ex.reps}</td>
                    <td className="note">{ex.note}</td>
                    {isEditing && (
                      <td className="no-print">
                        <div style={{ display: 'flex', gap: 5 }}>
                          <button className="btn btn-ghost btn-sm" onClick={() => setModal({ type: 'editExercise', dayIdx: activeDay, groupIdx: gi, exIdx: ei, initial: ex })}>Edit</button>
                          <button className="btn btn-ghost btn-sm" style={{ color: 'var(--red)' }} onClick={() => deleteExercise(activeDay, gi, ei)}>✕</button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
                {group.exercises.length === 0 && (
                  <tr><td colSpan={isEditing ? 5 : 4} style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 12, padding: '14px 10px' }}>No exercises yet.{isEditing ? ' Click "+ Exercise" to add.' : ''}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        ))}

        {day.groups.length === 0 && (
          <div style={{ textAlign: 'center', padding: '30px 0', color: 'var(--muted)', fontSize: 13 }}>
            {isEditing ? 'No muscle groups yet. Click "+ Add Group" to start building this day.' : 'No muscle groups added yet.'}
          </div>
        )}
      </div>

      {/* EDIT MODE TOGGLE */}
      <div className="card no-print" style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div className="card-label" style={{ marginBottom: 2 }}>Edit Mode</div>
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>Enable to add, edit, or remove exercises.</div>
        </div>
        <label className="toggle-switch">
          <input type="checkbox" checked={isEditing} onChange={e => setIsEditing(e.target.checked)} />
          <span className="slider round"></span>
        </label>
      </div>

      {/* MODALS */}
      {modal?.type === 'addExercise' && (
        <ExerciseModal
          onSave={ex => addExercise(modal.dayIdx, modal.groupIdx, ex)}
          onClose={() => setModal(null)}
        />
      )}
      {modal?.type === 'editExercise' && (
        <ExerciseModal
          initial={modal.initial}
          onSave={ex => editExercise(modal.dayIdx, modal.groupIdx, modal.exIdx, ex)}
          onClose={() => setModal(null)}
        />
      )}
      {modal?.type === 'addGroup' && (
        <GroupModal
          onSave={name => addGroup(modal.dayIdx, name)}
          onClose={() => setModal(null)}
        />
      )}
      {modal?.type === 'editGroup' && (
        <GroupModal
          initial={modal.initial}
          onSave={name => editGroup(modal.dayIdx, modal.groupIdx, name)}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
