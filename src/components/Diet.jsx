import { useState, useMemo } from 'react';

function genId() { return 'id_' + Math.random().toString(36).slice(2, 9); }

function calcMacros(meals) {
  return meals.reduce((totals, meal) => {
    meal.foods.forEach(f => {
      totals.protein += Number(f.protein) || 0;
      totals.carbs += Number(f.carbs) || 0;
      totals.fats += Number(f.fats) || 0;
      totals.calories += Number(f.calories) || 0;
    });
    return totals;
  }, { protein: 0, carbs: 0, fats: 0, calories: 0 });
}

function mealMacros(meal) {
  return meal.foods.reduce((t, f) => ({
    protein: t.protein + (Number(f.protein) || 0),
    carbs: t.carbs + (Number(f.carbs) || 0),
    fats: t.fats + (Number(f.fats) || 0),
    calories: t.calories + (Number(f.calories) || 0),
  }), { protein: 0, carbs: 0, fats: 0, calories: 0 });
}

function FoodModal({ onSave, onClose, initial }) {
  const [name, setName] = useState(initial?.name || '');
  const [qty, setQty] = useState(initial?.quantity || '');
  const [protein, setProtein] = useState(initial?.protein || 0);
  const [carbs, setCarbs] = useState(initial?.carbs || 0);
  const [fats, setFats] = useState(initial?.fats || 0);
  const [calories, setCalories] = useState(initial?.calories || 0);

  // Auto-calc calories from macros
  const autoCalc = () => {
    const cal = Math.round(Number(protein)*4 + Number(carbs)*4 + Number(fats)*9);
    setCalories(cal);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">{initial ? 'Edit Food Item' : 'Add Food Item'}</div>
        <div className="modal-sub">Macros will automatically update the meal and daily totals</div>
        <div className="form-group">
          <label className="form-label">Food name</label>
          <input className="form-input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Chicken breast (grilled)" />
        </div>
        <div className="form-group">
          <label className="form-label">Quantity</label>
          <input className="form-input" value={qty} onChange={e => setQty(e.target.value)} placeholder="e.g. 180g or 2 eggs" />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Protein (g)</label>
            <input className="form-input" type="number" min={0} value={protein} onChange={e => setProtein(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Carbs (g)</label>
            <input className="form-input" type="number" min={0} value={carbs} onChange={e => setCarbs(e.target.value)} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Fats (g)</label>
            <input className="form-input" type="number" min={0} value={fats} onChange={e => setFats(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Calories (kcal)</label>
            <div style={{ display: 'flex', gap: 6 }}>
              <input className="form-input" type="number" min={0} value={calories} onChange={e => setCalories(e.target.value)} style={{ flex: 1 }} />
              <button className="btn btn-ghost btn-sm" onClick={autoCalc} title="Auto-calculate from macros" style={{ whiteSpace: 'nowrap' }}>Auto</button>
            </div>
          </div>
        </div>
        <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: -8, marginBottom: 8 }}>
          Auto button calculates calories from macros (P×4 + C×4 + F×9)
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-red" onClick={() => {
            if (name.trim()) onSave({ name: name.trim(), quantity: qty, protein: Number(protein), carbs: Number(carbs), fats: Number(fats), calories: Number(calories) });
          }}>
            {initial ? 'Save Changes' : 'Add Food'}
          </button>
        </div>
      </div>
    </div>
  );
}

function MealModal({ onSave, onClose, initial }) {
  const [timing, setTiming] = useState(initial?.timing || '');
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">{initial ? 'Edit Meal' : 'Add Meal'}</div>
        <div className="modal-sub">Name this meal by its timing context</div>
        <div className="form-group">
          <label className="form-label">Meal timing</label>
          <input className="form-input" value={timing} onChange={e => setTiming(e.target.value)} placeholder="e.g. Pre-Workout, After Waking" autoFocus />
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-red" onClick={() => { if (timing.trim()) onSave(timing.trim()); }}>
            {initial ? 'Save' : 'Add Meal'}
          </button>
        </div>
      </div>
    </div>
  );
}

function PrintView({ plan, type }) {
  const totals = useMemo(() => calcMacros(plan.meals), [plan.meals]);
  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: 24, borderBottom: '2px solid #e63022', paddingBottom: 16 }}>
        <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 36, letterSpacing: 1, color: '#e63022' }}>Body Recomposition Protocol</div>
        <div style={{ fontSize: 13, color: '#666', marginTop: 4 }}>Diet Plan — {type === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'} · Generated {new Date().toLocaleDateString('en-IN')}</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginBottom: 20, textAlign: 'center' }}>
        {[
          ['Calories', Math.round(totals.calories) + ' kcal', '#e63022'],
          ['Protein', Math.round(totals.protein) + 'g', '#1a4fd4'],
          ['Carbs', Math.round(totals.carbs) + 'g', '#d4860a'],
          ['Fats', Math.round(totals.fats) + 'g', '#1f7a45'],
        ].map(([l, v, c]) => (
          <div key={l} style={{ border: '1px solid #eee', padding: '12px 8px' }}>
            <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 24, color: c }}>{v}</div>
            <div style={{ fontSize: 10, color: '#888', fontFamily: 'DM Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{l}</div>
          </div>
        ))}
      </div>

      {plan.meals.map((meal, i) => {
        const mm = mealMacros(meal);
        return (
          <div key={meal.id} style={{ marginBottom: 14, pageBreakInside: 'avoid', border: '1px solid #eee', borderRadius: 2 }}>
            <div style={{ background: '#f8f8f8', padding: '8px 12px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 20, color: '#e63022' }}>{i + 1}</span>
                <span style={{ fontWeight: 500, fontSize: 13 }}>{meal.timing}</span>
              </div>
              <span style={{ fontSize: 11, color: '#888', fontFamily: 'DM Mono, monospace' }}>
                P:{Math.round(mm.protein)}g · C:{Math.round(mm.carbs)}g · F:{Math.round(mm.fats)}g · {Math.round(mm.calories)}kcal
              </span>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <th style={{ textAlign: 'left', padding: '5px 12px', color: '#888', fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: '0.12em', fontWeight: 400 }}>FOOD</th>
                  <th style={{ textAlign: 'right', padding: '5px 12px', color: '#888', fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: '0.12em', fontWeight: 400, width: 90 }}>QTY</th>
                  <th style={{ textAlign: 'right', padding: '5px 12px', color: '#888', fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: '0.12em', fontWeight: 400, width: 60 }}>PROTEIN</th>
                  <th style={{ textAlign: 'right', padding: '5px 12px', color: '#888', fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: '0.12em', fontWeight: 400, width: 60 }}>CARBS</th>
                  <th style={{ textAlign: 'right', padding: '5px 12px', color: '#888', fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: '0.12em', fontWeight: 400, width: 60 }}>FATS</th>
                  <th style={{ textAlign: 'right', padding: '5px 12px', color: '#888', fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: '0.12em', fontWeight: 400, width: 70 }}>KCAL</th>
                </tr>
              </thead>
              <tbody>
                {meal.foods.map((f, fi) => (
                  <tr key={f.id} style={{ borderBottom: fi < meal.foods.length - 1 ? '1px solid #f0f0f0' : 'none' }}>
                    <td style={{ padding: '5px 12px', color: '#333' }}>{f.name}</td>
                    <td style={{ padding: '5px 12px', textAlign: 'right', color: '#555', fontFamily: 'DM Mono, monospace', fontSize: 11 }}>{f.quantity}</td>
                    <td style={{ padding: '5px 12px', textAlign: 'right', fontFamily: 'DM Mono, monospace', fontSize: 11, color: '#1a4fd4' }}>{f.protein}g</td>
                    <td style={{ padding: '5px 12px', textAlign: 'right', fontFamily: 'DM Mono, monospace', fontSize: 11, color: '#d4860a' }}>{f.carbs}g</td>
                    <td style={{ padding: '5px 12px', textAlign: 'right', fontFamily: 'DM Mono, monospace', fontSize: 11, color: '#1f7a45' }}>{f.fats}g</td>
                    <td style={{ padding: '5px 12px', textAlign: 'right', fontFamily: 'DM Mono, monospace', fontSize: 11 }}>{f.calories}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
      <div style={{ fontSize: 10, color: '#aaa', textAlign: 'center', marginTop: 20, borderTop: '1px solid #eee', paddingTop: 12, fontFamily: 'DM Mono, monospace' }}>
        Body Recomposition Protocol · Goal: Cut fat + Build muscle · Daily target: 2,400 kcal
      </div>
    </div>
  );
}

function MealBlock({ meal, mealIdx, planType, isEditing, onEditMeal, onDeleteMeal, onAddFood, onEditFood, onDeleteFood }) {
  const [open, setOpen] = useState(mealIdx === 0);
  const mm = useMemo(() => mealMacros(meal), [meal]);

  return (
    <div className="meal-block">
      <div className="meal-head" onClick={() => setOpen(o => !o)}>
        <div className="meal-head-left">
          <div className="meal-num">{mealIdx + 1}</div>
          <div>
            <div className="meal-title">{meal.timing}</div>
            <div className="meal-macros">
              P:{Math.round(mm.protein)}g · C:{Math.round(mm.carbs)}g · F:{Math.round(mm.fats)}g · {Math.round(mm.calories)} kcal
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {isEditing && (
            <div style={{ display: 'flex', gap: 6 }} className="no-print" onClick={e => e.stopPropagation()}>
              <button className="btn btn-ghost btn-sm" onClick={() => onEditMeal(mealIdx)}>Rename</button>
              <button className="btn btn-ghost btn-sm" style={{ color: 'var(--red)' }} onClick={() => onDeleteMeal(mealIdx)}>Delete</button>
            </div>
          )}
          <div className={`chevron${open ? ' open' : ''}`} />
        </div>
      </div>

      {open && (
        <div className="meal-body">
          <table className="ex-table" style={{ marginBottom: 10 }}>
            <thead>
              <tr>
                <th>Food</th>
                <th>Qty</th>
                <th>Protein</th>
                <th>Carbs</th>
                <th>Fats</th>
                <th>Kcal</th>
                {isEditing && <th className="no-print">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {meal.foods.map((f, fi) => (
                <tr key={f.id}>
                  <td className="ex-name">{f.name}</td>
                  <td className="mono">{f.quantity}</td>
                  <td className="mono" style={{ color: '#6b9ef5' }}>{f.protein}g</td>
                  <td className="mono" style={{ color: 'var(--amber)' }}>{f.carbs}g</td>
                  <td className="mono" style={{ color: '#4caf7a' }}>{f.fats}g</td>
                  <td className="mono">{f.calories}</td>
                  {isEditing && (
                    <td className="no-print">
                      <div style={{ display: 'flex', gap: 5 }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => onEditFood(mealIdx, fi)}>Edit</button>
                        <button className="btn btn-ghost btn-sm" style={{ color: 'var(--red)' }} onClick={() => onDeleteFood(mealIdx, fi)}>✕</button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
              {meal.foods.length === 0 && (
                <tr><td colSpan={isEditing ? 7 : 6} style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 12, padding: '12px 10px' }}>No food items.{isEditing ? ' Click "+ Add Food" below.' : ''}</td></tr>
              )}
            </tbody>
          </table>
          {isEditing && <button className="btn btn-outline-red btn-sm no-print" onClick={() => onAddFood(mealIdx)}>+ Add Food</button>}
        </div>
      )}
    </div>
  );
}

export default function Diet({ diet, setDiet }) {
  const [planType, setPlanType] = useState('veg');
  const [modal, setModal] = useState(null);
  const [printing, setPrinting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const plan = diet[planType];
  const totals = useMemo(() => calcMacros(plan.meals), [plan.meals]);

  const updatePlan = updater => {
    setDiet(prev => ({ ...prev, [planType]: updater(prev[planType]) }));
  };

  const addMeal = timing => {
    updatePlan(p => ({ ...p, meals: [...p.meals, { id: genId(), timing, protein: 0, carbs: 0, fats: 0, foods: [] }] }));
    setModal(null);
  };

  const editMeal = (mealIdx, timing) => {
    updatePlan(p => ({ ...p, meals: p.meals.map((m, i) => i !== mealIdx ? m : { ...m, timing }) }));
    setModal(null);
  };

  const deleteMeal = mealIdx => {
    if (window.confirm('Delete this meal?')) {
      updatePlan(p => ({ ...p, meals: p.meals.filter((_, i) => i !== mealIdx) }));
    }
  };

  const addFood = (mealIdx, food) => {
    updatePlan(p => ({ ...p, meals: p.meals.map((m, i) => i !== mealIdx ? m : { ...m, foods: [...m.foods, { id: genId(), ...food }] }) }));
    setModal(null);
  };

  const editFood = (mealIdx, foodIdx, food) => {
    updatePlan(p => ({
      ...p,
      meals: p.meals.map((m, i) => i !== mealIdx ? m : {
        ...m, foods: m.foods.map((f, fi) => fi !== foodIdx ? f : { ...f, ...food })
      })
    }));
    setModal(null);
  };

  const deleteFood = (mealIdx, foodIdx) => {
    updatePlan(p => ({
      ...p,
      meals: p.meals.map((m, i) => i !== mealIdx ? m : { ...m, foods: m.foods.filter((_, fi) => fi !== foodIdx) })
    }));
  };

  const handlePrint = () => {
    setPrinting(true);
    setTimeout(() => { window.print(); setPrinting(false); }, 200);
  };

  if (printing) {
    return <PrintView plan={plan} type={planType} />;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 4 }}>
        <div className="sec-title">Diet Plan</div>
        <button className="btn btn-outline-red no-print" onClick={handlePrint} style={{ marginTop: 8 }}>
          ⎙ Print Diet Plan
        </button>
      </div>
      <div className="sec-sub">Recomposition deficit · Macros auto-calculated from food items · Changes auto-saved</div>

      {/* MACRO SUMMARY */}
      <div className="macro-summary">
        <div className="macro-cell">
          <div className="macro-val" style={{ color: 'var(--white)' }}>{Math.round(totals.calories)}</div>
          <div className="macro-lbl">Calories</div>
        </div>
        <div className="macro-cell">
          <div className="macro-val" style={{ color: '#6b9ef5' }}>{Math.round(totals.protein)}g</div>
          <div className="macro-lbl">Protein</div>
        </div>
        <div className="macro-cell">
          <div className="macro-val" style={{ color: 'var(--amber)' }}>{Math.round(totals.carbs)}g</div>
          <div className="macro-lbl">Carbs</div>
        </div>
        <div className="macro-cell">
          <div className="macro-val" style={{ color: '#4caf7a' }}>{Math.round(totals.fats)}g</div>
          <div className="macro-lbl">Fats</div>
        </div>
      </div>

      {/* Targets vs Actual */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-label">Targets vs Actual</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, fontSize: 12, textAlign: 'center' }}>
          {[
            ['Calories', 2400, Math.round(totals.calories), 'var(--white)'],
            ['Protein', 185, Math.round(totals.protein), '#6b9ef5'],
            ['Carbs', 255, Math.round(totals.carbs), 'var(--amber)'],
            ['Fats', 65, Math.round(totals.fats), '#4caf7a'],
          ].map(([label, target, actual, color]) => {
            const pct = Math.min(Math.round((actual / target) * 100), 150);
            const good = pct >= 90 && pct <= 115;
            return (
              <div key={label}>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 9, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>{label}</div>
                <div style={{ color, fontFamily: 'DM Mono, monospace', fontSize: 13 }}>{actual} <span style={{ color: 'var(--muted)', fontSize: 10 }}>/ {target}</span></div>
                <div style={{ height: 3, background: 'var(--surface3)', marginTop: 5, position: 'relative' }}>
                  <div style={{ position: 'absolute', height: '100%', width: `${Math.min(pct, 100)}%`, background: good ? '#4caf7a' : 'var(--amber)' }} />
                </div>
                <div style={{ fontSize: 10, color: good ? '#4caf7a' : 'var(--amber)', marginTop: 3 }}>{pct}%</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* PLAN TOGGLE */}
      <div className="meal-toggle">
        <button className={`meal-toggle-btn${planType === 'veg' ? ' active' : ''}`} onClick={() => setPlanType('veg')}>Vegetarian</button>
        <button className={`meal-toggle-btn${planType === 'nv' ? ' active' : ''}`} onClick={() => setPlanType('nv')}>Non-Vegetarian</button>
      </div>

      {/* MEALS */}
      {plan.meals.map((meal, mi) => (
        <MealBlock
          key={meal.id}
          meal={meal}
          mealIdx={mi}
          planType={planType}
          isEditing={isEditing}
          onEditMeal={idx => setModal({ type: 'editMeal', mealIdx: idx, initial: meal })}
          onDeleteMeal={deleteMeal}
          onAddFood={idx => setModal({ type: 'addFood', mealIdx: idx })}
          onEditFood={(mIdx, fIdx) => setModal({ type: 'editFood', mealIdx: mIdx, foodIdx: fIdx, initial: plan.meals[mIdx].foods[fIdx] })}
          onDeleteFood={deleteFood}
        />
      ))}

      {isEditing && (
        <button className="btn btn-outline-red no-print" style={{ marginTop: 8 }} onClick={() => setModal({ type: 'addMeal' })}>
          + Add Meal
        </button>
      )}

      {/* EDIT MODE TOGGLE */}
      <div className="card no-print" style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div className="card-label" style={{ marginBottom: 2 }}>Edit Mode</div>
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>Enable to add, edit, or remove meals and foods.</div>
        </div>
        <label className="toggle-switch">
          <input type="checkbox" checked={isEditing} onChange={e => setIsEditing(e.target.checked)} />
          <span className="slider round"></span>
        </label>
      </div>

      {/* WATER + SLEEP */}
      <div className="grid2" style={{ marginTop: 16 }}>
        <div className="card">
          <div className="card-label">Water intake</div>
          <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 48, color: 'var(--blue)', lineHeight: 1 }}>4L+</div>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 6 }}>Per day minimum. Visceral fat level 10 and training volume both demand this.</div>
        </div>
        <div className="card">
          <div className="card-label">Sleep requirement</div>
          <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 48, color: 'var(--amber)', lineHeight: 1 }}>8hrs</div>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 6 }}>Minimum. 70% of muscle repair happens during sleep.</div>
        </div>
      </div>

      {/* MODALS */}
      {modal?.type === 'addMeal' && <MealModal onSave={addMeal} onClose={() => setModal(null)} />}
      {modal?.type === 'editMeal' && <MealModal initial={modal.initial} onSave={t => editMeal(modal.mealIdx, t)} onClose={() => setModal(null)} />}
      {modal?.type === 'addFood' && <FoodModal onSave={f => addFood(modal.mealIdx, f)} onClose={() => setModal(null)} />}
      {modal?.type === 'editFood' && <FoodModal initial={modal.initial} onSave={f => editFood(modal.mealIdx, modal.foodIdx, f)} onClose={() => setModal(null)} />}
    </div>
  );
}
