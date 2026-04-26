import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TrustScoreRing } from './TrustScore';
import { getStatusInfo } from '../data/demoData';
import { Home, Briefcase, ShieldCheck, User, Plus, ArrowLeft, BookOpen } from 'lucide-react';

export function BottomNav() {
  const { role, t } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;

  const workerTabs = [
    { path: '/worker', icon: Home,        label: 'Home'    },
    { path: '/jobs',   icon: Briefcase,   label: 'Jobs'    },
    { path: '/learn',  icon: BookOpen,    label: 'Learn'   },
    { path: '/proof',  icon: ShieldCheck, label: 'Proof'   },
    { path: '/profile',icon: User,        label: 'Profile' },
  ];

  const customerTabs = [
    { path: '/customer', icon: Home, label: t('home') },
    { path: '/post-job', icon: Plus, label: 'Post', isCenter: true },
    { path: '/profile', icon: User, label: t('profile') },
  ];

  const tabs = role === 'worker' ? workerTabs : customerTabs;

  return (
    <nav className="bottom-nav">
      {tabs.map(tab => {
        const Icon = tab.icon;
        const isActive = path === tab.path || (tab.path === '/worker' && path === '/') || (tab.path === '/customer' && path === '/');
        return (
          <button
            key={tab.path}
            className={`nav-item ${isActive ? 'active' : ''} ${tab.isCenter ? 'center-action' : ''}`}
            onClick={() => navigate(tab.path)}
          >
            <Icon size={tab.isCenter ? 24 : (role === 'worker' ? 20 : 22)} />
            {!tab.isCenter && <span style={{ fontSize: role === 'worker' ? '0.625rem' : '0.6875rem' }}>{tab.label}</span>}
          </button>
        );
      })}
    </nav>
  );
}

export function TopBar({ title, showBack = true, rightAction = null }) {
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="top-bar">
      {showBack ? (
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} />
        </button>
      ) : <div style={{ width: 36 }} />}
      <h3>{title}</h3>
      {rightAction || (
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textAlign: 'right' }}>
          <div>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</div>
        </div>
      )}
    </div>
  );
}

export function JobCard({ job, showApply = false, showDistance = false, onApply, onClick }) {
  const { t } = useApp();
  const status = getStatusInfo(job.status);

  return (
    <div className="card animate-fade-in-up" style={{ cursor: 'pointer', marginBottom: 'var(--space-md)' }} onClick={onClick}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-xs)' }}>
            <span style={{ fontSize: '1.25rem' }}>{job.categoryIcon}</span>
            <h4 style={{ fontSize: '0.9375rem' }}>{job.title}</h4>
          </div>
          <p style={{ fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: 4 }}>
            📍 {job.location}{showDistance && job.distance && ` • ${job.distance}`}
          </p>
        </div>
        <span className={`chip ${job.urgent ? 'chip-red' : status.chipClass}`}>
          {job.urgent ? '🔴 Urgent' : status.label}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)', marginBottom: 'var(--space-md)' }}>
        <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)' }}>
          💰 ₹{job.budget.min.toLocaleString()} - ₹{job.budget.max.toLocaleString()}
        </span>
        <span style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>
          📅 {job.date}, {job.time}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'var(--space-md)' }}>
        <button className="btn btn-primary btn-sm" style={{ width: '100%' }} onClick={(e) => { e.stopPropagation(); onApply && onApply(job.id); }}>
          {t('apply')}
        </button>
      </div>
    </div>
  );
}

export function WorkerCard({ worker, compact = false, onSelect, showSelect = false, actionLabel }) {
  const { t } = useApp();
  const navigate = useNavigate();

  return (
    <div
      className="card"
      style={{
        cursor: 'pointer',
        marginBottom: 'var(--space-md)',
        border: worker.trustScore >= 90 ? '1.5px solid var(--primary-light)' : 'none',
      }}
      onClick={() => navigate(`/worker-profile/${worker.id}`)}
    >
      {worker.trustScore >= 90 && (
        <div style={{ marginBottom: 'var(--space-sm)' }}>
          <span className="chip chip-amber" style={{ fontSize: '0.6875rem' }}>⭐ {t('top_performer')}</span>
        </div>
      )}
      <div style={{ display: 'flex', gap: 'var(--space-lg)', alignItems: 'center' }}>
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: compact ? '1.5rem' : '2rem', width: compact ? 40 : 48, height: compact ? 40 : 48, borderRadius: 'var(--radius-full)', background: 'var(--surface-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {worker.avatar}
          </div>
          {worker.online && (
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: '50%', background: 'var(--trust-high)', border: '2px solid white' }} />
          )}
        </div>
        <div style={{ flex: 1 }}>
          <h4 style={{ fontSize: '0.9375rem', marginBottom: 2 }}>{worker.name}</h4>
          <p style={{ fontSize: '0.75rem' }}>{worker.primarySkill} • {worker.experience}</p>
          {!compact && (
            <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
              ⭐ {worker.ratings.average} ({worker.ratings.count}) • {worker.totalJobs} {t('jobs_completed')}
            </p>
          )}
        </div>
        <TrustScoreRing score={worker.trustScore} size={compact ? 'sm' : 'md'} />
      </div>
      {showSelect && (
        <button
          className={`btn ${worker.trustScore >= 90 ? 'btn-primary' : 'btn-outline'} btn-sm w-full`}
          style={{ marginTop: 'var(--space-md)' }}
          onClick={(e) => { e.stopPropagation(); onSelect && onSelect(worker.id); }}
        >
          {actionLabel || t('apply')}
        </button>
      )}
    </div>
  );
}

export function StarRating({ rating, onRate, size = 'md', readonly = false }) {
  const starSize = size === 'lg' ? 44 : size === 'md' ? 32 : 20;
  return (
    <div className={`star-rating ${size === 'lg' ? 'star-rating-lg' : ''}`}>
      {[1, 2, 3, 4, 5].map(i => (
        <svg
          key={i}
          className={`star ${i <= rating ? 'filled' : ''}`}
          width={starSize}
          height={starSize}
          viewBox="0 0 24 24"
          fill={i <= rating ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth={1.5}
          onClick={() => !readonly && onRate && onRate(i)}
          style={{ cursor: readonly ? 'default' : 'pointer' }}
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}
