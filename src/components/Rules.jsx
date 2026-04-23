export default function Rules() {
  const rules = [
    { type: 'no', text: '<strong>No dirty bulk.</strong> You have 22.2 kg of fat and visceral fat at level 10. Eating everything in sight makes this worse.' },
    { type: 'no', text: '<strong>No maida, fried food, or packaged snacks.</strong> Your trunk fat will not move while these are in your diet. Remove them completely.' },
    { type: 'no', text: '<strong>No sugar.</strong> One fruit maximum per day outside the meal plan. No juice, no sweets, no biscuits.' },
    { type: 'no', text: '<strong>No alcohol.</strong> Kills testosterone, spikes cortisol, destroys recovery. Zero tolerance during this phase.' },
    { type: 'no', text: '<strong>No meal skipping.</strong> Miss a meal = miss a protein synthesis window = miss muscle growth.' },
    { type: 'no', text: '<strong>No stagnant weights.</strong> Add 1 rep or 2.5 kg every week on each lift. Zero progressive overload = zero growth. Period.' },
    { type: 'yes', text: '<strong>Face pulls every shoulder day.</strong> Directly protects your rotator cuff. Non-negotiable.' },
    { type: 'yes', text: '<strong>Stop sharp shoulder pain immediately.</strong> Dull pump = fine. Sharp/shooting pain = stop that exercise.' },
    { type: 'yes', text: '<strong>Retest BCA after exactly 12 weeks.</strong> Every decision from that point gets made on real data.' },
    { type: 'yes', text: '<strong>Sleep 8 hours minimum.</strong> Muscle is built during sleep, not in the gym.' },
  ];

  return (
    <div>
      <div className="sec-title">Hard Rules</div>
      <div className="sec-sub">Non-negotiable. Every broken rule costs you weeks of progress.</div>
      {rules.map((r, i) => (
        <div className="rule-item" key={i}>
          <div className={`rule-icon ${r.type}`}>{r.type === 'no' ? '✕' : '✓'}</div>
          <div className="rule-text" dangerouslySetInnerHTML={{ __html: r.text }} />
        </div>
      ))}
      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-label">What to expect — timeline</div>
        {[
          ['Weeks 1–4','Body adapts. Strength increases. Scale may not move much. Normal — do not panic.'],
          ['Weeks 5–8','Fat loss becomes visible. Waist starts reducing. Definition improves under arms first.'],
          ['Weeks 9–12','Measurable BCA change. Body fat drops 2–3%. Muscle up 1–2 kg. Visceral fat down.'],
          ['Month 4–6','Visible physique shift. Reassess plan at week-12 BCA. Do not change anything before that.'],
        ].map(([period, desc]) => (
          <div className="timeline-item" key={period}>
            <div className="timeline-period">{period}</div>
            <div className="timeline-desc">{desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
