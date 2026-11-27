import React, { useState } from 'react';
import { X, Check, MessageCircle, Copy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { formatBookingDataGroupAlert } from '../lib/whatsappTemplates';

export function ModalNewBooking({ properties, onClose, onSave }) {
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [property, setProperty] = useState(properties[0]?.name || 'Gomti Grand Villa (110)');
  const [checkIn, setCheckIn] = useState(new Date().toISOString().slice(0, 10));
  const [checkOut, setCheckOut] = useState(new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10));
  const [checkInTime, setCheckInTime] = useState('14:00');
  const [checkOutTime, setCheckOutTime] = useState('11:00');
  const [guests, setGuests] = useState(4);
  const [rate, setRate] = useState(5200);
  const [paid, setPaid] = useState(0);
  const [source, setSource] = useState('Offline');

  // Auto calculate nights
  const d1 = new Date(checkIn);
  const d2 = new Date(checkOut);
  const nights = Math.max(1, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)));
  const totalAmount = nights * rate;
  const due = Math.max(0, totalAmount - paid);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName || !phone) return;

    const newBooking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      guestName,
      phone,
      property,
      checkIn,
      checkOut,
      checkInTime,
      checkOutTime,
      nights,
      guests: Number(guests),
      amount: totalAmount,
      paid: Number(paid),
      due,
      status: 'Upcoming Tomorrow',
      source,
      lockPin: String(Math.floor(1000 + Math.random() * 9000)),
      whatsappSent: false
    };

    // Auto-copy the 📒BOOKING DATA Group Alert directly to clipboard!
    const alertMsg = formatBookingDataGroupAlert(newBooking);
    navigator.clipboard?.writeText(alertMsg);

    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 }
    });

    onSave(newBooking);
    alert('✅ Booking Confirmed & Saved!\n\n📋 "NEW BOOKING CONFIRMED — 📒BOOKING DATA" alert has been copied to your clipboard. You can paste it into the Booking Data group!');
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
        maxWidth: '480px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
        padding: '24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A', margin: 0 }}>
              New Homestay Reservation
            </h3>
            <p style={{ fontSize: '12px', color: '#64748B', margin: '2px 0 0 0' }}>
              Add guest details & auto-generate 📒Booking Data group alert
            </p>
          </div>
          <button 
            onClick={onClose}
            style={{ background: '#F1F5F9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
              Guest Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Vishal Singh"
              value={guestName}
              onChange={e => setGuestName(e.target.value)}
              style={{ width: '100%', padding: '10px 12px', border: '1.5px solid #CBD5E1', borderRadius: '10px', fontSize: '13px' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
              WhatsApp Phone Number *
            </label>
            <input
              type="tel"
              required
              placeholder="9910599101"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              style={{ width: '100%', padding: '10px 12px', border: '1.5px solid #CBD5E1', borderRadius: '10px', fontSize: '13px' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
              Select Homestay Property
            </label>
            <select
              value={property}
              onChange={e => {
                setProperty(e.target.value);
                const pObj = properties.find(x => e.target.value.includes(x.code) || e.target.value.includes(x.name));
                if (pObj) setRate(pObj.rate);
              }}
              style={{ width: '100%', padding: '10px 12px', border: '1.5px solid #CBD5E1', borderRadius: '10px', fontSize: '13px', fontWeight: 600 }}
            >
              {properties.map(p => (
                <option key={p.id} value={`${p.name} (${p.code})`}>
                  {p.name} ({p.code}) · ₹{p.rate}/night
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
                Check-in Date & Time
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={e => setCheckIn(e.target.value)}
                style={{ width: '100%', padding: '8px 10px', border: '1.5px solid #CBD5E1', borderRadius: '10px', fontSize: '12px', marginBottom: '4px' }}
              />
              <input
                type="text"
                placeholder="14:00"
                value={checkInTime}
                onChange={e => setCheckInTime(e.target.value)}
                style={{ width: '100%', padding: '6px 10px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '11.5px' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
                Check-out Date & Time
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={e => setCheckOut(e.target.value)}
                style={{ width: '100%', padding: '8px 10px', border: '1.5px solid #CBD5E1', borderRadius: '10px', fontSize: '12px', marginBottom: '4px' }}
              />
              <input
                type="text"
                placeholder="11:00"
                value={checkOutTime}
                onChange={e => setCheckOutTime(e.target.value)}
                style={{ width: '100%', padding: '6px 10px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '11.5px' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
                Paid Advance (₹)
              </label>
              <input
                type="number"
                value={paid}
                onChange={e => setPaid(e.target.value)}
                style={{ width: '100%', padding: '8px 10px', border: '1.5px solid #CBD5E1', borderRadius: '10px', fontSize: '13px', fontWeight: 700 }}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
                Booking Source
              </label>
              <select
                value={source}
                onChange={e => setSource(e.target.value)}
                style={{ width: '100%', padding: '8px 10px', border: '1.5px solid #CBD5E1', borderRadius: '10px', fontSize: '12.5px' }}
              >
                <option value="Offline">Offline / Direct Call</option>
                <option value="Direct Walk-in">Direct Walk-in</option>
                <option value="WhatsApp Direct">WhatsApp Direct</option>
                <option value="Airbnb">Airbnb</option>
                <option value="Booking.com">Booking.com</option>
              </select>
            </div>
          </div>

          <div style={{
            background: '#F8FAFC',
            borderRadius: '12px',
            padding: '12px',
            border: '1px solid #E2E8F0',
            marginTop: '4px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
              <span>Stay Duration:</span>
              <b>{nights} Nights (₹{rate}/N)</b>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px', fontWeight: 800, color: '#0F172A' }}>
              <span>Total Tariff:</span>
              <span>₹{totalAmount.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 800, color: due > 0 ? '#DC2626' : '#16A34A', marginTop: '2px' }}>
              <span>Balance Due:</span>
              <span>₹{due.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <button
            type="submit"
            className="tactile-btn"
            style={{
              background: 'linear-gradient(135deg, #BE123C, #E11D48)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '12px',
              padding: '13px',
              fontWeight: 800,
              fontSize: '14px',
              cursor: 'pointer',
              marginTop: '8px',
              boxShadow: '0 4px 14px rgba(225, 29, 72, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            <span>Confirm & Copy 📒Booking Data Alert</span>
          </button>
        </form>
      </div>
    </div>
  );
}
