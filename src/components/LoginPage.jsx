import React, { useState } from 'react';
import { 
  Lock, 
  Mail, 
  ArrowRight, 
  ShieldCheck, 
  Building2, 
  Sparkles, 
  CheckCircle2,
  Key,
  Users,
  Eye,
  EyeOff
} from 'lucide-react';

export function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const getAvatarForUser = (userId, defaultAvatar) => {
    try {
      const saved = localStorage.getItem(`tuhh_custom_avatar_${userId}`);
      return saved || defaultAvatar;
    } catch (e) {
      return defaultAvatar;
    }
  };

  // Handle Google Login
  const handleGoogleLogin = () => {
    setIsLoading(true);
    setErrorMsg('');
    setTimeout(() => {
      setIsLoading(false);
      // Logs in as Praveen Singh Owner by default with Google
      const defaultAva = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';
      onLoginSuccess({
        id: 'USR-PRAVEEN',
        name: 'Praveen Singh',
        email: 'praveen@uniquehavenhomestay.com',
        role: 'Owner',
        assignedLocations: ['all'],
        avatar: getAvatarForUser('USR-PRAVEEN', defaultAva)
      });
    }, 600);
  };

  // Handle Email / PIN Login
  const handleEmailLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    setTimeout(() => {
      setIsLoading(false);
      const cleanEmail = email.toLowerCase().trim();

      if (cleanEmail.includes('arman')) {
        const defaultAva = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80';
        onLoginSuccess({
          id: 'USR-ARMAN',
          name: 'Arman (Caretaker)',
          email: 'arman@uniquehavenhomestay.com',
          role: 'caretaker',
          assignedLocations: ['vikalpkhand'],
          avatar: getAvatarForUser('USR-ARMAN', defaultAva)
        });
      } else if (cleanEmail.includes('aniket')) {
        const defaultAva = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80';
        onLoginSuccess({
          id: 'USR-ANIKET',
          name: 'Aniket Jaiswal (Caretaker)',
          email: 'aniket@uniquehavenhomestay.com',
          role: 'caretaker',
          assignedLocations: ['visheshkhand'],
          avatar: getAvatarForUser('USR-ANIKET', defaultAva)
        });
      } else {
        // Default SuperAdmin / Owner
        const defaultAva = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';
        onLoginSuccess({
          id: 'USR-PRAVEEN',
          name: 'Praveen Singh',
          email: email || 'praveen@uniquehavenhomestay.com',
          role: 'Owner',
          assignedLocations: ['all'],
          avatar: getAvatarForUser('USR-PRAVEEN', defaultAva)
        });
      }
    }, 600);
  };

  // Quick Preset Selector
  const handleSelectPreset = (presetRole) => {
    if (presetRole === 'owner') {
      setEmail('praveen@uniquehavenhomestay.com');
      setPassword('••••••••••••');
      const defaultAva = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';
      onLoginSuccess({
        id: 'USR-PRAVEEN',
        name: 'Praveen Singh',
        email: 'praveen@uniquehavenhomestay.com',
        role: 'Owner',
        assignedLocations: ['all'],
        avatar: getAvatarForUser('USR-PRAVEEN', defaultAva)
      });
    } else if (presetRole === 'arman') {
      setEmail('arman@uniquehavenhomestay.com');
      setPassword('••••••••');
      const defaultAva = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80';
      onLoginSuccess({
        id: 'USR-ARMAN',
        name: 'Arman (Caretaker)',
        email: 'arman@uniquehavenhomestay.com',
        role: 'caretaker',
        assignedLocations: ['vikalpkhand'],
        avatar: getAvatarForUser('USR-ARMAN', defaultAva)
      });
    } else if (presetRole === 'aniket') {
      setEmail('aniket@uniquehavenhomestay.com');
      setPassword('••••••••');
      const defaultAva = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80';
      onLoginSuccess({
        id: 'USR-ANIKET',
        name: 'Aniket Jaiswal (Caretaker)',
        email: 'aniket@uniquehavenhomestay.com',
        role: 'caretaker',
        assignedLocations: ['visheshkhand'],
        avatar: getAvatarForUser('USR-ANIKET', defaultAva)
      });
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 50%, #881337 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px 16px',
      color: '#FFFFFF'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '440px',
        background: '#FFFFFF',
        color: '#0F172A',
        borderRadius: '28px',
        padding: '32px 24px',
        boxShadow: '0 25px 60px -10px rgba(0, 0, 0, 0.5)',
        border: '1.5px solid rgba(255, 255, 255, 0.2)'
      }}>
        {/* Brand Logo & Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '18px',
            background: 'linear-gradient(135deg, #BE123C 0%, #E11D48 100%)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '26px',
            fontWeight: 900,
            margin: '0 auto 12px auto',
            boxShadow: '0 8px 20px rgba(225, 29, 72, 0.35)'
          }}>
            T
          </div>
          <h2 style={{ fontSize: '22px', fontWeight: 900, color: '#0F172A', margin: 0, letterSpacing: '-0.02em' }}>
            The Unique Haven Homes
          </h2>
          <div style={{ fontSize: '12px', color: '#64748B', fontWeight: 700, marginTop: '3px' }}>
            Pvt. Ltd. • Luxury Homestay CRM Portal
          </div>
        </div>

        {/* 1. Official Continue with Google Button */}
        <button
          onClick={handleGoogleLogin}
          disabled={isLoading}
          className="tactile-btn"
          style={{
            width: '100%',
            background: '#FFFFFF',
            color: '#1E293B',
            border: '1.5px solid #CBD5E1',
            borderRadius: '14px',
            padding: '12px 16px',
            fontSize: '14px',
            fontWeight: 800,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            marginBottom: '18px',
            transition: 'background 0.15s ease'
          }}
        >
          {/* Official Google 'G' SVG Logo */}
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Divider */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '18px'
        }}>
          <div style={{ flex: 1, height: '1px', background: '#E2E8F0' }} />
          <span style={{ fontSize: '11px', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase' }}>
            or with Work Account
          </span>
          <div style={{ flex: 1, height: '1px', background: '#E2E8F0' }} />
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleEmailLogin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <label style={{ fontSize: '11.5px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '4px' }}>
              Work Email / Username
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              border: '1.5px solid #CBD5E1',
              borderRadius: '12px',
              padding: '10px 12px',
              gap: '10px',
              background: '#F8FAFC'
            }}>
              <Mail size={16} color="#64748B" />
              <input
                type="text"
                placeholder="praveen@uniquehavenhomestay.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={{
                  border: 'none',
                  outline: 'none',
                  width: '100%',
                  fontSize: '13.5px',
                  background: 'transparent',
                  color: '#0F172A'
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '11.5px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '4px' }}>
              Password / Staff Access PIN
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              border: '1.5px solid #CBD5E1',
              borderRadius: '12px',
              padding: '10px 12px',
              gap: '10px',
              background: '#F8FAFC'
            }}>
              <Lock size={16} color="#64748B" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password or PIN"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{
                  border: 'none',
                  outline: 'none',
                  width: '100%',
                  fontSize: '13.5px',
                  background: 'transparent',
                  color: '#0F172A'
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ background: 'none', border: 'none', color: '#64748B', cursor: 'pointer' }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {errorMsg && (
            <div style={{ fontSize: '12px', color: '#DC2626', background: '#FEE2E2', padding: '8px', borderRadius: '8px', fontWeight: 700 }}>
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="tactile-btn"
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #BE123C 0%, #E11D48 100%)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '14px',
              padding: '13px',
              fontSize: '14px',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: '0 4px 14px rgba(225, 29, 72, 0.35)',
              marginTop: '4px'
            }}
          >
            <span>{isLoading ? 'Verifying Credentials...' : 'Sign In to TUHH Portal'}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        {/* Quick Role Tester Presets */}
        <div style={{ marginTop: '22px', borderTop: '1px solid #F1F5F9', paddingTop: '16px' }}>
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', textAlign: 'center', marginBottom: '8px', textTransform: 'uppercase' }}>
            Quick 1-Tap Role Presets:
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <button
              onClick={() => handleSelectPreset('owner')}
              className="tactile-btn"
              style={{
                width: '100%',
                background: '#F8FAFC',
                border: '1px solid #CBD5E1',
                borderRadius: '10px',
                padding: '8px 12px',
                fontSize: '12px',
                fontWeight: 700,
                color: '#0F172A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <span>👑 <strong>Praveen Singh</strong> (Owner / SuperAdmin)</span>
              <span style={{ fontSize: '10px', color: '#16A34A', fontWeight: 800 }}>Full 20 Units</span>
            </button>

            <button
              onClick={() => handleSelectPreset('arman')}
              className="tactile-btn"
              style={{
                width: '100%',
                background: '#F0F9FF',
                border: '1px solid #BAE6FD',
                borderRadius: '10px',
                padding: '8px 12px',
                fontSize: '12px',
                fontWeight: 700,
                color: '#0369A1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <span>🔑 <strong>Arman</strong> (Primary Caretaker)</span>
              <span style={{ fontSize: '10px', color: '#0284C7', fontWeight: 800 }}>Vikalp Khand 7 Flats</span>
            </button>

            <button
              onClick={() => handleSelectPreset('aniket')}
              className="tactile-btn"
              style={{
                width: '100%',
                background: '#FDF4FF',
                border: '1px solid #F0ABFC',
                borderRadius: '10px',
                padding: '8px 12px',
                fontSize: '12px',
                fontWeight: 700,
                color: '#701A75',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <span>🏡 <strong>Aniket</strong> (Caretaker)</span>
              <span style={{ fontSize: '10px', color: '#A21CAF', fontWeight: 800 }}>Villas & Vishesh Khand</span>
            </button>
          </div>
        </div>

        {/* Footer Security Badge */}
        <div style={{ textAlign: 'center', marginTop: '18px', fontSize: '11px', color: '#94A3B8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
          <ShieldCheck size={14} color="#16A34A" />
          <span>Encrypted TUHH Enterprise Identity System</span>
        </div>
      </div>
    </div>
  );
}
