import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TopBar, BottomNav } from '../components/Shared';
import { TrustScoreRing, TrustBadge, TrustBreakdown } from '../components/TrustScore';
import {
  MapPin, LogOut, RefreshCw, ChevronRight, ChevronDown,
  Award, Settings, HelpCircle, Shield, Edit2, Check, X,
  Phone, Mail, Clock, MessageCircle, Bell, Moon, Navigation,
  Briefcase, ShieldCheck,
} from 'lucide-react';

function Toggle({ value, onChange }) {
  return (
    <div onClick={() => onChange(!value)} style={{ width: 44, height: 24, borderRadius: 12, cursor: 'pointer', background: value ? 'var(--primary)' : 'var(--outline-variant)', position: 'relative', transition: 'background 0.25s', flexShrink: 0 }}>
      <div style={{ position: 'absolute', top: 3, left: value ? 22 : 3, width: 18, height: 18, borderRadius: '50%', background: 'white', boxShadow: '0 1px 4px rgba(0,0,0,0.2)', transition: 'left 0.25s' }} />
    </div>
  );
}

function ExpandCard({ icon: Icon, iconColor, label, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card" style={{ marginBottom: 'var(--space-sm)', padding: 0, overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)', padding: 'var(--space-lg)', cursor: 'pointer' }} onClick={() => setOpen(o => !o)}>
        <Icon size={20} color={iconColor} />
        <span style={{ flex: 1, fontSize: '0.9375rem', fontWeight: 500 }}>{label}</span>
        {open ? <ChevronDown size={16} color="var(--text-tertiary)" /> : <ChevronRight size={16} color="var(--text-tertiary)" />}
      </div>
      {open && <div style={{ borderTop: '1px solid var(--outline-variant)', padding: 'var(--space-lg)' }}>{children}</div>}
    </div>
  );
}

export default function ProfilePage() {
  const { role, setRole, workers, setWorkers, currentUser, setCurrentUser, switchRole, t, setIsLoggedIn } = useApp();
  const navigate = useNavigate();
  const isWorker = role === 'worker';
  const worker = isWorker ? workers[0] : null;

  const [isEditing, setIsEditing]       = useState(false);
  const [editName, setEditName]         = useState(isWorker ? worker.name : currentUser?.name || '');
  const [editLocation, setEditLocation] = useState(isWorker ? worker.location : currentUser?.location || '');

  const [settings, setSettings] = useState({
    notifications: true, darkMode: false, locationAccess: true,
    jobAlerts: true, smsAlerts: false, language: 'English',
  });
  const setSetting = (key, val) => setSettings(s => ({ ...s, [key]: val }));

  const handleLogout = () => { 
    setIsLoggedIn(false);
    setRole(null); 
    navigate('/select-role'); 
  };

  const handleSave = () => {
    setCurrentUser(prev => ({ ...prev, name: editName, location: editLocation }));
    if (isWorker) setWorkers(prev => prev.map(w => w.id === worker.id ? { ...w, name: editName, location: editLocation } : w));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditName(isWorker ? worker.name : currentUser?.name || '');
    setEditLocation(isWorker ? worker.location : currentUser?.location || '');
    setIsEditing(false);
  };

  return (
    <div className="app-shell">
      <TopBar title={t('profile')} showBack={false} />
      <div className="app-content" style={{ padding: 'var(--space-xl)' }}>

        {/* Profile Header */}
        <div className="card animate-fade-in-up" style={{ marginBottom: 'var(--space-xl)', position: 'relative' }}>
          {!isEditing && (
            <button onClick={() => setIsEditing(true)} style={{ position: 'absolute', top: 12, right: 12, background: 'var(--surface-dim)', border: 'none', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', cursor: 'pointer' }}>
              <Edit2 size={16} />
            </button>
          )}
          <div style={{ display: 'flex', gap: 'var(--space-lg)', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
            <div style={{ width: 64, height: 64, borderRadius: 'var(--radius-full)', background: 'var(--surface-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
              {isWorker ? worker.avatar : (currentUser?.avatar || '👩')}
            </div>
            <div style={{ flex: 1 }}>
              {isEditing ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
                  <input className="input-field" value={editName} onChange={e => setEditName(e.target.value)} placeholder="Name" style={{ padding: '4px 8px', fontSize: '1rem', fontWeight: 600 }} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <MapPin size={12} color="var(--text-tertiary)" />
                    <input className="input-field" value={editLocation} onChange={e => setEditLocation(e.target.value)} placeholder="Location" style={{ padding: '4px 8px', fontSize: '0.75rem' }} />
                  </div>
                </div>
              ) : (
                <>
                  <h3>{isWorker ? worker.name : (currentUser?.name || 'Priya M.')}</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <MapPin size={12} /> {isWorker ? worker.location : (currentUser?.location || 'Indiranagar, Bengaluru')}
                  </p>
                </>
              )}
              {isWorker && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)', marginTop: 8 }}>
                  {worker.skills.map(s => <span key={s} className="chip chip-teal" style={{ fontSize: '0.6875rem' }}>{s}</span>)}
                </div>
              )}
            </div>
          </div>
          {isEditing ? (
            <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
              <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={handleSave}><Check size={16} /> {t('save')}</button>
              <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={handleCancel}><X size={16} /> {t('cancel')}</button>
            </div>
          ) : (
            <span className={`chip ${isWorker ? 'chip-teal' : 'chip-blue'}`} style={{ fontSize: '0.75rem' }}>
              {isWorker ? `🔧 ${t('i_am_worker')}` : `🏠 ${t('i_need_help')}`}
            </span>
          )}
        </div>

        {/* Trust Score */}
        {isWorker && (
          <>
            <div className="card animate-scale-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 'var(--space-2xl)', marginBottom: 'var(--space-xl)', background: 'linear-gradient(180deg, var(--surface) 0%, var(--primary-50) 100%)' }}>
              <TrustScoreRing score={worker.trustScore} size="lg" />
              <TrustBadge score={worker.trustScore} />
            </div>
            <div className="animate-fade-in-up stagger-1" style={{ marginBottom: 'var(--space-xl)' }}>
              <TrustBreakdown worker={worker} />
            </div>
          </>
        )}

        {/* Menu */}
        <div className="animate-fade-in-up stagger-2" style={{ marginBottom: 'var(--space-lg)' }}>

          <div className="card" style={{ marginBottom: 'var(--space-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-lg)', padding: 'var(--space-lg)' }} onClick={switchRole}>
            <RefreshCw size={20} color="var(--primary)" />
            <span style={{ flex: 1, fontSize: '0.9375rem', fontWeight: 500 }}>{t('switch_anytime')}</span>
            <ChevronRight size={16} color="var(--text-tertiary)" />
          </div>

          {isWorker && (
            <div className="card" style={{ marginBottom: 'var(--space-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-lg)', padding: 'var(--space-lg)' }} onClick={() => navigate('/learn')}>
              <Award size={20} color="var(--amber)" />
              <span style={{ flex: 1, fontSize: '0.9375rem', fontWeight: 500 }}>{t('skills_certified')}</span>
              <ChevronRight size={16} color="var(--text-tertiary)" />
            </div>
          )}

          {/* Help & Support */}
          <ExpandCard icon={HelpCircle} iconColor="var(--blue)" label="Help & Support">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { q: 'How do I apply for a job?', a: 'Browse jobs from the Jobs tab, tap a listing, and press "Apply for This Job".' },
                { q: 'When do I get paid?', a: 'Payment is released after the customer marks the job complete and rates you.' },
                { q: 'How is Trust Score calculated?', a: 'Based on ratings, completion rate, punctuality, and certifications earned.' },
                { q: 'What is geo-tagged proof?', a: 'A photo with GPS location & timestamp proving you completed the job on-site.' },
              ].map((item, i) => (
                <div key={i} style={{ padding: 12, background: 'var(--surface-dim)', borderRadius: 10 }}>
                  <p style={{ fontWeight: 700, fontSize: '0.8125rem', marginBottom: 4 }}>❓ {item.q}</p>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{item.a}</p>
                </div>
              ))}
            </div>
          </ExpandCard>

          {/* Contact Us */}
          <ExpandCard icon={Shield} iconColor="var(--teal)" label="Contact Us">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px', background: '#EFF6FF', borderRadius: 12, border: '1px solid #BFDBFE' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Mail size={18} color="white" /></div>
                <div>
                  <p style={{ fontSize: '0.75rem', color: '#1D4ED8', fontWeight: 700 }}>Email Support</p>
                  <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1E40AF' }}>support@skillmitra.in</p>
                  <p style={{ fontSize: '0.6875rem', color: '#3B82F6' }}>Reply within 24 hours</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px', background: '#F0FDF4', borderRadius: 12, border: '1px solid #A7F3D0' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: '#16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Phone size={18} color="white" /></div>
                <div>
                  <p style={{ fontSize: '0.75rem', color: '#15803D', fontWeight: 700 }}>Helpline (Toll Free)</p>
                  <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#166534' }}>1800-123-4567</p>
                  <p style={{ fontSize: '0.6875rem', color: '#16A34A' }}>Mon–Sat, 9 AM – 6 PM</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px', background: '#F0FDF4', borderRadius: 12, border: '1px solid #A7F3D0' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><MessageCircle size={18} color="white" /></div>
                <div>
                  <p style={{ fontSize: '0.75rem', color: '#15803D', fontWeight: 700 }}>WhatsApp Support</p>
                  <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#166534' }}>+91 98765 00000</p>
                  <p style={{ fontSize: '0.6875rem', color: '#16A34A' }}>Chat with us anytime</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px', background: '#FFF7ED', borderRadius: 12, border: '1px solid #FDE68A' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: '#D97706', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><MapPin size={18} color="white" /></div>
                <div>
                  <p style={{ fontSize: '0.75rem', color: '#92400E', fontWeight: 700 }}>Office Address</p>
                  <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#78350F', lineHeight: 1.5 }}>SkillMitra Technologies Pvt Ltd, Koramangala 4th Block, Bengaluru – 560034</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px', background: '#F5F3FF', borderRadius: 12, border: '1px solid #DDD6FE' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: '#7C3AED', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Clock size={18} color="white" /></div>
                <div>
                  <p style={{ fontSize: '0.75rem', color: '#5B21B6', fontWeight: 700 }}>Business Hours</p>
                  <p style={{ fontSize: '0.8125rem', color: '#4C1D95' }}>Mon–Fri: 9:00 AM – 7:00 PM</p>
                  <p style={{ fontSize: '0.8125rem', color: '#4C1D95' }}>Saturday: 9:00 AM – 4:00 PM</p>
                  <p style={{ fontSize: '0.6875rem', color: '#7C3AED' }}>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </ExpandCard>

          {/* Settings */}
          <ExpandCard icon={Settings} iconColor="var(--text-secondary)" label="Settings">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>

              <p style={{ fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-tertiary)', marginBottom: 6 }}>Notifications</p>
              {[
                { key: 'notifications', icon: Bell,          label: 'Push Notifications', sub: 'Job updates & alerts' },
                { key: 'jobAlerts',     icon: Briefcase,     label: 'Job Alerts',          sub: 'New jobs near you' },
                { key: 'smsAlerts',     icon: MessageCircle, label: 'SMS Alerts',          sub: 'Text messages for bookings' },
              ].map(item => (
                <div key={item.key} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--outline-variant)' }}>
                  <item.icon size={16} color="var(--text-secondary)" />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>{item.label}</p>
                    <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>{item.sub}</p>
                  </div>
                  <Toggle value={settings[item.key]} onChange={v => setSetting(item.key, v)} />
                </div>
              ))}

              <p style={{ fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-tertiary)', marginTop: 12, marginBottom: 6 }}>Privacy & Display</p>
              {[
                { key: 'darkMode',       icon: Moon,       label: 'Dark Mode',       sub: 'Switch to dark theme' },
                { key: 'locationAccess', icon: Navigation, label: 'Location Access', sub: 'Required for geo-proof & nearby jobs' },
              ].map(item => (
                <div key={item.key} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--outline-variant)' }}>
                  <item.icon size={16} color="var(--text-secondary)" />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>{item.label}</p>
                    <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>{item.sub}</p>
                  </div>
                  <Toggle value={settings[item.key]} onChange={v => setSetting(item.key, v)} />
                </div>
              ))}

              <p style={{ fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-tertiary)', marginTop: 12, marginBottom: 8 }}>Language</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                {['English', 'Kannada', 'Hindi', 'Tamil', 'Telugu'].map(lang => (
                  <button key={lang} onClick={() => setSetting('language', lang)} style={{ padding: '6px 14px', borderRadius: 20, border: settings.language === lang ? 'none' : '1.5px solid var(--outline-variant)', background: settings.language === lang ? 'var(--primary)' : 'var(--surface)', color: settings.language === lang ? 'white' : 'var(--text-secondary)', fontWeight: 600, fontSize: '0.8125rem', cursor: 'pointer' }}>
                    {lang}
                  </button>
                ))}
              </div>

              <p style={{ fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-tertiary)', marginTop: 8, marginBottom: 6 }}>Security</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0' }}>
                <ShieldCheck size={16} color="var(--primary)" />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Account Verified</p>
                  <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>Phone number verified via OTP</p>
                </div>
                <span style={{ fontSize: '0.6875rem', background: '#D1FAE5', color: '#16A34A', padding: '3px 10px', borderRadius: 20, fontWeight: 700 }}>✓ Active</span>
              </div>
            </div>
          </ExpandCard>
        </div>

        {/* Logout */}
        <button className="btn btn-danger btn-block animate-fade-in-up stagger-3" onClick={handleLogout} style={{ marginBottom: 'var(--space-lg)' }}>
          <LogOut size={16} /> {t('logout')}
        </button>

        <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.875rem', color: 'var(--primary)' }}>SkillMitra v1.0</p>
          <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>Bengaluru's Trusted Job Platform</p>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
