export function Supplements() {
  const supps = [
    { name: 'Vitamin D3', dose: 'As per label', when: 'Morning with breakfast', tag: 'morning', tagClass: 'badge-amber', note: 'Fat-soluble — take with a meal that contains some fat.' },
    { name: 'Multivitamin', dose: 'As per label', when: 'With lunch', tag: 'midday', tagClass: 'badge-green', note: 'Take with food to avoid an upset stomach.' },
    { name: 'Fish Oil', dose: '1–2 capsules', when: 'With lunch', tag: 'midday', tagClass: 'badge-green', note: 'An easy way to add omega-3 if you rarely eat oily fish.' },
    { name: 'Protein Powder', dose: '1–2 scoops/day', when: 'Breakfast or after training', tag: 'workout', tagClass: 'badge-red', note: 'Fills protein gaps. Most protein should still come from whole food.' },
    { name: 'Creatine', dose: '3–5g daily', when: 'Any fixed time', tag: 'workout', tagClass: 'badge-red', note: 'Timing does not matter — consistency does. Take it on rest days too.' },
    { name: 'Magnesium', dose: 'As per label', when: 'Evening', tag: 'night', tagClass: 'badge-blue', note: 'Many people take it in the evening. Check with a doctor if you take other medication.' },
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

export default Supplements;
