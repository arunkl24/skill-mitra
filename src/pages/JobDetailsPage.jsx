import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TopBar } from '../components/Shared';
import { TrustScoreRing } from '../components/TrustScore';
import { getStatusInfo } from '../data/demoData';
import { MapPin, Clock, CreditCard, Phone, MessageCircle, CheckCircle, Star, ChevronRight } from 'lucide-react';

// Demo customer profiles linked to jobs
const customerProfiles = {
  c1: { name: 'Priya M.',      avatar: '👩',     phone: '+91 98765 11111', rating: 4.8, totalJobs: 12, location: 'Koramangala, 4th Block', memberSince: 'Jan 2025', verified: true },
  c2: { name: 'Arun S.',       avatar: '👨',     phone: '+91 87654 22222', rating: 4.6, totalJobs: 7,  location: 'Indiranagar',            memberSince: 'Mar 2025', verified: true },
  c3: { name: 'Meera R.',      avatar: '👩‍💼', phone: '+91 76543 33333', rating: 4.9, totalJobs: 24, location: 'HSR Layout',              memberSince: 'Oct 2024', verified: true },
  c4: { name: 'Vikram P.',     avatar: '👨‍💻', phone: '+91 65432 44444', rating: 4.5, totalJobs: 5,  location: 'JP Nagar',               memberSince: 'Jun 2025', verified: false },
  c5: { name: 'Deepa N.',      avatar: '👩‍🏫', phone: '+91 54321 55555', rating: 4.7, totalJobs: 18, location: 'Marathahalli',           memberSince: 'Feb 2025', verified: true },
};

export default function JobDetailsPage() {
  const { id } = useParams();
  const { jobs, role, applyToJob, workers } = useApp();
  const navigate = useNavigate();
  const [applied, setApplied] = useState(false);
  const [showContact, setShowContact] = useState(false);

  const job = jobs.find(j => j.id === id) || jobs[0];
  const status = getStatusInfo(job.status);
  const customer = customerProfiles[job.customerId] || customerProfiles['c1'];
  const isWorker = role === 'worker';

  const handleApply = () => {
    applyToJob(job.id, workers[0]?.id || 'w1');
    setApplied(true);
  };

  return (
    <div className="app-shell">
      <TopBar title="Job Details" />
      <div className="app-content" style={{ padding: 'var(--space-xl)' }}>

        {/* ── Job Header ── */}
        <div className="card animate-fade-in-up" style={{ marginBottom: 'var(--space-lg)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
              <span style={{ fontSize: '1.75rem' }}>{job.categoryIcon}</span>
              <div>
                <h3 style={{ marginBottom: 2 }}>{job.title}</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Posted at {job.postedAt}</span>
              </div>
            </div>
            <span className={`chip ${status.chipClass}`}>{status.label}</span>
          </div>

          {/* Description */}
          <div style={{
            background: 'var(--surface-dim)', borderRadius: 'var(--radius-md)',
            padding: 'var(--space-md)', marginBottom: 'var(--space-lg)',
            borderLeft: '3px solid var(--primary)',
          }}>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {job.description || 'No additional description provided.'}
            </p>
          </div>

          {/* Details grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <MapPin size={15} color="var(--primary)" />
              <span style={{ fontSize: '0.8125rem', fontWeight: 500 }}>{job.location}</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>• {job.distance} away</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Clock size={15} color="var(--primary)" />
              <span style={{ fontSize: '0.8125rem', fontWeight: 500 }}>{job.date}, {job.time}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <CreditCard size={15} color="var(--primary)" />
              <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--trust-high)' }}>
                ₹{job.budget.min.toLocaleString()} – ₹{job.budget.max.toLocaleString()}
              </span>
              {job.urgent && <span className="chip chip-red" style={{ fontSize: '0.625rem' }}>🔴 Urgent</span>}
            </div>
          </div>
        </div>

        {/* ── Customer Profile Card ── */}
        <div className="card animate-fade-in-up stagger-1" style={{ marginBottom: 'var(--space-lg)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-md)' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-tertiary)' }}>
              👤 Customer Profile
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)', marginBottom: 'var(--space-lg)' }}>
            {/* Avatar */}
            <div style={{
              width: 64, height: 64, borderRadius: '50%',
              background: 'var(--primary-50)', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              fontSize: '2rem', position: 'relative', flexShrink: 0,
            }}>
              {customer.avatar}
              {customer.verified && (
                <div style={{
                  position: 'absolute', bottom: -2, right: -2,
                  background: 'var(--primary)', borderRadius: '50%',
                  width: 20, height: 20, display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  border: '2px solid white',
                }}>
                  <CheckCircle size={11} color="white" />
                </div>
              )}
            </div>

            {/* Info */}
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 4 }}>
                <h3 style={{ fontSize: '1.125rem' }}>{customer.name}</h3>
                {customer.verified && (
                  <span className="chip chip-teal" style={{ fontSize: '0.625rem' }}>✓ Verified</span>
                )}
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
                <MapPin size={11} /> {customer.location}
              </p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                Member since {customer.memberSince}
              </p>
            </div>

            {/* Rating */}
            <div style={{ textAlign: 'center', flexShrink: 0 }}>
              <p style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--amber)' }}>⭐ {customer.rating}</p>
              <p style={{ fontSize: '0.625rem', color: 'var(--text-tertiary)' }}>{customer.totalJobs} jobs</p>
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 'var(--space-sm)', marginBottom: 'var(--space-lg)' }}>
            {[
              { label: 'Jobs Posted', value: customer.totalJobs },
              { label: 'Rating', value: `${customer.rating} ⭐` },
              { label: 'Status', value: customer.verified ? '✓ Verified' : 'Unverified' },
            ].map(s => (
              <div key={s.label} style={{
                background: 'var(--surface-dim)', borderRadius: 'var(--radius-md)',
                padding: 'var(--space-sm)', textAlign: 'center',
              }}>
                <p style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--text-primary)' }}>{s.value}</p>
                <p style={{ fontSize: '0.625rem', color: 'var(--text-tertiary)', marginTop: 2 }}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Contact buttons */}
          {isWorker && (
            <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
              <button
                onClick={() => setShowContact(!showContact)}
                style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: 8, padding: '10px', borderRadius: 'var(--radius-md)',
                  background: 'var(--primary-50)', border: '1.5px solid var(--primary)',
                  color: 'var(--primary)', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer',
                }}
              >
                <Phone size={16} /> Call Customer
              </button>
              <button
                style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: 8, padding: '10px', borderRadius: 'var(--radius-md)',
                  background: 'var(--surface-dim)', border: '1.5px solid var(--outline-variant)',
                  color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer',
                }}
              >
                <MessageCircle size={16} /> Message
              </button>
            </div>
          )}

          {/* Revealed phone */}
          {showContact && (
            <div style={{
              marginTop: 'var(--space-md)', padding: 'var(--space-md)',
              background: 'var(--primary-50)', borderRadius: 'var(--radius-md)',
              border: '1.5px solid var(--primary)', textAlign: 'center',
            }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: 4 }}>Customer Contact Number</p>
              <p style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--primary)', letterSpacing: '0.05em' }}>
                📞 {customer.phone}
              </p>
            </div>
          )}
        </div>

        {/* ── Requirements ── */}
        <div className="card animate-fade-in-up stagger-2" style={{ marginBottom: 'var(--space-lg)' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-tertiary)', marginBottom: 'var(--space-md)' }}>
            📋 Job Requirements
          </p>
          {[
            { label: 'Service Needed', value: job.category },
            { label: 'Scheduled For', value: `${job.date} at ${job.time}` },
            { label: 'Location', value: job.location },
            { label: 'Budget Range', value: `₹${job.budget.min.toLocaleString()} – ₹${job.budget.max.toLocaleString()}` },
            { label: 'Advance Held', value: `₹${job.advance} (secured via SkillMitra)` },
          ].map(r => (
            <div key={r.label} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: 'var(--space-sm) 0',
              borderBottom: '1px solid var(--outline-variant)',
            }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>{r.label}</span>
              <span style={{ fontSize: '0.8125rem', fontWeight: 600, textAlign: 'right', maxWidth: '55%' }}>{r.value}</span>
            </div>
          ))}
        </div>

        {/* ── Apply Button (Worker view) ── */}
        {isWorker && (
          <div className="animate-fade-in-up stagger-3" style={{ marginBottom: 'var(--space-3xl)' }}>
            {applied || job.applicants.includes(workers[0]?.id) ? (
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: 10, padding: '14px', borderRadius: 'var(--radius-lg)',
                background: 'var(--primary-50)', border: '2px solid var(--primary)',
              }}>
                <CheckCircle size={20} color="var(--primary)" />
                <span style={{ fontWeight: 700, color: 'var(--primary)' }}>Application Sent! Waiting for customer.</span>
              </div>
            ) : (
              <button
                className="btn btn-primary btn-block"
                onClick={handleApply}
                disabled={job.status !== 'open'}
              >
                🙋 Apply for This Job
              </button>
            )}
            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: 8 }}>
              Customer will be notified and can contact you
            </p>
          </div>
        )}

        {/* ── Customer view: select worker ── */}
        {!isWorker && (
          <button
            className="btn btn-primary btn-block animate-fade-in-up stagger-3"
            onClick={() => navigate(`/job-tracking/${job.id}`)}
            style={{ marginBottom: 'var(--space-3xl)' }}
          >
            View Job Tracking <ChevronRight size={16} />
          </button>
        )}

      </div>
    </div>
  );
}
