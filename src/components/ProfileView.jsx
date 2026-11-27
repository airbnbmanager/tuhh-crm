import React, { useState, useRef } from 'react';
import { User, Shield, Key, Lock, CheckCircle2, AlertTriangle, Eye, EyeOff, Settings, LogOut, Camera, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

export function ProfileView({ currentUser, onOpenAdminSettings, onLogout, onUpdateAvatar }) {
  const [adminPin, setAdminPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [showPinInput, setShowPinInput] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const fileInputRef = useRef(null);

  const isOwner = currentUser?.role === 'Owner' || currentUser?.role === 'SuperAdmin';
  const isCaretaker = currentUser?.role === 'caretaker';

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result;
      if (onUpdateAvatar) onUpdateAvatar(base64);
      setIsUploading(false);
      setSuccessMsg('Profile picture updated successfully!');
      confetti({ particleCount: 35, spread: 60 });
      setTimeout(() => setSuccessMsg(''), 3000);
    };
    reader.readAsDataURL(file);
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    if (adminPin === '2026' || adminPin === '1061' || adminPin === '0928') {
      setUnlocked(true);
      setShowPinInput(false);
    } else {
      alert('⚠️ Incorrect SuperAdmin PIN! Access restricted.');
    }
  };

  return (
    <div style={{ padding: '20px 16px', maxWidth: '780px', margin: '0 auto' }}>
      {/* Profile Header Card */}
      <div style={{
        background: isCaretaker 
          ? 'linear-gradient(135deg, #0369A1 0%, #0284C7 100%)' 
          : 'linear-gradient(135deg, #BE123C 0%, #E11D48 100%)',
        borderRadius: '24px',
        padding: '24px',
        color: '#FFFFFF',
        marginBottom: '20px',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ position: 'relative', width: '68px', height: '68px', flexShrink: 0 }}>
            <div style={{
              width: '68px',
              height: '68px',
              borderRadius: '50%',
              border: '3px solid #FFFFFF',
              overflow: 'hidden',
              background: '#FFE4E6',
              boxShadow: '0 4px 14px rgba(0,0,0,0.2)'
            }}>
              <img
                src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}
                alt={currentUser?.name || "User"}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Camera Floating Upload Button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="tactile-btn"
              style={{
                position: 'absolute',
                bottom: '-2px',
                right: '-2px',
                background: '#FFFFFF',
                color: isCaretaker ? '#0284C7' : '#E11D48',
                border: 'none',
                borderRadius: '50%',
                width: '24px',
                height: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 6px rgba(0,0,0,0.25)'
              }}
              title="Change Profile Photo"
            >
              <Camera size={13} />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </div>

          <div>
            <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#FFE4E6' }}>
              The Unique Haven Homes Pvt Ltd
            </div>
            <h2 style={{ fontSize: '20px', fontWeight: 900, margin: '2px 0 0 0' }}>
              {currentUser?.name || 'Praveen Singh'}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
              <span style={{
                background: 'rgba(255, 255, 255, 0.25)',
                padding: '2px 10px',
                borderRadius: '20px',
                fontSize: '11.5px',
                fontWeight: 800
              }}>
                {isCaretaker ? '🔑 Ground Caretaker' : '👑 Super Admin & Owner'}
              </span>
              <span style={{ fontSize: '11.5px', color: '#FFFFFF' }}>
                {isCaretaker ? `Assigned: ${currentUser?.assignedLocations?.[0] || 'Vikalp Khand'}` : 'All 20 Units'}
              </span>
            </div>
            {/* Quick change photo pill */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="tactile-btn"
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: '1px solid rgba(255,255,255,0.4)',
                borderRadius: '999px',
                padding: '3px 10px',
                fontSize: '11px',
                fontWeight: 700,
                color: '#FFFFFF',
                cursor: 'pointer',
                marginTop: '6px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <Camera size={11} />
              <span>{isUploading ? 'Uploading...' : 'Change DP'}</span>
            </button>
            {successMsg && (
              <span style={{ fontSize: '11px', color: '#86EFAC', fontWeight: 800, marginLeft: '8px' }}>
                ✓ {successMsg}
              </span>
            )}
          </div>
        </div>

        {/* Sign Out Button */}
        <button
          onClick={onLogout}
          className="tactile-btn"
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            color: '#BE123C',
            border: 'none',
            borderRadius: '12px',
            padding: '10px 16px',
            fontSize: '13px',
            fontWeight: 800,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        >
          <LogOut size={16} />
          <span>Sign Out / Switch</span>
        </button>
      </div>

      {/* Role-Based Permissions Guard */}
      <div style={{
        background: '#FFFFFF',
        borderRadius: '20px',
        padding: '20px',
        border: '1.5px solid #E2E8F0',
        marginBottom: '20px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A', margin: 0 }}>
              Role-Based Access Control (RBAC) & Scope
            </h3>
            <p style={{ fontSize: '12px', color: '#64748B', margin: '2px 0 0 0' }}>
              {isCaretaker 
                ? 'Your view is securely restricted to your assigned properties and cleaning duties.' 
                : 'Full power is restricted exclusively to Praveen Singh (SuperAdmin)'}
            </p>
          </div>

          <span style={{ fontSize: '11px', fontWeight: 800, color: '#16A34A', background: '#DCFCE7', padding: '3px 10px', borderRadius: '12px' }}>
            ● Active Profile Guarded
          </span>
        </div>

        {/* Permission Levels Table */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ background: '#FFF1F2', border: '1px solid #FECDD3', padding: '12px', borderRadius: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 800, color: '#BE123C', fontSize: '13px' }}>
                👑 Super Admin (Praveen Singh)
              </span>
              <span style={{ fontSize: '10px', background: '#BE123C', color: '#fff', padding: '2px 6px', borderRadius: '4px', fontWeight: 800 }}>
                FULL POWER
              </span>
            </div>
            <p style={{ fontSize: '12px', color: '#475569', margin: '4px 0 0 0' }}>
              Full access to User Management, WhatsApp Gateway, OD Bank Reconciliation, Website Booking Approvals, Investor P&L.
            </p>
          </div>

          <div style={{ background: '#F0F9FF', border: '1px solid #BAE6FD', padding: '12px', borderRadius: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 800, color: '#0369A1', fontSize: '13px' }}>
                🔑 Caretaker (Arman - Vikalp Khand)
              </span>
              <span style={{ fontSize: '10px', background: '#0284C7', color: '#fff', padding: '2px 6px', borderRadius: '4px', fontWeight: 800 }}>
                ASSIGNED ONLY
              </span>
            </div>
            <p style={{ fontSize: '12px', color: '#475569', margin: '4px 0 0 0' }}>
              Scoped to Vikalp Khand 7 Flats (FLAT110, FLAT202, FLAT402, FLAT117, FLAT116, FLAT113, FLAT106). Financials & bank OD strictly hidden.
            </p>
          </div>

          <div style={{ background: '#FDF4FF', border: '1px solid #F0ABFC', padding: '12px', borderRadius: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 800, color: '#701A75', fontSize: '13px' }}>
                🏡 Caretaker (Aniket - Vishesh Khand & Villas)
              </span>
              <span style={{ fontSize: '10px', background: '#A21CAF', color: '#fff', padding: '2px 6px', borderRadius: '4px', fontWeight: 800 }}>
                ASSIGNED ONLY
              </span>
            </div>
            <p style={{ fontSize: '12px', color: '#475569', margin: '4px 0 0 0' }}>
              Scoped to FLAT108 (Black Beauty) and FLAT104 (Celebrity Garden Villa).
            </p>
          </div>
        </div>

        {/* Master Control Gateway for Owner */}
        {isOwner && (
          <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#0F172A' }}>
                WhatsApp Gateway & Master Automation Hub
              </div>
              <div style={{ fontSize: '11px', color: '#64748B' }}>
                Baileys QR Session, Webhook triggers & group routing
              </div>
            </div>

            <button
              onClick={onOpenAdminSettings}
              className="tactile-btn"
              style={{
                background: '#0F172A',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '10px',
                padding: '8px 14px',
                fontSize: '12px',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              Open Gateway Hub →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
