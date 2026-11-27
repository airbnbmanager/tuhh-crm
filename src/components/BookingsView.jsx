import React, { useState } from 'react';
import { Plus, Search, Calendar, Filter, ChevronRight, CheckCircle2, Clock, XCircle, CreditCard, MessageCircle, Phone, Key } from 'lucide-react';

export function BookingsView({ bookings, onAddNew, onSelectBooking, onSendPass, onCollectPayment }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = bookings.filter(b => {
    const matchesSearch = b.guestName.toLowerCase().includes(search.toLowerCase()) || 
                          b.property.toLowerCase().includes(search.toLowerCase()) ||
                          b.id.toLowerCase().includes(search.toLowerCase()) ||
                          b.phone.includes(search);
    if (!matchesSearch) return false;
    if (filter === 'all') return true;
    if (filter === 'checked-in') return b.status === 'Checked In';
    if (filter === 'upcoming') return b.status.includes('Upcoming');
    if (filter === 'checked-out') return b.status === 'Checked Out';
    return true;
  });

  return (
    <div style={{ padding: '20px 16px', maxWidth: '900px', margin: '0 auto' }}>
      {/* Title & Add Button */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Bookings & Ledger
          </h2>
          <p style={{ fontSize: '12px', color: '#64748B', margin: '3px 0 0 0' }}>
            {bookings.length} Total verified reservations • Tap any booking for 1-Page Quick Actions
          </p>
        </div>
        <button
          onClick={onAddNew}
          className="tactile-btn"
          style={{
            background: '#E11D48',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '12px',
            padding: '10px 16px',
            fontSize: '13px',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: '0 4px 12px rgba(225, 29, 72, 0.25)',
            cursor: 'pointer'
          }}
        >
          <Plus size={18} />
          <span>New Booking</span>
        </button>
      </div>

      {/* Search Input */}
      <div style={{
        background: '#FFFFFF',
        border: '1.5px solid #E2E8F0',
        borderRadius: '14px',
        padding: '10px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '14px',
        boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
      }}>
        <Search size={18} color="#94A3B8" />
        <input
          type="text"
          placeholder="Search guest name, phone, property, or booking ID..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            border: 'none',
            outline: 'none',
            width: '100%',
            fontSize: '13.5px',
            color: '#0F172A'
          }}
        />
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', overflowX: 'auto', paddingBottom: '4px' }}>
        {[
          { id: 'all', label: 'All Bookings' },
          { id: 'checked-in', label: '🟢 Checked In' },
          { id: 'upcoming', label: '🟡 Upcoming' },
          { id: 'checked-out', label: '⚪ Checked Out' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            style={{
              background: filter === tab.id ? '#0F172A' : '#F1F5F9',
              color: filter === tab.id ? '#FFFFFF' : '#475569',
              border: 'none',
              borderRadius: '999px',
              padding: '6px 14px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filtered.map(b => (
          <div
            key={b.id}
            onClick={() => onSelectBooking && onSelectBooking(b)}
            className="tactile-btn"
            style={{
              background: '#FFFFFF',
              border: '1.5px solid #F1F5F9',
              borderRadius: '16px',
              padding: '16px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
              cursor: 'pointer',
              transition: 'transform 0.15s ease, border-color 0.15s ease'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <div>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#E11D48', letterSpacing: '0.04em' }}>
                  {b.id} · {b.source}
                </span>
                <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A', margin: '2px 0 0 0' }}>
                  {b.guestName}
                </h4>
                <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>
                  {b.property} • 📞 {b.phone}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '15px', fontWeight: 800, color: '#0F172A' }}>
                  ₹{b.amount.toLocaleString('en-IN')}
                </div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: b.due > 0 ? '#DC2626' : '#16A34A' }}>
                  {b.due > 0 ? `₹${b.due.toLocaleString()} Due` : '✓ Fully Paid'}
                </div>
              </div>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#F8FAFC',
              padding: '8px 12px',
              borderRadius: '10px',
              fontSize: '12px',
              marginTop: '10px'
            }}>
              <div style={{ color: '#475569', fontWeight: 600 }}>
                📅 {b.checkIn} → {b.checkOut} ({b.nights}N • 👥 {b.guests})
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{
                  background: '#FEF3C7',
                  color: '#92400E',
                  padding: '2px 6px',
                  borderRadius: '6px',
                  fontSize: '11px',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '3px'
                }}>
                  <Key size={11} />
                  <span>{b.lockPin}#</span>
                </span>

                <span style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  color: '#0284C7',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '2px'
                }}>
                  <span>Actions</span>
                  <ChevronRight size={14} />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
