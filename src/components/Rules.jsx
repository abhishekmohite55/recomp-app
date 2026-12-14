export default function Rules() {
  const rules = [
    { type: 'no', text: '<strong>No dirty bulk.</strong> Slow, steady fat loss keeps the muscle you build. Eating everything in sight undoes it.' },
    { type: 'no', text: '<strong>No fried food or packaged snacks.</strong> They make it hard to stay in a deficit while hitting protein.' },
    { type: 'no', text: '<strong>No sugary drinks.</strong> Water, black coffee or tea. Fruit is fine inside the meal plan.' },
    { type: 'no', text: '<strong>Limit alcohol.</strong> It hurts sleep and recovery and adds calories with no protein.' },
    { type: 'no', text: '<strong>No meal skipping.</strong> Spread protein across the day to support muscle growth.' },
    { type: 'no', text: '<strong>No stagnant weights.</strong> Add a rep or a little weight each week. Progressive overload drives growth.' },
    { type: 'yes', text: '<strong>Warm up every session.</strong> 5–10 minutes of light cardio plus lighter sets of the first lift.' },
    { type: 'yes', text: '<strong>Use good form over heavy weight.</strong> Stop any exercise that causes sharp pain.' },
    { type: 'yes', text: '<strong>Retest body composition every 6–8 weeks.</strong> Make changes based on data, not guesswork.' },
    { type: 'yes', text: '<strong>Sleep 7–9 hours.</strong> Muscle is built during recovery, not in the gym.' },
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
