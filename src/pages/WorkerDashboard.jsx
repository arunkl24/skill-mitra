import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BottomNav } from '../components/Shared';
import { TrustScoreRing, TrustBadge } from '../components/TrustScore';
import { getTrustTier, getStatusInfo } from '../data/demoData';
import { MapPin, ChevronRight, TrendingUp } from 'lucide-react';

export default function WorkerDashboard() {
  const { workers, jobs, t, role, acceptJobOffer, rejectJobOffer } = useApp();
  const navigate = useNavigate();
  const worker = workers[0]; // Current logged-in worker
  const tier = getTrustTier(worker.trustScore);
  const nearbyJobs = jobs.filter(j => j.status === 'open').slice(0, 3);
  const topWorkers = [...workers].sort((a, b) => b.trustScore - a.trustScore).slice(0, 3);
  const pendingOffers = jobs.filter(j => j.status === 'pending_worker_approval' && j.selectedWorker === worker.id);

  return (
    <div className="app-shell">
      <div className="app-content">
        {/* Header */}
        <div style={{ padding: 'var(--space-xl) var(--space-xl) 0' }}>
          <div className="animate-fade-in-up" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2xl)' }}>
            <div>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', marginBottom: 2 }}>{t('good_morning')},</p>
              <h2>{worker.name.split(' ')[0]}! 👋</h2>
            </div>
            <div style={{
              width: 44, height: 44, borderRadius: 'var(--radius-full)',
              background: 'var(--surface-dim)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '1.5rem', position: 'relative',
            }}>
              {worker.avatar}
              <div style={{
                position: 'absolute', bottom: -1, right: -1, width: 14, height: 14,
                borderRadius: '50%', background: 'var(--trust-high)', border: '2.5px solid white',
              }} />
            </div>
          </div>

          {role === 'worker' && (
            <>
              {/* Trust Score Hero */}
              <div className="card animate-scale-in" style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                padding: 'var(--space-3xl) var(--space-xl)',
                background: 'linear-gradient(180deg, var(--surface) 0%, var(--primary-50) 100%)',
                marginBottom: 'var(--space-xl)',
                position: 'relative', overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute', top: -30, right: -30, width: 100, height: 100,
                  borderRadius: '50%', background: 'rgba(13, 148, 136, 0.05)',
                }} />
                <TrustScoreRing score={worker.trustScore} size="xl" />
                <div style={{ marginTop: 'var(--space-md)', textAlign: 'center' }}>
                  <TrustBadge score={worker.trustScore} />
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: 'var(--space-sm)' }}>
                    Top 15% in Koramangala
                  </p>
                </div>
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: 'var(--space-lg)' }}
                  onClick={() => navigate('/profile')}
                >
                  {t('view_breakdown')} <ChevronRight size={14} />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Quick Stats & Features */}
        <div style={{ padding: '0 var(--space-xl)' }}>
          {role === 'worker' && (
            <>
              <div className="animate-fade-in-up stagger-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-2xl)' }}>
                <div className="card" style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
                  <p style={{ fontSize: '0.625rem', color: 'var(--text-tertiary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>{t('today')}</p>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', color: 'var(--trust-high)' }}>
                    ₹{worker.todayEarnings.toLocaleString()}
                  </p>
                </div>
                <div className="card" style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
                  <p style={{ fontSize: '0.625rem', color: 'var(--text-tertiary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>{t('jobs')}</p>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-primary)' }}>
                    {worker.totalJobs}
                  </p>
                </div>
                <div className="card" style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
                  <p style={{ fontSize: '0.625rem', color: 'var(--text-tertiary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>{t('rating')}</p>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', color: 'var(--amber)' }}>
                    {worker.ratings.average} ⭐
                  </p>
                </div>
              </div>

              {/* AI Skill Assessment Banner */}
              <div className="card animate-fade-in-up stagger-2" style={{
                background: 'linear-gradient(135deg, var(--indigo), var(--indigo-light))',
                marginBottom: 'var(--space-2xl)', padding: 'var(--space-lg)', cursor: 'pointer',
                border: 'none', position: 'relative', overflow: 'hidden'
              }} onClick={() => navigate('/ai-assessment')}>
                <div style={{ position: 'absolute', right: -20, top: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}>
                  <div>
                    <span className="chip" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: '0.625rem', marginBottom: 'var(--space-sm)' }}>NEW FEATURE</span>
                    <h3 style={{ color: 'white', fontSize: '1.125rem', marginBottom: 4 }}>AI Video Assessment</h3>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem', maxWidth: '80%' }}>Prove your skills on camera to boost your Trust Score.</p>
                  </div>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%', background: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <ChevronRight size={20} color="var(--indigo)" />
                  </div>
                </div>
              </div>

              {/* Monthly Earnings */}
              <div className="card animate-fade-in-up stagger-3" style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-lg)',
                marginBottom: 'var(--space-2xl)', padding: 'var(--space-lg)',
                background: 'linear-gradient(135deg, var(--primary), var(--primary-container))',
              }}>
                <TrendingUp size={24} color="white" />
                <div>
                  <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)' }}>{t('this_month')}</p>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', color: 'white' }}>
                    ₹{worker.monthEarnings.toLocaleString()}
                  </p>
                </div>
                <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'rgba(255,255,255,0.9)', fontWeight: 600 }}>
                  📈 +12%
                </span>
              </div>

              {/* Job Offers (Pending Approval) */}
              {pendingOffers.map(j => (
                <div key={j.id} className="card animate-scale-in" style={{
                  background: 'linear-gradient(135deg, var(--amber), #b45309)',
                  marginBottom: 'var(--space-xl)',
                  border: '2px solid rgba(255,255,255,0.2)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span className="chip" style={{ background: 'white', color: 'var(--amber)', fontSize: '0.625rem', marginBottom: 'var(--space-xs)', fontWeight: 700 }}>NEW JOB OFFER</span>
                      <h3 style={{ color: 'white', fontSize: '1.125rem' }}>{j.title}</h3>
                      <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.75rem', marginTop: 4 }}>From: {j.customer}</p>
                      <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem' }}>📍 {j.location}</p>
                    </div>
                    <div style={{ 
                      width: 48, height: 48, borderRadius: 'var(--radius-md)', 
                      background: 'rgba(255,255,255,0.2)', display: 'flex', 
                      alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' 
                    }}>
                      {j.categoryIcon}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-lg)' }}>
                    <button 
                      className="btn flex-1" 
                      style={{ background: 'white', color: 'var(--amber)', border: 'none', fontWeight: 700 }}
                      onClick={() => acceptJobOffer(j.id)}
                    >
                      Accept
                    </button>
                    <button 
                      className="btn flex-1" 
                      style={{ background: 'rgba(0,0,0,0.2)', color: 'white', border: 'none', fontWeight: 700 }}
                      onClick={() => rejectJobOffer(j.id)}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}

              {/* Active Job Alert */}
              {jobs.filter(j => j.status === 'in_progress').map(j => (
                <div key={j.id} className="card animate-scale-in" style={{
                  background: 'linear-gradient(135deg, var(--primary), #065F46)',
                  marginBottom: 'var(--space-xl)',
                  cursor: 'pointer',
                  border: '2px solid var(--primary-light)'
                }} onClick={() => navigate(`/job-tracking/${j.id}`)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span className="chip chip-amber" style={{ fontSize: '0.625rem', marginBottom: 'var(--space-xs)' }}>{t('ongoing_job')}</span>
                      <h3 style={{ color: 'white', fontSize: '1.125rem' }}>{j.title}</h3>
                      <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem' }}>📍 {j.location}</p>
                    </div>
                    <div style={{ 
                      width: 48, height: 48, borderRadius: 'var(--radius-md)', 
                      background: 'rgba(255,255,255,0.2)', display: 'flex', 
                      alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' 
                    }}>
                      {j.categoryIcon}
                    </div>
                  </div>
                  <button className="btn btn-block btn-sm" style={{ marginTop: 'var(--space-lg)', background: 'white', color: 'var(--primary)', border: 'none', fontWeight: 700 }}>
                    {t('view_tracking')} →
                  </button>
                </div>
              ))}
            </>
          )}

          {/* Nearby Jobs / Hire Workers */}
          <div className="section animate-fade-in-up stagger-3">
            <div className="section-header">
              <h3>{role === 'employer' ? 'Hire Workers Near You' : t('nearby_jobs')}</h3>
              <button onClick={() => navigate('/jobs')}>{t('see_all')}</button>
            </div>
            {role === 'employer' ? (
              topWorkers.map(w => (
                <div key={w.id} className="card" style={{ marginBottom: 'var(--space-md)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }} onClick={() => navigate(`/worker-profile/${w.id}`)}>
                  <div style={{ fontSize: '2.5rem', flexShrink: 0, width: 60, height: 60, borderRadius: '50%', background: 'var(--surface-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {w.avatar}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h4 style={{ fontSize: '0.9375rem', marginBottom: 2 }}>{w.name}</h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--amber)' }}>⭐ {w.ratings.average}</span>
                        <TrustScoreRing score={w.trustScore} size="sm" />
                      </div>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: 500, marginBottom: 4 }}>{w.primarySkill}</p>
                    <p style={{ fontSize: '0.6875rem', display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-secondary)' }}>
                      <MapPin size={12} /> {w.location}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              nearbyJobs.map(job => (
                <div key={job.id} className="card" style={{ marginBottom: 'var(--space-md)', cursor: 'pointer' }} onClick={() => navigate(`/job/${job.id}`)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-sm)' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 4 }}>
                        <span>{job.categoryIcon}</span>
                        <h4 style={{ fontSize: '0.875rem' }}>{job.title}</h4>
                      </div>
                      <p style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <MapPin size={12} /> {job.location} • {job.distance}
                      </p>
                    </div>
                    <span className={`chip ${job.urgent ? 'chip-red' : 'chip-green'}`} style={{ fontSize: '0.6875rem' }}>
                      {job.urgent ? '🔴 Urgent' : 'Open'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-md)' }}>
                    <span style={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                      💰 ₹{job.budget.min.toLocaleString()} - ₹{job.budget.max.toLocaleString()}
                    </span>
                    <button className="btn btn-primary btn-sm" onClick={(e) => { e.stopPropagation(); }}>
                      {t('apply')}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
