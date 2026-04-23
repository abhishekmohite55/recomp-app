export function Supplements() {
  const supps = [
    { name: 'Vitamin D3', dose: '1000–2000 IU', when: 'Morning with Meal 1', tag: 'morning', tagClass: 'badge-amber', note: 'Fat-soluble — must be taken with food containing fat. Do not take on empty stomach.' },
    { name: 'Vitamin B12', dose: 'As prescribed', when: 'Morning with Meal 1', tag: 'morning', tagClass: 'badge-amber', note: 'Can be taken with or without food. Consistent daily timing matters most.' },
    { name: 'Multivitamin', dose: 'As per label', when: 'Meal 2 or Meal 3', tag: 'midday', tagClass: 'badge-green', note: 'Never on empty stomach. Take with your largest meal to avoid nausea.' },
    { name: 'Fish Oil', dose: '1–2 capsules', when: 'Meal 3 (Lunch)', tag: 'midday', tagClass: 'badge-green', note: 'Reduces systemic inflammation. Directly supports your shoulder joint recovery.' },
    { name: 'Protein Powder', dose: 'Max 2 scoops/day', when: 'Pre + Post workout', tag: 'workout', tagClass: 'badge-red', note: '1 scoop pre (Meal 4) + 1 scoop post (Meal 5). Remaining protein must come from whole food.' },
    { name: 'Creatine', dose: '5g daily', when: 'Post-workout or any fixed time', tag: 'workout', tagClass: 'badge-red', note: 'Timing is irrelevant — consistency is everything. Take daily including rest days. Do not cycle off.' },
    { name: 'Zinc + Magnesium (ZMA)', dose: 'As per label', when: '30–45 min before sleep', tag: 'night', tagClass: 'badge-blue', note: 'Take on empty stomach. CRITICAL: Do NOT combine with calcium or dairy — blocks zinc absorption completely.' },
  ];

  return (
    <div>
      <div className="sec-title">Supplements</div>
      <div className="sec-sub">Timing and usage guide for your current stack</div>
      {supps.map(s => (
        <div className="supp-card" key={s.name}>
          <div>
            <div className="supp-name">{s.name}</div>
            <div className="supp-dose">{s.dose}</div>
          </div>
          <div>
            <div className="supp-timing">{s.when}</div>
            <div className="supp-note">{s.note}</div>
          </div>
          <div><span className={`badge ${s.tagClass}`}>{s.tag}</span></div>
        </div>
      ))}
    </div>
  );
}

export function Rules() {
  const rules = [
    { type: 'no', text: '<strong>No dirty bulk.</strong> You have 22.2 kg of fat and visceral fat at level 10. Eating everything in sight makes this worse.' },
    { type: 'no', text: '<strong>No maida, fried food, or packaged snacks.</strong> Your trunk fat will not move while these are in your diet. Remove them completely.' },
    { type: 'no', text: '<strong>No sugar.</strong> One fruit maximum per day outside the meal plan. No juice, no sweets, no biscuits.' },
    { type: 'no', text: '<strong>No alcohol.</strong> Kills testosterone, spikes cortisol, destroys recovery. Zero tolerance during this phase.' },
    { type: 'no', text: '<strong>No meal skipping.</strong> Miss a meal = miss a protein synthesis window = miss muscle growth.' },
    { type: 'no', text: '<strong>No stagnant weights.</strong> Add 1 rep or 2.5 kg every week on each lift. Zero progressive overload = zero muscle growth. Period.' },
    { type: 'yes', text: '<strong>Face pulls every shoulder day.</strong> Directly protects your rotator cuff. Non-negotiable.' },
    { type: 'yes', text: '<strong>Stop any exercise causing sharp shoulder pain immediately.</strong> Dull pump = fine. Sharp/shooting pain = stop.' },
    { type: 'yes', text: '<strong>Retest BCA after exactly 12 weeks.</strong> Every decision from that point gets made on real data, not guesswork.' },
    { type: 'yes', text: '<strong>Sleep 8 hours minimum.</strong> Muscle is not built in the gym. It is built during sleep.' },
  ];

  const timeline = [
    ['Weeks 1–4', 'Body adapts. Strength increases. Scale may not move much. This is normal — do not panic and eat more.'],
    ['Weeks 5–8', 'Fat loss becomes visible. Waist starts reducing. Muscle definition improves under the arms and shoulders first.'],
    ['Weeks 9–12', 'Measurable BCA change. Body fat should drop 2–3%. Muscle up 1–2 kg. Visceral fat drops 1–2 levels.'],
    ['Month 4–6', 'Visible physique shift. Reassess and rebuild the plan based on week-12 BCA results. Do not change anything before that.'],
  ];

  return (
    <div>
      <div className="sec-title">Hard Rules</div>
      <div className="sec-sub">Non-negotiable. Every broken rule costs you weeks of progress.</div>
      <div className="rule-list">
        {rules.map((r, i) => (
          <div className="rule-item" key={i}>
            <div className={`rule-icon ${r.type}`}>{r.type === 'no' ? '✕' : '✓'}</div>
            <div className="rule-text" dangerouslySetInnerHTML={{ __html: r.text }} />
          </div>
        ))}
      </div>
      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-label">What to expect — timeline</div>
        {timeline.map(([period, desc]) => (
          <div className="timeline-item" key={period}>
            <div className="timeline-period">{period}</div>
            <div className="timeline-desc">{desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Supplements;
