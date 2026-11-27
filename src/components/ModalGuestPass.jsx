import React, { useState } from 'react';
import { MessageCircle, Copy, Check, MapPin, Key, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

export function ModalGuestPass({ booking, onClose }) {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const passMessage = `🛎️ *THE UNIQUE HAVEN HOMES — OFFICIAL GUEST PASS*
━━━━━━━━━━━━━━━━━━━━
✨ *Welcome, ${booking?.guestName || 'Guest'}!*
Your luxury homestay reservation is confirmed.

🏡 *Property:* ${booking?.property || 'The Tehzeeb Nest (FLAT402)'}
📅 *Check-In:* ${booking?.checkIn} (1:00 PM)
📅 *Check-Out:* ${booking?.checkOut} (11:00 AM)
👥 *Guests:* ${booking?.guests || 4} Guests · ${booking?.nights || 2} Nights

🔑 *DIGITAL LOCK PIN:* ${booking?.lockPin || '1061'}#
*(Please touch the lock screen to light up and enter PIN followed by #)*

📍 *Live Google Maps Location:*
https://maps.app.goo.gl/b8YjBduoQxa98QhT6

👤 *On-Ground Caretaker:* Arman (Chinhat) - 8467080284
━━━━━━━━━━━━━━━━━━━━
*The Unique Haven Homes Property Management*`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(passMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    setSent(true);
    const cleanPhone = (booking?.phone || '').replace(/[^0-9]/g, '');
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(passMessage)}`;
    window.open(url, '_blank');
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 1500);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 200,
      padding: '16px'
    }}>
      <div style={{
        background: '#FFFFFF',
        borderRadius: '24px',
        width: '100%',
        maxWidth: '460px',
        maxHeight: '92vh',
        overflowY: 'auto',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
        padding: '24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A', margin: 0 }}>
              Official Luxury Guest Pass
            </h3>
            <p style={{ fontSize: '12px', color: '#64748B', margin: '2px 0 0 0' }}>
              Ready to send directly to {booking?.guestName}
            </p>
          </div>
          <button onClick={onClose} style={{ background: '#F1F5F9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}>
            ✕
          </button>
        </div>

        {/* Formatted Pass Preview */}
        <div style={{
          background: '#F8FAFC',
          borderRadius: '16px',
          padding: '16px',
          border: '1.5px solid #E2E8F0',
          fontSize: '12.5px',
          lineHeight: '1.55',
          color: '#1E293B',
          whiteSpace: 'pre-line',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          textAlign: 'left',
          marginBottom: '16px',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
        }}>
          {passMessage}
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handleCopy}
            className="tactile-btn"
            style={{
              flex: 1,
              background: '#F1F5F9',
              border: '1px solid #CBD5E1',
              color: '#334155',
              borderRadius: '12px',
              padding: '12px',
              fontWeight: 700,
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            {copied ? <Check size={16} color="#15803D" /> : <Copy size={16} />}
            <span>{copied ? 'Copied!' : 'Copy Text'}</span>
          </button>

          <button
            onClick={handleWhatsApp}
            className="tactile-btn"
            style={{
              flex: 1.5,
              background: '#16A34A',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '12px',
              padding: '12px',
              fontWeight: 800,
              fontSize: '13.5px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              boxShadow: '0 4px 12px rgba(22, 163, 74, 0.3)'
            }}
          >
            <MessageCircle size={18} />
            <span>{sent ? 'Sent!' : 'Send on WhatsApp'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
