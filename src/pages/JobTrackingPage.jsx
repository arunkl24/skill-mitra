import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TopBar } from '../components/Shared';
import { TrustScoreRing } from '../components/TrustScore';
import { getStatusInfo } from '../data/demoData';
import { Check, MapPin, Phone, MessageCircle, XCircle, Camera, ShieldCheck } from 'lucide-react';
import GeoCamera from '../components/GeoCamera';

export default function JobTrackingPage() {
  const { id } = useParams();
  const { jobs, workers, role, workProofs, addWorkProof } = useApp();
  const navigate = useNavigate();
  const job = jobs.find(j => j.id === id) || jobs[4];
  const worker = workers.find(w => w.id === job.selectedWorker);
  
  const [showCamera, setShowCamera] = useState(false);
  const proofs = workProofs[job.id] || [];
  const isWorker = role === 'worker';

  const handleCapture = (data) => {
    addWorkProof(job.id, data);
    setShowCamera(false);
  };

  const steps = [
    { label: 'Job Posted', time: `25 Apr, ${job.postedAt}`, status: 'done' },
    { label: 'Skill Worker Applied', time: '25 Apr, 2:15 PM', status: 'done' },
    { label: 'Skill Worker Selected', time: '25 Apr, 2:20 PM', status: 'done' },
    { label: `Advance Paid (₹${job.advance})`, time: '25 Apr, 2:22 PM', status: 'done' },
    { label: 'Job Started', time: '25 Apr, 3:00 PM', status: 'done' },
    { label: 'Work In Progress', time: '', status: job.status === 'in_progress' ? 'active' : 'done' },
    { label: 'Work Proof Upload', time: '', status: job.status === 'completed' ? 'done' : 'pending' },
    { label: 'Customer Rating', time: '', status: 'pending' },
    { label: 'Payment Complete', time: '', status: 'pending' },
    { label: 'Trust Score Updated', time: '', status: 'pending' },
  ];

  return (
    <div className="app-shell">
      <TopBar title="Job Status" />
      <div className="app-content" style={{ padding: 'var(--space-xl)' }}>
        {/* Job Title */}
        <div className="card animate-fade-in-up" style={{ marginBottom: 'var(--space-lg)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
            <span style={{ fontSize: '1.25rem' }}>{job.categoryIcon}</span>
            <h3>{job.title}</h3>
          </div>
        </div>

        {/* Worker Card */}
        {worker && (
          <div className="card animate-fade-in-up stagger-1" style={{ marginBottom: 'var(--space-lg)' }}>
            <div style={{ display: 'flex', gap: 'var(--space-lg)', alignItems: 'center' }}>
              <div style={{ fontSize: '2rem', width: 48, height: 48, borderRadius: 'var(--radius-full)', background: 'var(--surface-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {worker.avatar}
              </div>
              <div style={{ flex: 1 }}>
                <h4>{worker.name}</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{worker.primarySkill} • ⭐ {worker.ratings.average}</p>
              </div>
              <TrustScoreRing score={worker.trustScore} size="md" />
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-lg)' }}>
              <button className="btn btn-secondary btn-sm flex-1"><Phone size={14} /> Call</button>
              <button className="btn btn-secondary btn-sm flex-1"><MessageCircle size={14} /> Chat</button>
            </div>
          </div>
        )}

        {/* Timeline */}
        <div className="card animate-fade-in-up stagger-2" style={{ marginBottom: 'var(--space-lg)' }}>
          <h4 style={{ marginBottom: 'var(--space-xl)' }}>Job Progress</h4>
          <div className="timeline">
            {steps.map((step, i) => (
              <div key={i} className="timeline-item">
                <div className={`timeline-dot ${step.status}`}>
                  {step.status === 'done' && <Check size={12} />}
                  {step.status === 'active' && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'white' }} />}
                </div>
                <div className="timeline-content">
                  <span className="timeline-title" style={{ color: step.status === 'pending' ? 'var(--text-tertiary)' : 'var(--text-primary)' }}>
                    {step.status === 'done' ? '✅' : step.status === 'active' ? '🔄' : '⏳'} {step.label}
                  </span>
                  {step.time && <span className="timeline-time">{step.time}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment */}
        <div className="card animate-fade-in-up stagger-3" style={{ marginBottom: 'var(--space-lg)' }}>
          <h4 style={{ marginBottom: 'var(--space-md)' }}>💳 Payment Summary</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>Total agreed</span>
              <span style={{ fontSize: '0.8125rem', fontWeight: 600 }}>₹{((job.budget.min + job.budget.max) / 2).toLocaleString()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>Advance paid</span>
              <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--trust-high)' }}>₹{job.advance} ✅</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 'var(--space-sm)', borderTop: '1px solid var(--outline-variant)' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Remaining</span>
              <span style={{ fontSize: '0.875rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>₹{(((job.budget.min + job.budget.max) / 2) - job.advance).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Work Proof Section */}
        <div className="card animate-fade-in-up stagger-4" style={{ marginBottom: 'var(--space-lg)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Camera size={18} color="var(--primary)" /> 📸 Work Proof
            </h4>
            <span className="chip chip-teal" style={{ fontSize: '0.625rem' }}>🛡️ Geo-Verified</span>
          </div>

          {proofs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--text-tertiary)' }}>
              <p style={{ fontSize: '2rem', marginBottom: 6 }}>📷</p>
              <p style={{ fontSize: '0.8125rem' }}>
                {isWorker ? 'No proof captured yet. Go to Proof tab to add.' : 'Waiting for worker to upload proof...'}
              </p>
              {isWorker && (
                <button className="btn btn-outline btn-sm" style={{ marginTop: 12 }} onClick={() => navigate('/proof')}>
                  <Camera size={13} /> Go to Proof Tab
                </button>
              )}
            </div>
          ) : (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 12 }}>
                {proofs.map((p, i) => (
                  <div key={i} style={{ borderRadius: 12, overflow: 'hidden', position: 'relative', border: '2px solid #5EEAD4' }}>
                    <img src={p.image} alt="proof" style={{ width: '100%', height: 120, objectFit: 'cover', display: 'block' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 40%, transparent)' }} />
                    <div style={{ position: 'absolute', top: 6, right: 6, background: '#0F766E', borderRadius: 20, padding: '2px 8px', display: 'flex', alignItems: 'center', gap: 3 }}>
                      <ShieldCheck size={9} color="white" />
                      <span style={{ color: 'white', fontSize: '0.5rem', fontWeight: 700 }}>VERIFIED</span>
                    </div>
                    <div style={{ position: 'absolute', bottom: 6, left: 8, right: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 2 }}>
                        <MapPin size={9} color="#5EEAD4" />
                        <span style={{ color: '#5EEAD4', fontSize: '0.5625rem', fontWeight: 700 }}>{p.location?.lat}, {p.location?.lng}</span>
                      </div>
                      <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.5rem' }}>
                        {p.timestamp ? new Date(p.timestamp).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : ''}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background: '#ECFDF5', borderRadius: 10, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
                <ShieldCheck size={18} color="#0F766E" />
                <div>
                  <p style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#0F766E' }}>Work Verified by SkillMitra</p>
                  <p style={{ fontSize: '0.6875rem', color: '#15803D' }}>{proofs.length} photo{proofs.length > 1 ? 's' : ''} with GPS location confirmed</p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Location */}
        <div className="card animate-fade-in-up stagger-4" style={{ marginBottom: 'var(--space-xl)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
            <MapPin size={16} color="var(--primary)" />
            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{job.location}</span>
            <span className="chip chip-green" style={{ fontSize: '0.625rem', marginLeft: 'auto' }}>
              {isWorker ? "You are at location ✅" : "Skill Worker at location ✅"}
            </span>
          </div>
        </div>

        {/* Camera Overlay */}
        {showCamera && (
          <GeoCamera onCapture={handleCapture} onCancel={() => setShowCamera(false)} />
        )}

        {/* Actions */}
        {job.status === 'in_progress' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <button className="btn btn-primary btn-block" onClick={() => navigate(`/rate/${job.id}`)}>
              Mark Complete & Rate
            </button>
            <button className="btn btn-danger btn-block btn-sm" style={{ fontSize: '0.8125rem' }}>
              <XCircle size={14} /> Cancel Job
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
