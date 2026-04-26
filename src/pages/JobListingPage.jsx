import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TopBar, BottomNav } from '../components/Shared';
import { TrustScoreRing } from '../components/TrustScore';
import { getStatusInfo } from '../data/demoData';
import { MapPin, Filter } from 'lucide-react';

export default function JobListingPage() {
  const { jobs, workers, role, applyToJob, t } = useApp();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Nearby', '⚡ Electrical', '🔧 Plumbing', '🧹 Cleaning', '🎨 Painting'];
  const categoryMap = { '⚡ Electrical': 'Electrician', '🔧 Plumbing': 'Plumber', '🧹 Cleaning': 'Cleaner', '🎨 Painting': 'Painter' };

  const filteredJobs = jobs.filter(j => {
    if (role === 'worker' && j.status !== 'open') return false;
    if (filter === 'All' || filter === 'Nearby') return true;
    return j.category === categoryMap[filter];
  });

  const handleApply = (jobId) => {
    applyToJob(jobId, 'w1');
  };

  return (
    <div className="app-shell">
      <TopBar title={role === 'worker' ? t('jobs') : t('active_jobs')} showBack={false} />
      <div className="app-content" style={{ padding: 'var(--space-xl)' }}>
        {/* Filters */}
        <div style={{ display: 'flex', gap: 'var(--space-sm)', overflowX: 'auto', marginBottom: 'var(--space-xl)', paddingBottom: 4, scrollbarWidth: 'none' }}>
          {filters.map(f => (
            <button
              key={f}
              className={`chip ${filter === f ? 'chip-teal' : 'chip-grey'}`}
              style={{ cursor: 'pointer', border: 'none', whiteSpace: 'nowrap', transition: 'var(--transition-fast)' }}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: 'var(--space-lg)' }}>
          Sorted by: Distance • {filteredJobs.length} jobs
        </p>

        {/* Job Cards */}
        {filteredJobs.map((job, i) => {
          const status = getStatusInfo(job.status);
          const selectedWorker = job.selectedWorker ? workers.find(w => w.id === job.selectedWorker) : null;
          return (
            <div
              key={job.id}
              className="card animate-fade-in-up"
              style={{ marginBottom: 'var(--space-md)', cursor: 'pointer', animationDelay: `${i * 0.05}s` }}
              onClick={() => navigate(role === 'customer' ? `/job-details/${job.id}` : `/job/${job.id}`)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-sm)' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 4 }}>
                    <span style={{ fontSize: '1.125rem' }}>{job.categoryIcon}</span>
                    <h4 style={{ fontSize: '0.9375rem' }}>{job.title}</h4>
                  </div>
                  {role === 'worker' && (
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{job.customerName}</p>
                  )}
                </div>
                <span className={`chip ${job.urgent ? 'chip-red' : status.chipClass}`} style={{ fontSize: '0.6875rem' }}>
                  {job.urgent ? '🔴 Urgent' : status.label}
                </span>
              </div>

              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 'var(--space-sm)' }}>
                <MapPin size={14} /> {job.location} {role === 'worker' && `• ${job.distance}`}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)' }}>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600 }}>💰 ₹{job.budget.min.toLocaleString()} - ₹{job.budget.max.toLocaleString()}</span>
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>📅 {job.date}, {job.time}</span>
              </div>

              {selectedWorker && role === 'customer' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginTop: 'var(--space-md)', paddingTop: 'var(--space-md)', borderTop: '1px solid var(--outline-variant)' }}>
                  <span>{selectedWorker.avatar}</span>
                  <span style={{ fontSize: '0.8125rem', fontWeight: 500 }}>{selectedWorker.name}</span>
                  <TrustScoreRing score={selectedWorker.trustScore} size="sm" />
                </div>
              )}

              {role === 'worker' && job.status === 'open' && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-md)' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                    {job.applicants.length} applicant{job.applicants.length !== 1 ? 's' : ''}
                  </span>
                  <button className="btn btn-primary btn-sm" onClick={(e) => { e.stopPropagation(); handleApply(job.id); }}>
                    {t('apply')}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <BottomNav />
    </div>
  );
}
