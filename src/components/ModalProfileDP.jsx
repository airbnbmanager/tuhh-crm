import React, { useRef, useState } from 'react';
import { X, Camera, LogOut, ShieldCheck, User, Building2, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

export function ModalProfileDP({ 
  currentUser, 
  onClose, 
  onUpdateAvatar, 
  onLogout 
}) {
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result;
      onUpdateAvatar(base64);
      setIsUploading(false);
      setSuccessMsg('Profile photo updated successfully!');
      confetti({ particleCount: 30, spread: 60 });
      setTimeout(() => setSuccessMsg(''), 3000);
    };
    reader.readAsDataURL(file);
  };

  const isOwner = currentUser?.role === 'Owner' || currentUser?.role === 'SuperAdmin';
  const isCaretaker = currentUser?.role === 'caretaker';

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '16px'
    }}>
      <div style={{
        background: '#FFFFFF',
        width: '100%',
        maxWidth: '420px',
        borderRadius: '26px',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)',
        overflow: 'hidden',
        animation: 'fadeIn 0.2s ease-out'
      }}>
        {/* Header */}
        <div style={{
          padding: '18px 20px',
          borderBottom: '1px solid #E2E8F0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: isCaretaker 
            ? 'linear-gradient(135deg, #0369A1, #0284C7)' 
            : 'linear-gradient(135deg, #BE123C, #E11D48)',
          color: '#FFFFFF'
        }}>
          <div>
            <h3 style={{ fontSize: '17px', fontWeight: 900, margin: 0 }}>
              Profile & Account
            </h3>
            <span style={{ fontSize: '11px', color: '#FFE4E6' }}>
              The Unique Haven Homes CRM
            </span>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Avatar & Photo Upload Center */}
        <div style={{ padding: '24px 20px', textAlign: 'center' }}>
          <div style={{ position: 'relative', width: '96px', height: '96px', margin: '0 auto 14px auto' }}>
            <div style={{
              width: '96px',
              height: '96px',
              borderRadius: '50%',
              border: '3px solid #E11D48',
              overflow: 'hidden',
              boxShadow: '0 4px 18px rgba(0,0,0,0.15)',
              background: '#FFE4E6'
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
                bottom: '0',
                right: '0',
                background: '#E11D48',
                color: '#FFFFFF',
                border: '2px solid #FFFFFF',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
              }}
              title="Upload new profile photo"
            >
              <Camera size={16} />
            </button>

            {/* Hidden HTML File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </div>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="tactile-btn"
            style={{
              background: '#F1F5F9',
              border: '1px solid #CBD5E1',
              color: '#334155',
              padding: '6px 14px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: 800,
              cursor: 'pointer',
              marginBottom: '10px'
            }}
          >
            {isUploading ? 'Uploading Photo...' : '📷 Change Profile Picture'}
          </button>

          {successMsg && (
            <div style={{ fontSize: '11.5px', color: '#15803D', fontWeight: 800, marginBottom: '10px' }}>
              ✓ {successMsg}
            </div>
          )}

          <h3 style={{ fontSize: '19px', fontWeight: 900, color: '#0F172A', margin: '4px 0 2px 0' }}>
            {currentUser?.name || 'Praveen Singh'}
          </h3>
          <div style={{ fontSize: '12.5px', color: '#64748B', marginBottom: '8px' }}>
            {currentUser?.email || 'praveen@uniquehavenhomestay.com'}
          </div>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: isCaretaker ? '#E0F2FE' : '#FFE4E6',
            color: isCaretaker ? '#0369A1' : '#BE123C',
            padding: '4px 12px',
            borderRadius: '999px',
            fontSize: '11.5px',
            fontWeight: 800
          }}>
            {isCaretaker ? '🔑 Ground Caretaker' : '👑 SuperAdmin (Full Power)'}
          </div>

          {/* Scope details */}
          <div style={{
            background: '#F8FAFC',
            borderRadius: '14px',
            padding: '12px',
            border: '1px solid #E2E8F0',
            marginTop: '16px',
            textAlign: 'left',
            fontSize: '12px',
            color: '#475569'
          }}>
            <div style={{ fontWeight: 800, color: '#0F172A', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Building2 size={14} color="#E11D48" />
              <span>Assigned Property Access</span>
            </div>
            <div>
              {isCaretaker 
                ? `Scoped to ${currentUser?.assignedLocations?.[0] || 'Vikalp Khand'} flats only.` 
                : 'All 20 Luxury Homestays & Serviced Residences in Lucknow.'}
            </div>
          </div>

          {/* Prominent Red Sign Out Button */}
          <button
            onClick={() => {
              onClose();
              onLogout();
            }}
            className="tactile-btn"
            style={{
              width: '100%',
              background: '#FEE2E2',
              color: '#DC2626',
              border: '1.5px solid #FCA5A5',
              borderRadius: '14px',
              padding: '13px',
              fontSize: '14px',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              marginTop: '18px'
            }}
          >
            <LogOut size={17} />
            <span>Sign Out of Account</span>
          </button>
        </div>
      </div>
    </div>
  );
}
