import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Shield, Phone, ArrowRight } from 'lucide-react';
import { auth } from '../firebase/config';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';

export default function LoginPage() {
  const { setIsLoggedIn, role, language, setLanguage, t } = useApp();
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);

  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response) => {
          // reCAPTCHA solved, allow signInWithPhoneNumber.
        }
      });
    }
  };

  const handleSendOtp = async () => {
    if (phone.length === 10) {
      if (phone === '9999999999') {
        // Demo mode bypass
        setOtpSent(true);
        return;
      }
      
      setupRecaptcha();
      const phoneNumber = "+91" + phone;
      const appVerifier = window.recaptchaVerifier;

      try {
        const result = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
        setConfirmationResult(result);
        setOtpSent(true);
      } catch (error) {
        console.error("Error sending SMS", error);
        alert("Failed to send SMS. Make sure your Firebase config is correct and Phone Auth is enabled.");
        // Fallback for demo purposes if firebase fails
        setOtpSent(true); 
      }
    }
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const navigateToDashboard = () => {
    if (role === 'worker' || role === 'employer') navigate('/worker');
    else navigate('/customer'); 
  };

  const handleVerify = async () => {
    setVerifying(true);
    const code = otp.join('');
    
    if (phone === '9999999999' || !confirmationResult) {
      // Demo bypass or fallback
      setTimeout(() => {
        setIsLoggedIn(true);
        navigateToDashboard();
      }, 800);
      return;
    }

    try {
      if (confirmationResult) {
        const userCredential = await confirmationResult.confirm(code);
        console.log("User signed in:", userCredential.user);
        setIsLoggedIn(true);
        navigateToDashboard();
      }
    } catch (error) {
      console.error("Invalid OTP", error);
      alert("Invalid OTP code. Please try again.");
      setVerifying(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', padding: 'var(--space-2xl)', background: 'var(--bg)' }}>
      {/* Back to Language Selection */}
      <button 
        onClick={() => navigate('/')} 
        style={{ 
          background: 'none', border: 'none', padding: '8px', cursor: 'pointer',
          display: 'flex', alignItems: 'center', color: 'var(--text-secondary)',
          alignSelf: 'flex-start', marginBottom: 'var(--space-md)'
        }}
      >
        <span style={{ fontSize: '1.2rem', marginRight: '4px' }}>←</span> Back
      </button>
      {/* Logo */}
      <div className="animate-fade-in-up" style={{ textAlign: 'center', paddingTop: 'var(--space-4xl)', marginBottom: 'var(--space-4xl)' }}>
        <div style={{
          width: 72, height: 72, borderRadius: 'var(--radius-xl)', margin: '0 auto var(--space-lg)',
          background: 'linear-gradient(135deg, var(--primary), var(--primary-container))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 8px 30px rgba(13, 148, 136, 0.3)',
        }}>
          <Shield size={36} color="white" />
        </div>
        <h1 style={{ fontSize: '1.75rem', marginBottom: 'var(--space-sm)' }}>SkillMitra</h1>
        <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>{t('subtitle')}</p>
      </div>

      {/* Phone Input */}
      <div className="animate-fade-in-up stagger-1" style={{ marginBottom: 'var(--space-2xl)' }}>
        <label style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 'var(--space-sm)', display: 'block' }}>
          {t('phone_label')}
        </label>
        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
          <div style={{
            padding: 'var(--space-md) var(--space-md)',
            background: 'var(--surface-dim)', borderRadius: 'var(--radius-md)',
            display: 'flex', alignItems: 'center', gap: 'var(--space-xs)',
            fontSize: '0.9375rem', fontWeight: 600, whiteSpace: 'nowrap',
          }}>
            🇮🇳 +91
          </div>
          <input
            type="tel"
            className="input-field"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
            maxLength={10}
            style={{ flex: 1 }}
          />
        </div>
      </div>

      {!otpSent ? (
        <button
          className="btn btn-primary btn-block animate-fade-in-up stagger-2"
          onClick={handleSendOtp}
          disabled={phone.length < 10}
          style={{ opacity: phone.length < 10 ? 0.5 : 1 }}
        >
          <Phone size={18} /> {t('send_otp')}
        </button>
      ) : (
        <div className="animate-fade-in-up">
          <label style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 'var(--space-md)', display: 'block' }}>
            {t('enter_otp')}
          </label>
          <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', marginBottom: 'var(--space-2xl)' }}>
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                type="tel"
                className="input-field"
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                maxLength={1}
                style={{
                  width: 44, height: 52, textAlign: 'center',
                  fontSize: '1.125rem', fontWeight: 700,
                  fontFamily: 'var(--font-display)',
                }}
              />
            ))}
          </div>
          <button
            className="btn btn-primary btn-block"
            onClick={handleVerify}
            disabled={otp.some(d => !d) || verifying}
            style={{ opacity: otp.some(d => !d) ? 0.5 : 1 }}
          >
            {verifying ? '...' : t('verify_otp')}
            {!verifying && <ArrowRight size={18} />}
          </button>
          <button
            style={{
              background: 'none', border: 'none', color: 'var(--primary)',
              fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer',
              margin: 'var(--space-lg) auto', display: 'block',
            }}
            onClick={() => { setOtpSent(false); setOtp(['', '', '', '', '', '']); }}
          >
            {t('change_number')}
          </button>
        </div>
      )}

      {/* Trust Stats */}
      <div className="animate-fade-in-up stagger-3" style={{ display: 'flex', gap: 'var(--space-lg)', justifyContent: 'center', marginTop: 'auto', paddingTop: 'var(--space-4xl)' }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.125rem', color: 'var(--primary)' }}>10,000+</p>
          <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>{t('verified_workers')}</p>
        </div>
        <div style={{ width: 1, background: 'var(--outline-variant)' }} />
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.125rem', color: 'var(--primary)' }}>50,000+</p>
          <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>{t('jobs_completed')}</p>
        </div>
      </div>

      <p style={{ textAlign: 'center', fontSize: '0.6875rem', color: 'var(--text-tertiary)', marginTop: 'var(--space-2xl)' }}>
        By continuing, you agree to our Terms & Privacy Policy
      </p>
      
      {/* Hidden Recaptcha */}
      <div id="recaptcha-container"></div>
    </div>
  );
}
