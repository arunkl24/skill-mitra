import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Wrench, Home, ArrowRight, Users } from 'lucide-react';

export default function RoleSelectionPage() {
  const { role, selectRole, t } = useApp();
  const navigate = useNavigate();

  const handleContinue = () => {
    if (!role) return;
    navigate('/login');
  };

  const handleRoleSelect = (selectedRole) => {
    selectRole(selectedRole);
  };


  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', padding: 'var(--space-2xl)' }}>
      <div className="animate-fade-in-up" style={{ textAlign: 'center', paddingTop: 'var(--space-4xl)', marginBottom: 'var(--space-3xl)' }}>
        <h1 style={{ marginBottom: 'var(--space-sm)', fontSize: '1.5rem' }}>{t('select_role')}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{t('switch_anytime')}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)', marginBottom: 'var(--space-3xl)' }}>
        {/* Worker Card */}
        <div
          className="card animate-fade-in-up stagger-1"
          onClick={() => handleRoleSelect('worker')}
          style={{
            cursor: 'pointer',
            border: role === 'worker' ? '2px solid var(--primary)' : '2px solid transparent',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {role === 'worker' && (
            <div style={{
              position: 'absolute', top: 0, right: 0,
              background: 'var(--primary)', color: 'white',
              padding: '4px 12px', borderRadius: '0 0 0 var(--radius-md)',
              fontSize: '0.6875rem', fontWeight: 700,
            }}>
              {t('selected')}
            </div>
          )}
          <div style={{ display: 'flex', gap: 'var(--space-lg)', alignItems: 'center' }}>
            <div style={{
              width: 64, height: 64, borderRadius: 'var(--radius-lg)',
              background: role === 'worker' ? 'var(--primary-50)' : 'var(--surface-dim)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'var(--transition-normal)',
            }}>
              <Wrench size={28} color={role === 'worker' ? 'var(--primary)' : 'var(--text-tertiary)'} />
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ marginBottom: 4 }}>{t('i_am_worker')}</h3>
              <p style={{ fontSize: '0.8125rem' }}>{t('worker_desc')}</p>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', marginTop: 'var(--space-lg)' }}>
            {['⚡ Electrician', '🔧 Plumber', '🧹 Cleaner', '📦 Helper', '🍳 Cooking', '🪚 Carpenter'].map(s => (
              <span key={s} className="chip chip-teal" style={{ fontSize: '0.6875rem' }}>{s}</span>
            ))}
          </div>
        </div>

        {/* Customer Card */}
        <div
          className="card animate-fade-in-up stagger-2"
          onClick={() => handleRoleSelect('customer')}
          style={{
            cursor: 'pointer',
            border: role === 'customer' ? '2px solid var(--primary)' : '2px solid transparent',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {role === 'customer' && (
            <div style={{
              position: 'absolute', top: 0, right: 0,
              background: 'var(--primary)', color: 'white',
              padding: '4px 12px', borderRadius: '0 0 0 var(--radius-md)',
              fontSize: '0.6875rem', fontWeight: 700,
            }}>
              {t('selected')}
            </div>
          )}
          <div style={{ display: 'flex', gap: 'var(--space-lg)', alignItems: 'center' }}>
            <div style={{
              width: 64, height: 64, borderRadius: 'var(--radius-lg)',
              background: role === 'customer' ? 'var(--primary-50)' : 'var(--surface-dim)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'var(--transition-normal)',
            }}>
              <Home size={28} color={role === 'customer' ? 'var(--primary)' : 'var(--text-tertiary)'} />
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ marginBottom: 4 }}>{t('i_need_help')}</h3>
              <p style={{ fontSize: '0.8125rem' }}>{t('customer_desc')}</p>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', marginTop: 'var(--space-lg)' }}>
            {['🏠 Home Repair', '🧹 Cleaning', '📦 Moving', '🎨 Painting'].map(s => (
              <span key={s} className="chip chip-teal" style={{ fontSize: '0.6875rem' }}>{s}</span>
            ))}
          </div>
        </div>

        {/* Employer Card */}
        <div
          className="card animate-fade-in-up stagger-3"
          onClick={() => handleRoleSelect('employer')}
          style={{
            cursor: 'pointer',
            border: role === 'employer' ? '2px solid var(--primary)' : '2px solid transparent',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {role === 'employer' && (
            <div style={{
              position: 'absolute', top: 0, right: 0,
              background: 'var(--primary)', color: 'white',
              padding: '4px 12px', borderRadius: '0 0 0 var(--radius-md)',
              fontSize: '0.6875rem', fontWeight: 700,
            }}>
              {t('selected')}
            </div>
          )}
          <div style={{ display: 'flex', gap: 'var(--space-lg)', alignItems: 'center' }}>
            <div style={{
              width: 64, height: 64, borderRadius: 'var(--radius-lg)',
              background: role === 'employer' ? 'var(--primary-50)' : 'var(--surface-dim)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'var(--transition-normal)',
            }}>
              <Users size={28} color={role === 'employer' ? 'var(--primary)' : 'var(--text-tertiary)'} />
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ marginBottom: 4 }}>{t('i_am_employer')}</h3>
              <p style={{ fontSize: '0.8125rem' }}>{t('employee_desc')}</p>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', marginTop: 'var(--space-lg)' }}>
            {['💼 Business', '🏢 Office Staff', '👷 Construction', '🚚 Bulk Hiring'].map(s => (
              <span key={s} className="chip chip-teal" style={{ fontSize: '0.6875rem' }}>{s}</span>
            ))}
          </div>
        </div>
      </div>

      <button
        className="btn btn-primary btn-block animate-fade-in-up stagger-3"
        onClick={handleContinue}
        disabled={!role}
        style={{ opacity: !role ? 0.5 : 1, marginTop: 'auto' }}
      >
        {t('continue')} <ArrowRight size={18} />
      </button>
    </div>
  );
}
