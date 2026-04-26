import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BottomNav } from '../components/Shared';
import { TrustScoreRing } from '../components/TrustScore';
import { serviceCategories, getStatusInfo } from '../data/demoData';
import { MapPin, Search, ChevronRight, Plus } from 'lucide-react';

export default function CustomerDashboard() {
  const { workers, jobs } = useApp();
  const navigate = useNavigate();
  const activeJobs = jobs.filter(j => j.status === 'in_progress' || j.status === 'worker_selected');
  const topWorkers = [...workers].sort((a, b) => b.trustScore - a.trustScore).slice(0, 4);

  return (
    <div className="app-shell">
      <div className="app-content">
        <div style={{ padding: 'var(--space-xl)' }}>
          {/* Header */}
          <div className="animate-fade-in-up" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2xl)' }}>
            <div>
              <h2>Hi Priya! 👋</h2>
              <p style={{ fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-secondary)' }}>
                <MapPin size={14} /> Indiranagar, Bengaluru
              </p>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-full)', background: 'var(--surface-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
              👩
            </div>
          </div>

          {/* Search */}
          <div className="animate-fade-in-up stagger-1" style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
            padding: 'var(--space-md) var(--space-lg)', borderRadius: 'var(--radius-lg)',
            background: 'var(--surface)', boxShadow: 'var(--shadow-md)',
            marginBottom: 'var(--space-2xl)', cursor: 'pointer',
          }}>
            <Search size={20} color="var(--text-tertiary)" />
            <p style={{ color: 'var(--text-tertiary)', fontSize: '0.9375rem' }}>What do you need help with?</p>
          </div>

          {/* Categories */}
          <div className="section animate-fade-in-up stagger-2">
            <div className="section-header">
              <h3>Services</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)' }}>
              {serviceCategories.map(cat => (
                <div key={cat.id} className="card" style={{
                  textAlign: 'center', padding: 'var(--space-lg) var(--space-md)',
                  cursor: 'pointer',
                }} onClick={() => navigate('/jobs')}>
                  <div style={{ fontSize: '1.75rem', marginBottom: 'var(--space-sm)' }}>{cat.icon}</div>
                  <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>{cat.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Post Job Banner */}
          <div className="card animate-fade-in-up stagger-3" style={{
            background: 'linear-gradient(135deg, var(--primary), var(--primary-container))',
            cursor: 'pointer', marginBottom: 'var(--space-2xl)',
          }} onClick={() => navigate('/post-job')}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ color: 'white', marginBottom: 4 }}>Post a New Job</h3>
                <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.8125rem' }}>Get trusted skill workers in minutes</p>
              </div>
              <div style={{
                width: 44, height: 44, borderRadius: 'var(--radius-full)',
                background: 'rgba(255,255,255,0.2)', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Plus size={24} color="white" />
              </div>
            </div>
          </div>



          {/* Top Workers */}
          <div className="section animate-fade-in-up stagger-5">
            <div className="section-header">
              <h3>Top Skill Workers Near You</h3>
              <button onClick={() => navigate('/jobs')}>See All</button>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-md)', overflowX: 'auto', paddingBottom: 'var(--space-sm)', scrollbarWidth: 'none' }}>
              {topWorkers.map(w => (
                <div key={w.id} className="card" style={{
                  minWidth: 150, flex: '0 0 auto', textAlign: 'center',
                  padding: 'var(--space-lg)', cursor: 'pointer',
                }} onClick={() => navigate(`/worker-profile/${w.id}`)}>
                  <div style={{ fontSize: '2rem', marginBottom: 'var(--space-sm)' }}>{w.avatar}</div>
                  <TrustScoreRing score={w.trustScore} size="sm" />
                  <h4 style={{ fontSize: '0.8125rem', marginTop: 'var(--space-sm)' }}>{w.name}</h4>
                  <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>{w.primarySkill}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--amber)', fontWeight: 600, marginTop: 4 }}>⭐ {w.ratings.average}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
