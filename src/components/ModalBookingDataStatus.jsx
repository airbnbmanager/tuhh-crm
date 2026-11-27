import React, { useState } from 'react';
import { 
  X, 
  MessageCircle, 
  Copy, 
  Check, 
  Share2, 
  Calendar, 
  Building2, 
  AlertCircle,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

export function ModalBookingDataStatus({ 
  bookings, 
  properties, 
  onClose,
  selectedDate = '2026-11-26'
}) {
  const [copied, setCopied] = useState(false);
  const [includeVillas, setIncludeVillas] = useState(true);
  const [vacantLabel, setVacantLabel] = useState('Khali');

  // Blossom Skyline units 101-501 (as in the user's booking data group format)
  const blossomUnits = [
    { num: '101', code: 'FLAT117', name: 'RedRose Palace' },
    { num: '102', code: 'FLAT108', name: 'Black Beauty' },
    { num: '201', code: 'FLAT116', name: 'The Dark Blue' },
    { num: '202', code: 'FLAT202', name: 'The Brown' },
    { num: '301', code: 'FLAT106', name: 'The Light Green' },
    { num: '302', code: 'FLAT113', name: 'The Brown Flat' },
    { num: '401', code: 'FLAT401', name: 'The Nawabi Stay' },
    { num: '402', code: 'FLAT402', name: 'The Tehzeeb Nest' },
    { num: '501', code: 'FLAT501', name: 'Starlight PentHouse' }
  ];

  // Villas list
  const villaUnits = [
    { num: 'VIL-101', code: 'FLAT110', name: 'Gomti Grand Villa' },
    { num: 'VIL-104', code: 'FLAT104', name: 'Celebrity Garden Villa' }
  ];

  // Find booking for unit on selected date
  const getUnitStatus = (unit) => {
    const b = bookings.find(item => {
      const match = item.property.includes(unit.code) || item.property.includes(unit.name);
      if (!match) return false;
      return selectedDate >= item.checkIn && selectedDate <= item.checkOut;
    });

    if (!b) {
      return { isVacant: true, text: `${unit.num} – ${vacantLabel}` };
    }

    const totalFmt = '₹' + b.amount.toLocaleString('en-IN');
    const pendingFmt = '₹' + b.due.toLocaleString('en-IN');

    if (b.due === 0 && b.amount > 0) {
      return { 
        isVacant: false, 
        hasDue: false,
        text: `${unit.num} – ${b.guestName} | ${totalFmt} / ₹0 ✅`,
        guest: b.guestName,
        total: b.amount,
        due: 0
      };
    } else {
      return { 
        isVacant: false, 
        hasDue: true,
        text: `${unit.num} – ${b.guestName} | ${totalFmt} / ${pendingFmt} 🔴`,
        guest: b.guestName,
        total: b.amount,
        due: b.due
      };
    }
  };

  // Generate the exact WhatsApp Booking Data group text
  const generateStatusText = () => {
    const lines = [];
    lines.push('📋 *UPDATED BOOKING STATUS*');
    lines.push(`📅 *Date:* ${selectedDate}\n`);

    blossomUnits.forEach(u => {
      const st = getUnitStatus(u);
      lines.push(st.text);
    });

    if (includeVillas) {
      lines.push('\n🏡 *VILLAS & ESTATES*');
      villaUnits.forEach(v => {
        const st = getUnitStatus(v);
        lines.push(st.text);
      });
    }

    lines.push('\n━━━━━━━━━━━━━━━━━━');
    lines.push('The Unique Haven Homes Pvt. Ltd.');
    return lines.join('\n');
  };

  const statusText = generateStatusText();

  const handleCopy = () => {
    navigator.clipboard?.writeText(statusText);
    setCopied(true);
    confetti({ particleCount: 40, spread: 60 });
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(5px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '16px'
    }}>
      <div style={{
        background: '#FFFFFF',
        width: '100%',
        maxWidth: '520px',
        maxHeight: '90vh',
        borderRadius: '24px',
        boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid #E2E8F0',
          background: 'linear-gradient(135deg, #15803D 0%, #16A34A 100%)',
          color: '#FFFFFF',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{
              width: '36px',
              height: '36px',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <MessageCircle size={20} />
            </span>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 900, margin: 0 }}>
                📋 WhatsApp Booking Data Status
              </h3>
              <p style={{ fontSize: '11px', color: '#DCFCE7', margin: '2px 0 0 0' }}>
                1-Click Status for 📒 Booking Data WhatsApp Group
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="tactile-btn"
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

        {/* Options Bar */}
        <div style={{
          padding: '10px 16px',
          background: '#F8FAFC',
          borderBottom: '1px solid #E2E8F0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={14} color="#15803D" />
            <span style={{ fontWeight: 800, color: '#0F172A' }}>{selectedDate}</span>
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontWeight: 700, color: '#475569' }}>
            <input
              type="checkbox"
              checked={includeVillas}
              onChange={e => setIncludeVillas(e.target.checked)}
            />
            <span>Include Villas</span>
          </label>
        </div>

        {/* Status Text Preview Box */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
          <div style={{
            background: '#0F172A',
            color: '#E2E8F0',
            borderRadius: '14px',
            padding: '16px',
            fontFamily: 'monospace',
            fontSize: '13px',
            lineHeight: 1.6,
            whiteSpace: 'pre-wrap',
            boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.5)',
            border: '1px solid #334155'
          }}>
            {statusText}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{
          padding: '14px 20px',
          borderTop: '1px solid #E2E8F0',
          background: '#FFFFFF',
          display: 'flex',
          gap: '10px'
        }}>
          <button
            onClick={handleCopy}
            className="tactile-btn"
            style={{
              flex: 1,
              background: copied ? '#15803D' : '#16A34A',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '12px',
              padding: '12px',
              fontSize: '13.5px',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: '0 4px 12px rgba(22, 163, 74, 0.3)'
            }}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            <span>{copied ? '✓ Copied to Clipboard!' : 'Copy for WhatsApp Group'}</span>
          </button>

          <a
            href={`https://wa.me/?text=${encodeURIComponent(statusText)}`}
            target="_blank"
            rel="noreferrer"
            className="tactile-btn"
            style={{
              background: '#0F172A',
              color: '#FFFFFF',
              borderRadius: '12px',
              padding: '12px 18px',
              fontSize: '13.5px',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              textDecoration: 'none'
            }}
          >
            <Share2 size={16} />
            <span>Open WA</span>
          </a>
        </div>
      </div>
    </div>
  );
}
