import { getTrustTier } from '../data/demoData';

export function TrustScoreRing({ score, size = 'lg', showLabel = true, animate = true }) {
  const tier = getTrustTier(score);
  const sizes = {
    xl: { dim: 140, stroke: 8, r: 62 },
    lg: { dim: 100, stroke: 6, r: 44 },
    md: { dim: 64, stroke: 5, r: 27 },
    sm: { dim: 40, stroke: 4, r: 16 },
  };
  const s = sizes[size] || sizes.lg;
  const circumference = 2 * Math.PI * s.r;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className={`trust-ring trust-ring-${size}`} style={{ width: s.dim, height: s.dim }}>
      <svg width={s.dim} height={s.dim} viewBox={`0 0 ${s.dim} ${s.dim}`}>
        <circle className="ring-bg" cx={s.dim / 2} cy={s.dim / 2} r={s.r} />
        <circle
          className="ring-progress"
          cx={s.dim / 2}
          cy={s.dim / 2}
          r={s.r}
          stroke={tier.color}
          strokeDasharray={circumference}
          strokeDashoffset={animate ? offset : circumference}
          style={animate ? { transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)' } : {}}
        />
      </svg>
      <div className="ring-score">
        <span className="score-number" style={{ color: tier.color }}>{score}</span>
        {size !== 'sm' && <span className="score-suffix">/100</span>}
      </div>
    </div>
  );
}

export function TrustBadge({ score }) {
  const tier = getTrustTier(score);
  return (
    <span className={`chip ${tier.chipClass}`}>
      ⭐ {tier.label}
    </span>
  );
}

export function TrustBreakdown({ worker }) {
  const factors = [
    { label: 'Ratings', weight: '40%', icon: '⭐', value: `${worker.ratings.average}/5.0`, pct: (worker.ratings.average / 5) * 100, color: '' },
    { label: 'Completion', weight: '30%', icon: '✅', value: `${worker.completionRate}%`, pct: worker.completionRate, color: 'green' },
    { label: 'On-Time', weight: '20%', icon: '⏰', value: `${worker.onTimeRate}%`, pct: worker.onTimeRate, color: worker.onTimeRate >= 75 ? 'green' : 'amber' },
    { label: 'Certifications', weight: '10%', icon: '🎓', value: `${worker.certifications.earned}/${worker.certifications.total}`, pct: (worker.certifications.earned / worker.certifications.total) * 100, color: 'indigo' },
  ];

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <h4>Score Breakdown</h4>
      {factors.map((f, i) => (
        <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              {f.icon} {f.label} ({f.weight})
            </span>
            <span style={{ fontSize: '0.8125rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
              {f.value}
            </span>
          </div>
          <div className="progress-bar">
            <div className={`progress-fill ${f.color}`} style={{ width: `${f.pct}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
