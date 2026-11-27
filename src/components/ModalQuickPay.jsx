import React, { useState } from 'react';
import { QrCode, CheckCircle2, Copy } from 'lucide-react';
import confetti from 'canvas-confetti';

export function ModalQuickPay({ booking, onClose, onConfirmPayment }) {
  const [copied, setCopied] = useState(false);
  const upiId = 'videoeditorlucknow@okaxis';
  const amount = booking?.due || 5200;

  const handleCopy = () => {
    navigator.clipboard?.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSettled = () => {
    confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
    if (onConfirmPayment) onConfirmPayment(booking, amount);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(15, 23, 42, 0.6)',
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
        maxWidth: '400px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
        padding: '24px',
        textAlign: 'center'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Instant Zero-Fee UPI Payment
          </h3>
          <button onClick={onClose} style={{ background: '#F1F5F9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}>
            ✕
          </button>
        </div>

        <div style={{ fontSize: '13px', color: '#64748B', marginBottom: '12px' }}>
          Booking: <b>{booking?.guestName}</b> ({booking?.property})
        </div>

        <div style={{ fontSize: '26px', fontWeight: 900, color: '#E11D48', marginBottom: '16px' }}>
          ₹{amount.toLocaleString('en-IN')}
        </div>

        {/* UPI QR Display */}
        <div style={{
          background: '#F8FAFC',
          borderRadius: '16px',
          padding: '16px',
          border: '1.5px solid #E2E8F0',
          display: 'inline-block',
          marginBottom: '16px'
        }}>
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=${upiId}%26pn=The%20Unique%20Haven%20Homes%26am=${amount}%26cu=INR`}
            alt="UPI QR Code"
            style={{ width: '180px', height: '180px', display: 'block', borderRadius: '8px' }}
          />
        </div>

        {/* UPI ID Copy Strip */}
        <div 
          onClick={handleCopy}
          className="tactile-btn"
          style={{
            background: '#F1F5F9',
            border: '1px solid #CBD5E1',
            borderRadius: '10px',
            padding: '8px 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '16px',
            cursor: 'pointer'
          }}
        >
          <span style={{ fontSize: '12.5px', fontFamily: 'monospace', fontWeight: 700, color: '#0F172A' }}>
            {upiId}
          </span>
          <span style={{ fontSize: '11px', color: copied ? '#15803D' : '#64748B', fontWeight: 700 }}>
            {copied ? '✓ Copied' : 'Copy UPI'}
          </span>
        </div>

        <button
          onClick={handleSettled}
          className="tactile-btn"
          style={{
            width: '100%',
            background: '#16A34A',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '12px',
            padding: '12px',
            fontWeight: 800,
            fontSize: '13.5px',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)'
          }}
        >
          ✓ Mark Payment Received & Send Receipt
        </button>
      </div>
    </div>
  );
}
