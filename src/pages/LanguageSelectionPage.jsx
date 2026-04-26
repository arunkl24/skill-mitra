import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Shield } from 'lucide-react';

export default function LanguageSelectionPage() {
  const { language, setLanguage } = useApp();
  const navigate = useNavigate();

  const languages = [
    { id: 'hi', native: 'हिंदी', english: 'Hindi' },
    { id: 'ta', native: 'தமிழ்', english: 'Tamil' },
    { id: 'te', native: 'తెలుగు', english: 'Telugu' },
    { id: 'kn', native: 'ಕನ್ನಡ', english: 'Kannada' },
    { id: 'en', native: 'English', english: 'English' }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', padding: 'var(--space-2xl)', background: '#F8F9F5' }}>
      
      {/* Logo */}
      <div className="animate-fade-in-up" style={{ textAlign: 'center', paddingTop: 'var(--space-xl)', marginBottom: 'var(--space-2xl)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <div style={{
            width: 40, height: 40, borderRadius: '12px',
            background: 'var(--primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Shield size={24} color="white" />
          </div>
          <h1 style={{ fontSize: '1.5rem', color: 'var(--primary-dark)', margin: 0, fontWeight: 700 }}>SkillMitra</h1>
        </div>
      </div>

      <div className="animate-fade-in-up stagger-1" style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '8px', color: '#1F2937' }}>Choose Your Language</h2>
        <p style={{ fontSize: '0.9375rem', color: '#6B7280' }}>Select your preferred language</p>
      </div>

      <div className="animate-fade-in-up stagger-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)', marginBottom: 'auto' }}>
        {languages.map((lang) => (
          <button
            key={lang.id}
            onClick={() => setLanguage(lang.id)}
            style={{
              padding: 'var(--space-xl) var(--space-md)',
              borderRadius: '16px',
              border: language === lang.id ? '2px solid var(--primary)' : '2px solid transparent',
              background: 'white',
              boxShadow: language === lang.id ? '0 4px 12px rgba(13, 148, 136, 0.15)' : '0 2px 8px rgba(0,0,0,0.05)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1F2937', marginBottom: '4px' }}>
              {lang.native}
            </span>
            <span style={{ fontSize: '0.8125rem', color: '#6B7280' }}>
              {lang.english}
            </span>
          </button>
        ))}
      </div>

      <div className="animate-fade-in-up stagger-3" style={{ marginTop: 'var(--space-3xl)' }}>
        <button
          className="btn btn-primary btn-block"
          onClick={() => navigate('/select-role')}
          style={{ padding: '16px', fontSize: '1rem', borderRadius: '100px' }}
        >
          → Continue
        </button>
      </div>
    </div>
  );
}
