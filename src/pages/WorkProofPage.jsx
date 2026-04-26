import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TopBar, BottomNav } from '../components/Shared';
import GeoCamera from '../components/GeoCamera';
import { Camera, MapPin, Clock, ShieldCheck, CheckCircle, Trash2, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';

export default function WorkProofPage() {
  const { jobs, workers, workProofs, addWorkProof, role } = useApp();
  const [showCamera, setShowCamera] = useState(false);
  const [activeJobId, setActiveJobId] = useState(null);
  const [note, setNote] = useState('');
  const [expandedJob, setExpandedJob] = useState(null);
  const [submitted, setSubmitted] = useState({});

  // Jobs relevant to the worker (in progress or completed)
  const myJobs = jobs.filter(j =>
    role === 'worker'
      ? (j.status === 'in_progress' || j.status === 'completed')
      : true
  );

  const handleOpenCamera = (jobId) => {
    setActiveJobId(jobId);
    setNote('');
    setShowCamera(true);
  };

  const handleCapture = (data) => {
    addWorkProof(activeJobId, { ...data, note });
    setShowCamera(false);
    setActiveJobId(null);
    setSubmitted(prev => ({ ...prev, [activeJobId]: true }));
  };

  const proofCount = Object.values(workProofs).flat().length;

  return (
    <div className="app-shell">
      <TopBar title="Work Proof" showBack={false} />
      <div className="app-content" style={{ padding: '16px' }}>

        {/* Hero Banner */}
        <div className="card animate-scale-in" style={{
          background: 'linear-gradient(135deg, #0F766E, #14B8A6)',
          marginBottom: 20, overflow: 'hidden', position: 'relative',
        }}>
          <div style={{ position: 'absolute', top: -20, right: -20, width: 90, height: 90, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <ShieldCheck size={20} color="white" />
              <h3 style={{ color: 'white', fontSize: '1rem' }}>Geo-Tagged Work Proof</h3>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8125rem', lineHeight: 1.5, marginBottom: 14 }}>
              Capture verified photos with GPS location & timestamp. Proof is instantly visible to your customer.
            </p>
            <div style={{ display: 'flex', gap: 28 }}>
              {[
                { val: proofCount,  label: 'Photos Uploaded' },
                { val: myJobs.filter(j => (workProofs[j.id] || []).length > 0).length, label: 'Jobs Verified' },
                { val: '100%', label: 'GPS Accuracy' },
              ].map(s => (
                <div key={s.label}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.375rem', fontWeight: 700, color: 'white' }}>{s.val}</p>
                  <p style={{ fontSize: '0.625rem', color: 'rgba(255,255,255,0.65)' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* How it works */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--outline-variant)', borderRadius: 14, padding: 14, marginBottom: 20 }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>How It Works</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { icon: '📍', text: 'GPS location is captured automatically from your device' },
              { icon: '🕐', text: 'Date & time are stamped on the photo — cannot be edited' },
              { icon: '🛡️', text: '"SkillMitra VERIFIED" watermark is added to every photo' },
              { icon: '👁️', text: 'Customer sees proof instantly on their dashboard' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: '1rem', flexShrink: 0 }}>{item.icon}</span>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Jobs list */}
        <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: 12, color: 'var(--text-primary)' }}>
          📋 Your Active & Completed Jobs
        </h4>

        {myJobs.length === 0 && (
          <div style={{ textAlign: 'center', padding: 48, color: 'var(--text-tertiary)' }}>
            <AlertCircle size={36} style={{ marginBottom: 8, opacity: 0.4 }} />
            <p>No jobs yet. Apply for a job first.</p>
          </div>
        )}

        {myJobs.map((job, i) => {
          const proofs = workProofs[job.id] || [];
          const isExpanded = expandedJob === job.id;
          const hasProofs = proofs.length > 0;

          return (
            <div key={job.id} className="card animate-fade-in-up" style={{ marginBottom: 14, animationDelay: `${i * 0.07}s`, padding: 0, overflow: 'hidden', border: hasProofs ? '1.5px solid #5EEAD4' : '1.5px solid var(--outline-variant)' }}>

              {/* Job header */}
              <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }} onClick={() => setExpandedJob(isExpanded ? null : job.id)}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', flexShrink: 0 }}>
                  {job.categoryIcon}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, fontSize: '0.9375rem', marginBottom: 2 }}>{job.title}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>📍 {job.location}</span>
                    {hasProofs && <span style={{ fontSize: '0.6875rem', background: '#CCFBF1', color: '#0F766E', padding: '2px 8px', borderRadius: 20, fontWeight: 700 }}>✅ {proofs.length} proof{proofs.length > 1 ? 's' : ''}</span>}
                    {!hasProofs && job.status === 'in_progress' && <span style={{ fontSize: '0.6875rem', background: '#FEF9C3', color: '#CA8A04', padding: '2px 8px', borderRadius: 20, fontWeight: 600 }}>⚠️ No proof yet</span>}
                  </div>
                </div>
                {isExpanded ? <ChevronUp size={18} color="var(--text-tertiary)" /> : <ChevronDown size={18} color="var(--text-tertiary)" />}
              </div>

              {/* Expanded content */}
              {isExpanded && (
                <div style={{ padding: '0 16px 16px', borderTop: '1px solid var(--outline-variant)' }}>

                  {/* Existing proofs grid */}
                  {hasProofs && (
                    <div style={{ marginTop: 14, marginBottom: 14 }}>
                      <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-tertiary)', marginBottom: 8 }}>UPLOADED PROOFS</p>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                        {proofs.map((p, pi) => (
                          <div key={pi} style={{ borderRadius: 12, overflow: 'hidden', position: 'relative', border: '2px solid #5EEAD4' }}>
                            <img src={p.image} alt="proof" style={{ width: '100%', height: 130, objectFit: 'cover', display: 'block' }} />
                            {/* Geo overlay */}
                            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(0,0,0,0.72)', padding: '6px 8px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 2 }}>
                                <MapPin size={9} color="#5EEAD4" />
                                <span style={{ color: '#5EEAD4', fontSize: '0.5625rem', fontWeight: 700 }}>
                                  {p.location?.lat}, {p.location?.lng}
                                </span>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <Clock size={9} color="rgba(255,255,255,0.7)" />
                                <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.5rem' }}>
                                  {new Date(p.timestamp).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                            </div>
                            {/* Verified badge */}
                            <div style={{ position: 'absolute', top: 6, right: 6, background: '#0F766E', borderRadius: 20, padding: '2px 8px', display: 'flex', alignItems: 'center', gap: 3 }}>
                              <ShieldCheck size={9} color="white" />
                              <span style={{ color: 'white', fontSize: '0.5rem', fontWeight: 700 }}>VERIFIED</span>
                            </div>
                            {/* Note */}
                            {p.note && (
                              <div style={{ padding: '6px 8px', background: '#F0FDF4', borderTop: '1px solid #A7F3D0' }}>
                                <p style={{ fontSize: '0.6875rem', color: '#15803D' }}>📝 {p.note}</p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Note input */}
                  {job.status === 'in_progress' && (
                    <>
                      <div style={{ marginTop: hasProofs ? 0 : 14, marginBottom: 10 }}>
                        <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Add a note (optional)</p>
                        <textarea
                          value={activeJobId === job.id ? note : ''}
                          onChange={e => { setActiveJobId(job.id); setNote(e.target.value); }}
                          placeholder="e.g. Fixed the main switch, replaced faulty wire..."
                          rows={2}
                          style={{
                            width: '100%', padding: '10px 12px', fontSize: '0.8125rem',
                            borderRadius: 10, border: '1.5px solid var(--outline-variant)',
                            background: 'var(--surface-dim)', color: 'var(--text-primary)',
                            resize: 'none', fontFamily: 'inherit', boxSizing: 'border-box',
                          }}
                        />
                      </div>
                      <button
                        className="btn btn-primary btn-block"
                        onClick={() => handleOpenCamera(job.id)}
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
                      >
                        <Camera size={16} /> 📍 Capture Geo-Tagged Proof
                      </button>
                      <p style={{ textAlign: 'center', fontSize: '0.6875rem', color: 'var(--text-tertiary)', marginTop: 6 }}>
                        Location & time will be stamped automatically
                      </p>
                    </>
                  )}

                  {job.status === 'completed' && !hasProofs && (
                    <div style={{ textAlign: 'center', padding: '16px 0', color: 'var(--text-tertiary)', fontSize: '0.8125rem' }}>
                      Job completed — proof upload window closed.
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        <div style={{ height: 80 }} />
      </div>

      {/* GeoCamera overlay */}
      {showCamera && (
        <GeoCamera onCapture={handleCapture} onCancel={() => setShowCamera(false)} />
      )}

      <BottomNav />
    </div>
  );
}
