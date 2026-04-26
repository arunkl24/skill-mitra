import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TopBar, StarRating } from '../components/Shared';
import { TrustScoreRing, TrustBadge, TrustBreakdown } from '../components/TrustScore';
import { MapPin, Calendar, Phone, MessageCircle, Award, Camera, ShieldCheck } from 'lucide-react';

export default function WorkerProfilePage() {
  const { id } = useParams();
  const { workers, role, workProofs, jobs, directHireWorker } = useApp();
  const navigate = useNavigate();
  const worker = workers.find(w => w.id === id) || workers[0];
  const isOwnProfile = !id || id === workers[0].id;

  // Combine new live proofs with past proofs
  const workerJobs = jobs.filter(j => j.workerId === worker.id);
  const newProofs = workerJobs.flatMap(j => (workProofs[j.id] || []).map(p => ({
    id: `proof-${p.timestamp}`,
    image: p.image,
    loc: p.location ? `${p.location.lat.toFixed(3)}, ${p.location.lng.toFixed(3)}` : 'Unknown',
    date: new Date(p.timestamp).toLocaleDateString('en-IN')
  })));
  
  const allProofs = [...newProofs, ...(worker.pastProofs || [])];

  return (
    <div className="app-shell">
      <TopBar title={isOwnProfile ? 'My Profile' : 'Skill Worker Profile'} />
      <div className="app-content" style={{ padding: 'var(--space-xl)' }}>
        {/* Profile Header */}
        <div className="animate-fade-in-up" style={{ display: 'flex', gap: 'var(--space-lg)', alignItems: 'center', marginBottom: 'var(--space-2xl)' }}>
          <div style={{ position: 'relative' }}>
            <div style={{
              width: 72, height: 72, borderRadius: 'var(--radius-full)',
              background: 'var(--surface-dim)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '2.25rem',
            }}>
              {worker.avatar}
            </div>
            {worker.online && (
              <div style={{ position: 'absolute', bottom: 2, right: 2, width: 16, height: 16, borderRadius: '50%', background: 'var(--trust-high)', border: '3px solid white' }} />
            )}
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ marginBottom: 4 }}>{worker.name}</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)', marginBottom: 'var(--space-xs)' }}>
              {worker.skills.map(s => (
                <span key={s} className="chip chip-teal" style={{ fontSize: '0.6875rem' }}>{s}</span>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <MapPin size={12} /> {worker.location}
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Calendar size={12} /> Joined {worker.joinedDate}
            </p>
          </div>
        </div>

        {/* Trust Score Hero */}
        <div className="card animate-scale-in" style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          padding: 'var(--space-3xl)', marginBottom: 'var(--space-xl)',
          background: 'linear-gradient(180deg, var(--surface) 0%, var(--primary-50) 100%)',
        }}>
          <TrustScoreRing score={worker.trustScore} size="xl" />
          <div style={{ marginTop: 'var(--space-md)', textAlign: 'center' }}>
            <TrustBadge score={worker.trustScore} />
          </div>
        </div>

        {/* Trust Breakdown */}
        <div className="animate-fade-in-up stagger-1" style={{ marginBottom: 'var(--space-xl)' }}>
          <TrustBreakdown worker={worker} />
        </div>

        {/* Stats */}
        <div className="animate-fade-in-up stagger-2" style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)',
          marginBottom: 'var(--space-xl)',
        }}>
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem' }}>{worker.totalJobs}</p>
            <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>Jobs Done</p>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', color: 'var(--amber)' }}>{worker.ratings.average} ⭐</p>
            <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>Rating</p>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', color: 'var(--trust-high)' }}>₹{(worker.totalEarnings / 1000).toFixed(0)}K</p>
            <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>Earned</p>
          </div>
        </div>

        {/* Phone Number Display */}
        <div className="card animate-fade-in-up stagger-3" style={{ marginBottom: 'var(--space-xl)', display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--primary-50)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Phone size={20} color="var(--primary)" />
          </div>
          <div>
            <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>{useApp().t('phone_number')}</p>
            <p style={{ fontWeight: 600 }}>{worker.phone}</p>
          </div>
        </div>

        {/* Badges */}
        <div className="section animate-fade-in-up stagger-3">
          <div className="section-header">
            <h3><Award size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Verified Skills</h3>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
            {worker.badges.filter(b => b.earned).map(b => (
              <span key={b.name} className="chip chip-amber" style={{ fontSize: '0.75rem' }}>
                {b.icon} {b.name} ✅
              </span>
            ))}
          </div>
        </div>

        {/* Work Portfolio / Proofs */}
        <div className="section animate-fade-in-up stagger-3">
          <div className="section-header">
            <h3><Camera size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Experience Proofs ({allProofs.length})</h3>
          </div>
          {allProofs.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {allProofs.map((p, i) => (
                <div key={p.id} style={{ borderRadius: '12px', overflow: 'hidden', position: 'relative', boxShadow: 'var(--shadow-sm)' }}>
                  <img src={p.image} alt="Work Proof" style={{ width: '100%', height: '120px', objectFit: 'cover', display: 'block' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', padding: '16px 8px 8px 8px', color: 'white' }}>
                    <p style={{ fontSize: '0.6875rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 2 }}>
                      <MapPin size={10} /> {p.loc}
                    </p>
                    <p style={{ fontSize: '0.55rem', opacity: 0.9, marginTop: 2 }}>{p.date}</p>
                  </div>
                  <div style={{ position: 'absolute', top: 6, right: 6, background: 'var(--trust-high)', color: 'white', fontSize: '0.55rem', padding: '2px 6px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: 2, fontWeight: 700, boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
                    <ShieldCheck size={10} /> Verified
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', background: 'var(--surface-dim)', padding: 'var(--space-md)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
              No verified work proofs available yet.
            </p>
          )}
        </div>

        {/* Reviews */}
        <div className="section animate-fade-in-up stagger-4">
          <div className="section-header">
            <h3>Reviews ({worker.ratings.count})</h3>
          </div>
          {worker.reviews.map(r => (
            <div key={r.id} className="card" style={{ marginBottom: 'var(--space-md)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-sm)' }}>
                <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{r.reviewer}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{r.date}</span>
              </div>
              <StarRating rating={r.rating} readonly size="sm" />
              <p style={{ fontSize: '0.8125rem', marginTop: 'var(--space-sm)', lineHeight: 1.5 }}>{r.text}</p>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        {(role === 'customer' || role === 'employer') && !isOwnProfile && (
          <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-xl)', position: 'sticky', bottom: 'var(--space-xl)', zIndex: 10 }}>
            <button 
              className="btn btn-secondary btn-sm flex-1"
              onClick={() => window.location.href = `tel:${worker.phone}`}
            >
              <Phone size={16} /> {useApp().t('call')}
            </button>
            <button 
              className="btn btn-primary btn-sm flex-1"
              onClick={() => {
                directHireWorker(worker.id);
                alert('Hire request sent! The worker will review your offer.');
                navigate('/customer');
              }}
            >
              <Briefcase size={16} /> Hire Worker
            </button>
            <button 
              className="btn btn-primary flex-1" 
              onClick={() => navigate('/post-job')}
              style={{ flex: 1.5 }}
            >
              {useApp().t('book_worker')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
