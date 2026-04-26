import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TopBar, StarRating } from '../components/Shared';
import { TrustScoreRing } from '../components/TrustScore';
import { MapPin, Clock, CheckCircle, Camera } from 'lucide-react';

export default function RatingPage() {
  const { id } = useParams();
  const { jobs, workers, rateWorker } = useApp();
  const navigate = useNavigate();
  const job = jobs.find(j => j.id === id) || jobs[4];
  const worker = workers.find(w => w.id === job.selectedWorker) || workers[0];

  const [overallRating, setOverallRating] = useState(5);
  const [qualityRating, setQualityRating] = useState(5);
  const [punctualityRating, setPunctualityRating] = useState(4);
  const [commRating, setCommRating] = useState(5);
  const [valueRating, setValueRating] = useState(4);
  const [review, setReview] = useState('Very professional work. Fixed everything quickly and cleaned up after. Highly recommend!');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    setSubmitting(true);
    setTimeout(() => {
      rateWorker(worker.id, overallRating, job.id);
      navigate(`/score-update/${worker.id}`, { state: { oldScore: worker.trustScore, jobId: job.id, rating: overallRating } });
    }, 800);
  };

  const avgPaid = Math.round((job.budget.min + job.budget.max) / 2);

  return (
    <div className="app-shell">
      <TopBar title="Rate Your Experience" />
      <div className="app-content" style={{ padding: 'var(--space-xl)' }}>
        {/* Completed Banner */}
        <div className="animate-scale-in" style={{
          textAlign: 'center', marginBottom: 'var(--space-2xl)',
          padding: 'var(--space-2xl)', borderRadius: 'var(--radius-lg)',
          background: 'linear-gradient(180deg, var(--trust-high-bg) 0%, var(--bg) 100%)',
        }}>
          <CheckCircle size={48} color="var(--trust-high)" style={{ marginBottom: 'var(--space-md)' }} />
          <h2 style={{ color: 'var(--trust-high)', marginBottom: 4 }}>Job Completed! ✅</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{job.title}</p>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>25 Apr 2026, 3:45 PM</p>
        </div>

        {/* Worker Info */}
        <div className="card animate-fade-in-up stagger-1" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)', marginBottom: 'var(--space-2xl)' }}>
          <div style={{ fontSize: '2rem', width: 48, height: 48, borderRadius: 'var(--radius-full)', background: 'var(--surface-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {worker.avatar}
          </div>
          <div style={{ flex: 1 }}>
            <h4>{worker.name}</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{worker.primarySkill}</p>
          </div>
          <TrustScoreRing score={worker.trustScore} size="sm" />
        </div>

        {/* Overall Rating */}
        <div className="animate-fade-in-up stagger-2" style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
          <h4 style={{ marginBottom: 'var(--space-lg)' }}>How was {worker.name.split(' ')[0]}'s work?</h4>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <StarRating rating={overallRating} onRate={setOverallRating} size="lg" />
          </div>
        </div>

        {/* Detailed Ratings */}
        <div className="card animate-fade-in-up stagger-3" style={{ marginBottom: 'var(--space-2xl)' }}>
          <h4 style={{ marginBottom: 'var(--space-lg)' }}>Rate specific aspects</h4>
          {[
            { label: 'Quality of Work', rating: qualityRating, setRating: setQualityRating },
            { label: 'Punctuality', rating: punctualityRating, setRating: setPunctualityRating },
            { label: 'Communication', rating: commRating, setRating: setCommRating },
            { label: 'Value for Money', rating: valueRating, setRating: setValueRating },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
              <span style={{ fontSize: '0.8125rem', fontWeight: 500 }}>{item.label}</span>
              <StarRating rating={item.rating} onRate={item.setRating} size="sm" />
            </div>
          ))}
        </div>

        {/* Review */}
        <div className="input-group animate-fade-in-up stagger-4" style={{ marginBottom: 'var(--space-2xl)' }}>
          <label>Write a review (optional)</label>
          <textarea className="input-field" value={review} onChange={e => setReview(e.target.value)} placeholder="Tell others about your experience..." />
        </div>

        {/* Work Proof */}
        <div className="card animate-fade-in-up stagger-5" style={{ marginBottom: 'var(--space-2xl)' }}>
          <h4 style={{ marginBottom: 'var(--space-md)' }}>Work Proof Submitted</h4>
          <div style={{
            width: '100%', height: 120, borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, var(--surface-dim) 0%, var(--surface-container) 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: 'var(--space-md)', position: 'relative',
          }}>
            <Camera size={32} color="var(--text-tertiary)" />
            <span className="chip chip-green" style={{ position: 'absolute', top: 8, right: 8, fontSize: '0.625rem' }}>✅ Verified</span>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-lg)' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} /> 3:40 PM</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={12} /> Koramangala</p>
          </div>
        </div>

        {/* Trust Score Preview */}
        <div className="card animate-fade-in-up" style={{
          marginBottom: 'var(--space-2xl)',
          border: '1.5px solid var(--amber-light)',
          background: 'var(--amber-50)',
        }}>
          <h4 style={{ marginBottom: 'var(--space-sm)', color: 'var(--amber-dark)' }}>✨ Trust Score Update Preview</h4>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-tertiary)', textDecoration: 'line-through' }}>{worker.trustScore}</span>
            <span style={{ fontSize: '1.25rem', color: 'var(--trust-high)' }}>→</span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--trust-high)' }}>{Math.min(worker.trustScore + 1, 100)}</span>
            <span className="chip chip-green" style={{ fontSize: '0.6875rem' }}>+1 ⬆️</span>
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--amber-dark)', marginTop: 'var(--space-sm)' }}>Your rating helps build {worker.name.split(' ')[0]}'s reputation!</p>
        </div>

        {/* Payment */}
        <div className="card" style={{ marginBottom: 'var(--space-2xl)' }}>
          <h4 style={{ marginBottom: 'var(--space-md)' }}>Payment Summary</h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>Total</span>
            <span style={{ fontSize: '0.8125rem', fontWeight: 600 }}>₹{avgPaid.toLocaleString()}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>Advance paid</span>
            <span style={{ fontSize: '0.8125rem', fontWeight: 600 }}>₹{job.advance}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 'var(--space-sm)', borderTop: '1px solid var(--outline-variant)' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Remaining</span>
            <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--trust-high)' }}>₹{(avgPaid - job.advance).toLocaleString()} – Paid ✅</span>
          </div>
        </div>

        <button className="btn btn-primary btn-block" onClick={handleSubmit} disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Rating ⭐'}
        </button>
      </div>
    </div>
  );
}
