function ProgBar({ name, val, label, width, color, badge, badgeClass }) {
  return (
    <div className="prog-row">
      <div className="prog-header">
        <span className="prog-name">{name}</span>
        <span className="prog-right">
          {val} <span className={`badge ${badgeClass}`}>{badge}</span>
        </span>
      </div>
      <div className="prog-track">
        <div className="prog-fill" style={{ width, background: color }} />
      </div>
    </div>
  );
}

export default function Snapshot() {
  return (
    <div>
      <div className="sec-title">Body Snapshot</div>
      <div className="sec-sub">InBody260 analysis — 01 April 2026</div>

      <div className="stat-grid">
        <div className="stat-cell"><div className="stat-val red">22.2</div><div className="stat-lbl">Fat mass kg</div></div>
        <div className="stat-cell"><div className="stat-val">40.0</div><div className="stat-lbl">Muscle mass kg</div></div>
        <div className="stat-cell"><div className="stat-val red">24%</div><div className="stat-lbl">Body fat %</div></div>
        <div className="stat-cell"><div className="stat-val amber">10</div><div className="stat-lbl">Visceral fat</div></div>
        <div className="stat-cell"><div className="stat-val">1888</div><div className="stat-lbl">BMR kcal</div></div>
        <div className="stat-cell"><div className="stat-val amber">75</div><div className="stat-lbl">InBody score</div></div>
      </div>

      <div className="grid2">
        <div className="card">
          <div className="card-label">Segmental fat distribution</div>
          <ProgBar name="Trunk" val="12.7 kg" width="88%" color="var(--red)" badge="Over" badgeClass="badge-red" />
          <ProgBar name="Left arm" val="1.3 kg" width="62%" color="var(--amber)" badge="Over" badgeClass="badge-amber" />
          <ProgBar name="Right arm" val="1.2 kg" width="58%" color="var(--amber)" badge="Over" badgeClass="badge-amber" />
          <ProgBar name="Right leg" val="2.9 kg" width="38%" color="var(--green)" badge="Normal" badgeClass="badge-green" />
          <ProgBar name="Left leg" val="2.8 kg" width="36%" color="var(--green)" badge="Normal" badgeClass="badge-green" />
        </div>
        <div className="card">
          <div className="card-label">Segmental lean mass</div>
          <ProgBar name="Trunk" val="31.9 kg" width="72%" color="#6b9ef5" badge="Normal" badgeClass="badge-blue" />
          <ProgBar name="Right leg" val="10.95 kg" width="55%" color="#6b9ef5" badge="Weak" badgeClass="badge-amber" />
          <ProgBar name="Left leg" val="10.82 kg" width="53%" color="#6b9ef5" badge="Weak" badgeClass="badge-amber" />
          <ProgBar name="Right arm" val="4.25 kg" width="35%" color="#6b9ef5" badge="Low" badgeClass="badge-amber" />
          <ProgBar name="Left arm" val="4.15 kg" width="33%" color="#6b9ef5" badge="Low" badgeClass="badge-amber" />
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
              ['Body fat %','24%','15–17%','−7–9%'],
              ['Muscle mass','40.0 kg','43–45 kg','+3–5 kg'],
              ['Visceral fat','Level 10','Level 6–7','−3–4 lvls'],
              ['InBody score','75','83–87','+8–12 pts'],
              ['WHR','1.01','< 0.90','−0.11+'],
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
