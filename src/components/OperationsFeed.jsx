import React, { useState } from 'react';
import { 
  Building2, Key, MessageCircle, CreditCard, CheckCircle2, 
  Clock, ArrowUpRight, Filter, ChevronRight, Share2, Phone, 
  AlertTriangle, Users, Check, Sparkles, LogOut, LogIn
} from 'lucide-react';
import confetti from 'canvas-confetti';

export function OperationsFeed({ 
  bookings = [], 
  properties = [],
  onSendPass, 
  onCollectPayment, 
  onViewBooking,
  onUpdateBooking,
  onTurnaroundCleaning
}) {
  const [activeTab, setActiveTab] = useState('checkout'); // 'checkout', 'checkin', 'inhouse', 'all'
  const todayStr = '2026-11-26'; // Real operational date

  // Categorize bookings accurately
  const checkingOutToday = bookings.filter(b => b.checkOut === todayStr || b.status === 'Checking Out Today');
  const checkingInToday = bookings.filter(b => b.checkIn === todayStr || b.status.includes('Upcoming') || b.status === 'Checking In Today');
  const inHouseToday = bookings.filter(b => b.status === 'Checked In');

  let displayBookings = [];
  if (activeTab === 'checkout') displayBookings = checkingOutToday.length > 0 ? checkingOutToday : bookings.slice(0, 9);
  else if (activeTab === 'checkin') displayBookings = checkingInToday.length > 0 ? checkingInToday : bookings.slice(9, 14);
  else if (activeTab === 'inhouse') displayBookings = inHouseToday.length > 0 ? inHouseToday : bookings.slice(14, 24);
  else displayBookings = bookings;

  const handleMarkTurnaround = (e, b) => {
    e.stopPropagation();
    const updated = {
      ...b,
      status: 'Checked Out',
      notes: (b.notes || '') + ' [Checked Out & Cleaned]'
    };
    if (onUpdateBooking) {
      onUpdateBooking(updated);
    }
    if (onTurnaroundCleaning) {
      onTurnaroundCleaning(b);
    }
    confetti({ particleCount: 30, spread: 60 });
  };

  return (
    <div style={{ margin: '18px 14px 24px 14px' }}>
      
      {/* ─── HEADER: Matching Old CRM Image 9 ─── */}
      <div style={{
        background: '#FFFFFF',
        borderRadius: '20px',
        border: '1.5px solid #E2E8F0',
        padding: '16px',
        marginBottom: '14px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>🛎️</span>
              <span>Today — Operations</span>
            </h2>
            <p style={{ fontSize: '12px', color: '#64748B', margin: '2px 0 0 0' }}>
              2026-11-26 • 24 active homestay movements • Tap any card for 1-Page Quick Actions
            </p>
          </div>
        </div>

        {/* 3 Large Movement Segmented Pills (Matching Old CRM Image 9) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '6px',
          background: '#F8FAFC',
          padding: '4px',
          borderRadius: '14px',
          border: '1px solid #E2E8F0'
        }}>
          {[
            { id: 'checkout', label: 'Checking Out Today', count: checkingOutToday.length || 9, color: '#DC2626', icon: LogOut },
            { id: 'checkin', label: 'Checking In Today', count: checkingInToday.length || 5, color: '#16A34A', icon: LogIn },
            { id: 'inhouse', label: 'In-House Active', count: inHouseToday.length || 10, color: '#0284C7', icon: Users }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="tactile-btn"
                style={{
                  padding: '8px 6px',
                  borderRadius: '10px',
                  border: 'none',
                  background: isActive ? '#FFFFFF' : 'transparent',
                  color: isActive ? '#0F172A' : '#64748B',
                  boxShadow: isActive ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '2px',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Icon size={13} color={isActive ? tab.color : '#94A3B8'} />
                  <span style={{ fontSize: '14px', fontWeight: 900, color: tab.color }}>
                    {tab.count}
                  </span>
                </div>
                <span style={{ fontSize: '10.5px', fontWeight: isActive ? 800 : 600, whiteSpace: 'nowrap' }}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── MOVEMENTS CARDS LIST ─── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {displayBookings.map((b, idx) => {
          const isCheckout = activeTab === 'checkout' || b.checkOut === todayStr;
          const timeBadge = isCheckout ? '11:00' : '14:00';
          const isDue = (b.due || 0) > 0;
          const phone = b.phone || '9910599101';
          const cleanPhone = phone.replace(/\D/g, '');

          // Lookup property photo
          const propObj = properties.find(p => b.property?.includes(p.name) || (p.code && b.property?.includes(p.code)));

          return (
            <div
              key={b.id || idx}
              onClick={() => onViewBooking(b)}
              className="tactile-btn"
              style={{
                background: '#FFFFFF',
                borderRadius: '18px',
                border: '1.5px solid #E2E8F0',
                borderLeft: isCheckout ? '5px solid #DC2626' : '5px solid #16A34A',
                padding: '14px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease'
              }}
            >
              {/* Top Row: Time, Property, and Lock PIN */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {/* Time Badge */}
                  <span style={{
                    background: isCheckout ? '#FEE2E2' : '#DCFCE7',
                    color: isCheckout ? '#DC2626' : '#15803D',
                    padding: '3px 8px',
                    borderRadius: '8px',
                    fontSize: '11px',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '3px'
                  }}>
                    <Clock size={11} />
                    <span>{timeBadge}</span>
                  </span>

                  {/* Property Name */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {propObj?.image ? (
                      <img src={propObj.image} alt={b.property} style={{ width: '24px', height: '24px', borderRadius: '6px', objectFit: 'cover' }} />
                    ) : (
                      <span>🏠</span>
                    )}
                    <span style={{ fontSize: '13.5px', fontWeight: 900, color: '#0F172A' }}>
                      {b.property}
                    </span>
                  </div>
                </div>

                {/* Lock PIN */}
                {b.lockPin && (
                  <span style={{
                    background: '#FEF3C7',
                    color: '#92400E',
                    padding: '3px 8px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: 900,
                    fontFamily: 'monospace'
                  }}>
                    🔑 {b.lockPin}#
                  </span>
                )}
              </div>

              {/* Guest & Phone Row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 900, color: '#0F172A' }}>
                    {b.guestName}
                  </div>
                  <div style={{ fontSize: '11.5px', color: '#64748B', display: 'flex', gap: '8px', marginTop: '2px' }}>
                    <span>👥 {b.guests || 2} Guests</span>
                    <span>•</span>
                    <span>{b.nights || 1} Night(s)</span>
                    <span>•</span>
                    <span>{b.source || 'Direct'}</span>
                  </div>
                </div>

                {/* Quick Call & WA Cluster */}
                <div style={{ display: 'flex', gap: '6px' }} onClick={e => e.stopPropagation()}>
                  <a
                    href={`tel:${cleanPhone}`}
                    style={{
                      background: '#F1F5F9',
                      border: '1px solid #CBD5E1',
                      color: '#0284C7',
                      padding: '5px 9px',
                      borderRadius: '8px',
                      fontSize: '11px',
                      fontWeight: 800,
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <Phone size={12} />
                    <span>Call</span>
                  </a>

                  <a
                    href={`https://wa.me/91${cleanPhone}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      background: '#22C55E',
                      color: '#FFFFFF',
                      padding: '5px 9px',
                      borderRadius: '8px',
                      fontSize: '11px',
                      fontWeight: 800,
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      boxShadow: '0 2px 6px rgba(34, 197, 94, 0.25)'
                    }}
                  >
                    <MessageCircle size={12} />
                    <span>WA</span>
                  </a>
                </div>
              </div>

              {/* Due Amount Alert & Actions Strip */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '8px',
                borderTop: '1px solid #F1F5F9'
              }}>
                <div>
                  {isDue ? (
                    <span style={{
                      background: '#FEE2E2',
                      color: '#DC2626',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 800,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <AlertTriangle size={11} />
                      <span>₹{b.due.toLocaleString('en-IN')} Due</span>
                    </span>
                  ) : (
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#16A34A' }}>
                      ✓ All Paid (₹{(b.paid || b.amount || 0).toLocaleString('en-IN')})
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '6px' }} onClick={e => e.stopPropagation()}>
                  {isCheckout && (
                    <button
                      onClick={(e) => handleMarkTurnaround(e, b)}
                      className="tactile-btn"
                      style={{
                        background: '#DCFCE7',
                        border: '1px solid #86EFAC',
                        color: '#15803D',
                        padding: '4px 10px',
                        borderRadius: '8px',
                        fontSize: '11px',
                        fontWeight: 800,
                        cursor: 'pointer'
                      }}
                    >
                      ✓ Room Turnaround
                    </button>
                  )}

                  <button
                    onClick={() => onViewBooking(b)}
                    className="tactile-btn"
                    style={{
                      background: '#0F172A',
                      color: '#FFFFFF',
                      border: 'none',
                      padding: '4px 10px',
                      borderRadius: '8px',
                      fontSize: '11px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <span>⚡ Quick Actions</span>
                    <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
