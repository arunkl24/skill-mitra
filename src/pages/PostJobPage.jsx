import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TopBar, WorkerCard } from '../components/Shared';
import { serviceCategories, demoWorkers } from '../data/demoData';
import { MapPin, Camera, Info, X } from 'lucide-react';

export default function PostJobPage() {
  const { postJob, t, workers: ctxWorkers, selectWorker } = useApp();
  const workers = ctxWorkers?.length ? ctxWorkers : demoWorkers;
  const navigate = useNavigate();
  const [form, setForm] = useState({
    category: '', title: '', description: '', location: 'Koramangala, 4th Block',
    budgetMin: '', budgetMax: '', date: 'Today', time: '3:00 PM',
  });
  const [posting, setPosting] = useState(false);
  const [searching, setSearching] = useState(false);
  const [nearbyWorkers, setNearbyWorkers] = useState([]);
  const [createdJobId, setCreatedJobId] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [toast, setToast] = useState(null);
  const fileInputRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };
  
  const handlePhotoCapture = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const quickDates = ['Today', 'Tomorrow', 'This Week'];

  const handleSubmit = () => {
    const resolvedCategory = form.category || serviceCategories[0]?.id || 'electrical';
    if (!form.category) setForm(f => ({ ...f, category: resolvedCategory }));
    if (!form.title) {
      const cat = serviceCategories.find(c => c.id === resolvedCategory);
      setForm(f => ({ ...f, title: cat?.name || 'General Service', category: resolvedCategory }));
      showToast('✅ Auto-filled details! Posting your job...');
    }

    const finalCategory = form.category || serviceCategories[0]?.id || 'electrical';
    const finalTitle = form.title || serviceCategories.find(c => c.id === finalCategory)?.name || 'General Service';

    setPosting(true);
    const cat = serviceCategories.find(c => c.id === finalCategory);

    setTimeout(() => {
      setPosting(false);
      setSearching(true);

      const job = postJob({
        title: finalTitle,
        category: cat?.name || finalCategory,
        categoryIcon: cat?.icon || '🔧',
        description: form.description || 'Quick service needed',
        location: form.location,
        distance: (Math.random() * 2 + 0.5).toFixed(1) + ' km',
        budget: { min: parseInt(form.budgetMin) || 500, max: parseInt(form.budgetMax) || 1000 },
        date: form.date,
        time: form.time,
        urgent: false,
        selectedWorker: null,
        status: 'open'
      });
      setCreatedJobId(job.id);

      setTimeout(() => {
        const potentialWorkers = workers.filter(w => w.skills.includes(cat?.name || ''));
        const available = potentialWorkers.length > 0 ? potentialWorkers : workers;
        setNearbyWorkers(available.slice(0, 5));
        setSearching(false);
      }, 3000);
    }, 300);
  };

  if (nearbyWorkers.length > 0) {
    return (
      <div className="app-shell animate-fade-in-up">
        <TopBar title="Workers Near You" showBack={false} />
        <div className="app-content" style={{ padding: 'var(--space-xl)' }}>
          <h2 style={{ marginBottom: 'var(--space-sm)' }}>Select a Worker</h2>
          <p style={{ color: 'var(--text-tertiary)', marginBottom: 'var(--space-xl)', fontSize: '0.875rem' }}>
            We found these verified professionals near <strong>{form.location}</strong>. Click on their card to view their full profile and experience, or book them directly.
          </p>
          {nearbyWorkers.map((w, i) => (
            <div key={w.id} className={`animate-fade-in-up stagger-${i + 1}`}>
              <WorkerCard 
                worker={w} 
                showSelect={true}
                actionLabel="Book Worker"
                onSelect={() => {
                  selectWorker(createdJobId, w.id);
                  navigate('/customer');
                }} 
              />
            </div>
          ))}
          <button 
            className="btn btn-outline btn-block" 
            style={{ marginTop: 'var(--space-lg)' }}
            onClick={() => navigate('/customer')}
          >
            I'll decide later
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <TopBar title="Post a Job" />
      <div className="app-content" style={{ padding: 'var(--space-xl)' }}>
        <div className="input-group animate-fade-in-up" style={{ marginBottom: 'var(--space-xl)' }}>
          <label>What do you need?</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
            {serviceCategories.map(cat => (
              <button
                key={cat.id}
                className={`chip ${form.category === cat.id ? 'chip-teal' : 'chip-grey'}`}
                style={{ cursor: 'pointer', border: 'none', fontSize: '0.8125rem', padding: '8px 14px' }}
                onClick={() => setForm(f => ({ ...f, category: cat.id }))}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="input-group animate-fade-in-up stagger-1" style={{ marginBottom: 'var(--space-xl)' }}>
          <label>Job Title</label>
          <input className="input-field" placeholder="e.g., Fix kitchen light switch" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
        </div>

        <div className="input-group animate-fade-in-up stagger-2" style={{ marginBottom: 'var(--space-xl)' }}>
          <label>Describe the work</label>
          <textarea className="input-field" placeholder="Tell the skill worker what needs to be done..." value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
        </div>

        <div className="input-group animate-fade-in-up stagger-3" style={{ marginBottom: 'var(--space-xl)' }}>
          <label>Location</label>
          <div style={{ position: 'relative' }}>
            <MapPin size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
            <input className="input-field" style={{ paddingLeft: 36 }} value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} />
          </div>
          <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left' }}>
            📍 Use current location
          </button>
        </div>

        <div className="input-group animate-fade-in-up stagger-4" style={{ marginBottom: 'var(--space-xl)' }}>
          <label>Budget (₹)</label>
          <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
            <input className="input-field" type="number" placeholder="Min ₹500" value={form.budgetMin} onChange={e => setForm(f => ({ ...f, budgetMin: e.target.value }))} />
            <input className="input-field" type="number" placeholder="Max ₹1,200" value={form.budgetMax} onChange={e => setForm(f => ({ ...f, budgetMax: e.target.value }))} />
          </div>
        </div>

        <div className="input-group animate-fade-in-up stagger-5" style={{ marginBottom: 'var(--space-xl)' }}>
          <label>When do you need this?</label>
          <div style={{ display: 'flex', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }}>
            {quickDates.map(d => (
              <button key={d} className={`chip ${form.date === d ? 'chip-teal' : 'chip-grey'}`} style={{ cursor: 'pointer', border: 'none' }} onClick={() => setForm(f => ({ ...f, date: d }))}>
                {d}
              </button>
            ))}
          </div>
          <input className="input-field" type="time" value="15:00" onChange={e => setForm(f => ({ ...f, time: e.target.value }))} />
        </div>

        <div className="input-group" style={{ marginBottom: 'var(--space-xl)' }}>
          <label>Add photos (optional)</label>
          <input type="file" accept="image/*" capture="environment" ref={fileInputRef} onChange={handlePhotoCapture} style={{ display: 'none' }} />
          {!photo ? (
            <div onClick={() => fileInputRef.current?.click()} style={{ border: '2px dashed var(--outline-variant)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-3xl)', textAlign: 'center', cursor: 'pointer', background: 'var(--surface)' }}>
              <Camera size={32} color="var(--text-tertiary)" style={{ marginBottom: 'var(--space-sm)' }} />
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Tap to add photos</p>
              <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>Help skill workers understand the job better</p>
            </div>
          ) : (
            <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
              <img src={photo} alt="Job reference" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              <button onClick={(e) => { e.stopPropagation(); setPhoto(null); }} style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <X size={16} />
              </button>
            </div>
          )}
        </div>

        {toast && (
          <div style={{ position: 'fixed', bottom: 90, left: '50%', transform: 'translateX(-50%)', background: 'var(--primary)', color: 'white', padding: '10px 20px', borderRadius: 24, fontSize: '0.875rem', fontWeight: 600, zIndex: 9999, boxShadow: '0 4px 20px rgba(0,0,0,0.2)', whiteSpace: 'nowrap', animation: 'fadeInUp 0.3s ease' }}>
            {toast}
          </div>
        )}

        <button className="btn btn-primary btn-block" onClick={handleSubmit} disabled={posting} style={{ opacity: posting ? 0.7 : 1 }}>
          {posting ? '⏳ Posting Job...' : '🚀 Post Job Now'}
        </button>
      </div>
      
      {searching && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(255,255,255,0.95)', zIndex: 1000, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-2xl)', textAlign: 'center', backdropFilter: 'blur(8px)' }}>
          <div className="animate-scale-in">
            <div style={{ position: 'relative', width: 120, height: 120, marginBottom: 'var(--space-2xl)' }}>
              <div style={{ position: 'absolute', inset: 0, border: '4px solid var(--primary-100)', borderRadius: '50%', borderTopColor: 'var(--primary)', animation: 'spin 1.5s linear infinite' }} />
              <div style={{ position: 'absolute', inset: 15, background: 'var(--surface-dim)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MapPin size={40} className="animate-pulse" color="var(--primary)" />
              </div>
            </div>
            <h2 style={{ marginBottom: 'var(--space-sm)' }}>{t('searching_workers')}</h2>
            <p style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>{t('finding_nearest')}</p>
            <div style={{ marginTop: 'var(--space-xl)', display: 'flex', gap: 'var(--space-xs)', justifyContent: 'center' }}>
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/39/Google_Maps_icon_%282015-2020%29.svg" width="20" alt="G" />
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-tertiary)' }}>Powered by Google Maps</span>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

