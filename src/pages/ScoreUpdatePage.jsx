import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TrustScoreRing, TrustBadge } from '../components/TrustScore';
import { getTrustTier } from '../data/demoData';
import { ArrowUp, Share2, Trophy } from 'lucide-react';

export default function ScoreUpdatePage() {
  const { id } = useParams();
  const { workers } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const worker = workers.find(w => w.id === id) || workers[0];
  const oldScore = location.state?.oldScore || worker.trustScore - 1;
  const newScore = worker.trustScore;
  const diff = newScore - oldScore;

  const [displayScore, setDisplayScore] = useState(oldScore);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowConfetti(true), 300);
    const timer2 = setTimeout(() => setDisplayScore(newScore), 800);
    return () => { clearTimeout(timer1); clearTimeout(timer2); };
  }, [newScore]);

  const confettiColors = ['var(--primary)', 'var(--amber)', 'var(--trust-high)', 'var(--indigo)', '#EC4899'];

  return (
    <div className="app-shell">
      <div className="app-content" style={{
        padding: 'var(--space-xl)',
        background: 'linear-gradient(180deg, var(--primary-50) 0%, var(--bg) 30%)',
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Confetti */}
        {showConfetti && (
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 200, pointerEvents: 'none', overflow: 'hidden' }}>
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} style={{
                position: 'absolute',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 50}%`,
                width: `${6 + Math.random() * 8}px`,
                height: `${6 + Math.random() * 8}px`,
                borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                background: confettiColors[Math.floor(Math.random() * confettiColors.length)],
                animation: `confetti ${1 + Math.random() * 2}s ease-out ${Math.random() * 0.5}s forwards`,
                opacity: 0.8,
              }} />
            ))}
          </div>
        )}

        {/* Header */}
        <div className="animate-scale-in" style={{ textAlign: 'center', paddingTop: 'var(--space-3xl)', marginBottom: 'var(--space-3xl)' }}>
          <h1 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-sm)' }}>Trust Score Updated! 🎉</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Great job, {worker.name.split(' ')[0]}!</p>
        </div>

        {/* Score Animation */}
        <div className="animate-scale-in" style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          marginBottom: 'var(--space-3xl)', position: 'relative',
        }}>
          <div style={{ position: 'relative' }} className="animate-glow" >
            <TrustScoreRing score={displayScore} size="xl" />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginTop: 'var(--space-lg)' }}>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600,
              color: 'var(--text-tertiary)', textDecoration: 'line-through',
            }}>
              {oldScore}
            </span>
            <ArrowUp size={20} color="var(--trust-high)" />
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700,
              color: 'var(--trust-high)',
            }}>
              {newScore}
            </span>
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-sm)', marginTop: 'var(--space-md)' }}>
            <TrustBadge score={newScore} />
            <span className="chip chip-green" style={{ fontWeight: 700 }}>+{diff} point{diff !== 1 ? 's' : ''} ⬆️</span>
          </div>
        </div>

        {/* Breakdown */}
        <div className="card animate-fade-in-up stagger-1" style={{ marginBottom: 'var(--space-xl)' }}>
          <h4 style={{ marginBottom: 'var(--space-md)' }}>Score Update Breakdown</h4>
          <p style={{ fontSize: '0.8125rem', color: 'var(--primary)', fontWeight: 600, marginBottom: 'var(--space-lg)' }}>
            New 5-star rating from Priya M. ⭐
          </p>
          {[
            { label: '⭐ Ratings', before: '4.78', after: worker.ratings.average.toFixed(2), points: '+0.5', up: true },
            { label: '✅ Completion', before: '95%', after: `${worker.completionRate}%`, points: '+0.2', up: true },
            { label: '⏰ On-Time', before: '72%', after: `${worker.onTimeRate}%`, points: '+0.3', up: true },
            { label: '🎓 Certifications', before: 'No change', after: 'No change', points: '0', up: false },
          ].map((f, i) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: 'var(--space-md) 0',
              borderBottom: i < 3 ? '1px solid var(--outline-variant)' : 'none',
            }}>
              <span style={{ fontSize: '0.8125rem', fontWeight: 500 }}>{f.label}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{f.before}</span>
                {f.up && <span style={{ color: 'var(--trust-high)' }}>→</span>}
                {f.up && <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--trust-high)' }}>{f.after}</span>}
                <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: f.up ? 'var(--trust-high)' : 'var(--text-tertiary)' }}>
                  ({f.points})
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Milestone */}
        <div className="card animate-fade-in-up stagger-2" style={{ marginBottom: 'var(--space-xl)', border: '1.5px solid var(--amber-light)', background: 'var(--amber-50)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-md)' }}>
            <Trophy size={20} color="var(--amber-dark)" />
            <h4 style={{ color: 'var(--amber-dark)' }}>Next Milestone: Trust Score 95 🏆</h4>
          </div>
          <div className="progress-bar" style={{ marginBottom: 'var(--space-sm)' }}>
            <div className="progress-fill amber" style={{ width: `${(newScore / 95) * 100}%` }} />
          </div>
          <p style={{ fontSize: '0.8125rem', color: 'var(--amber-dark)' }}>
            {95 - newScore} more point{95 - newScore !== 1 ? 's' : ''} to unlock Gold Skill Worker badge!
          </p>
        </div>

        {/* Earnings */}
        <div className="card animate-fade-in-up stagger-3" style={{ marginBottom: 'var(--space-xl)' }}>
          <h4 style={{ marginBottom: 'var(--space-md)' }}>💰 Earnings</h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>This Job</span>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>₹950</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>This Month</span>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>₹{worker.monthEarnings.toLocaleString()}</span>
          </div>
          <p style={{ fontSize: '0.8125rem', color: 'var(--trust-high)', fontWeight: 600 }}>📈 You earned 12% more than last month!</p>
        </div>

        {/* Review */}
        <div className="card animate-fade-in-up stagger-4" style={{ marginBottom: 'var(--space-2xl)' }}>
          <div style={{ display: 'flex', gap: 2, marginBottom: 'var(--space-sm)' }}>
            {[1,2,3,4,5].map(i => (
              <span key={i} style={{ color: 'var(--amber)', fontSize: '1rem' }}>⭐</span>
            ))}
          </div>
          <p style={{ fontSize: '0.875rem', fontStyle: 'italic', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            "Very professional work. Fixed everything quickly and cleaned up after. Highly recommend!"
          </p>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: 'var(--space-sm)' }}>— Priya M.</p>
        </div>

        {/* Actions */}
        <button className="btn btn-primary btn-block" onClick={() => navigate('/worker')} style={{ marginBottom: 'var(--space-md)' }}>
          Back to Dashboard
        </button>
        <button className="btn btn-secondary btn-block">
          <Share2 size={16} /> Share Your Achievement
        </button>
      </div>
    </div>
  );
}
