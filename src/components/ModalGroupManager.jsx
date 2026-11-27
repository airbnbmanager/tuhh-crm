import React, { useState } from 'react';
import { 
  X, 
  Users, 
  Building2, 
  CreditCard, 
  Share2, 
  Printer, 
  Plus, 
  Key, 
  CheckCircle2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

export function ModalGroupManager({ 
  currentBooking, 
  allBookings, 
  groups, 
  onClose, 
  onLinkBookingToGroup, 
  onCreateGroup 
}) {
  const [selectedGroupId, setSelectedGroupId] = useState(
    currentBooking?.groupId || (groups.length > 0 ? groups[0].id : null)
  );
  const [showNewGroupForm, setShowNewGroupForm] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [copiedGroupPass, setCopiedGroupPass] = useState(false);

  // Active group
  const activeGroup = groups.find(g => g.id === selectedGroupId);

  // Bookings linked to active group
  const linkedBookings = activeGroup 
    ? allBookings.filter(b => activeGroup.bookingIds.includes(b.id) || b.groupId === activeGroup.id)
    : (currentBooking ? [currentBooking] : []);

  // Unlinked bookings available to add
  const availableBookings = allBookings.filter(b => !activeGroup?.bookingIds.includes(b.id) && b.id !== currentBooking?.id);

  // Group metrics
  const totalBill = linkedBookings.reduce((sum, b) => sum + (b.amount || 0), 0);
  const totalPaid = linkedBookings.reduce((sum, b) => sum + (b.paid || 0), 0);
  const totalDue = totalBill - totalPaid;

  // Copy Group Pass for WhatsApp
  const handleCopyGroupPass = () => {
    const roomsList = linkedBookings.map((b, i) => 
      `• Room ${i + 1}: ${b.property}\n  Guest: ${b.guestName} (${b.guests} Pax)\n  Smart Lock PIN: ${b.lockPin}#`
    ).join('\n\n');

    const pass = `🏢 *TUHH CONSOLIDATED GROUP BOOKING PASS*
━━━━━━━━━━━━━━━━━━━━
👥 *Group Name:* ${activeGroup?.name || 'Wedding / Family Group'}
👤 *Primary Lead:* ${activeGroup?.primaryContact || currentBooking?.guestName}
📞 *Contact:* ${activeGroup?.phone || currentBooking?.phone}
📅 *Dates:* ${linkedBookings[0]?.checkIn || '2026-11-26'} to ${linkedBookings[0]?.checkOut || '2026-11-30'}
🏢 *Total Units:* ${linkedBookings.length} Luxury Homestay Units

🔑 *ALLOCATED ROOMS & LOCK PINS:*
${roomsList}

💰 *CONSOLIDATED KHATA:*
• Combined Total Bill: ₹${totalBill.toLocaleString()}
• Total Advance Paid: ₹${totalPaid.toLocaleString()}
• Balance Due at Check-in: ₹${totalDue.toLocaleString()}

📍 *Address:* Vikalp Khand / Gomti Nagar, Lucknow
Caretaker: Arman (8467080284)
━━━━━━━━━━━━━━━━━━━━
The Unique Haven Homes Pvt. Ltd.`;

    navigator.clipboard?.writeText(pass);
    setCopiedGroupPass(true);
    confetti({ particleCount: 30, spread: 60 });
    setTimeout(() => setCopiedGroupPass(false), 3000);
  };

  const handleCreateNewGroup = (e) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;
    const newG = {
      id: `GRP-${Date.now().toString().slice(-4)}`,
      name: newGroupName,
      primaryContact: currentBooking?.guestName || 'Group Leader',
      phone: currentBooking?.phone || '',
      bookingIds: currentBooking ? [currentBooking.id] : [],
      totalBill: currentBooking?.amount || 0,
      totalPaid: currentBooking?.paid || 0,
      totalDue: currentBooking?.due || 0,
      roomsCount: 1,
      dates: `${currentBooking?.checkIn || ''} -> ${currentBooking?.checkOut || ''}`
    };
    onCreateGroup(newG);
    setSelectedGroupId(newG.id);
    setShowNewGroupForm(false);
    setNewGroupName('');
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
        maxWidth: '560px',
        maxHeight: '90vh',
        borderRadius: '24px',
        boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid #E2E8F0',
          background: 'linear-gradient(135deg, #7E22CE 0%, #6B21A8 100%)',
          color: '#FFFFFF',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users size={22} color="#F3E8FF" />
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 900, margin: 0 }}>
                Group & Multi-Booking Manager
              </h3>
              <p style={{ fontSize: '11px', color: '#E9D5FF', margin: '2px 0 0 0' }}>
                Link multiple rooms under single wedding/family groups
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

        {/* Group Selector Strip */}
        <div style={{
          padding: '12px 16px',
          background: '#F8FAFC',
          borderBottom: '1px solid #E2E8F0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px'
        }}>
          <select
            value={selectedGroupId || ''}
            onChange={e => setSelectedGroupId(e.target.value)}
            style={{
              flex: 1,
              padding: '8px 12px',
              borderRadius: '10px',
              border: '1.5px solid #CBD5E1',
              fontSize: '13px',
              fontWeight: 800,
              background: '#FFFFFF',
              outline: 'none'
            }}
          >
            {groups.map(g => (
              <option key={g.id} value={g.id}>
                👥 {g.name} ({g.bookingIds?.length || 2} Units)
              </option>
            ))}
          </select>

          <button
            onClick={() => setShowNewGroupForm(!showNewGroupForm)}
            className="tactile-btn"
            style={{
              background: '#7E22CE',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '10px',
              padding: '8px 12px',
              fontSize: '12px',
              fontWeight: 800,
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            + New Group
          </button>
        </div>

        {/* New Group Inline Creation */}
        {showNewGroupForm && (
          <form onSubmit={handleCreateNewGroup} style={{ padding: '12px 16px', background: '#F3E8FF', display: 'flex', gap: '8px' }}>
            <input
              type="text"
              placeholder="e.g. Verma Wedding Group, Corporate Lucknow"
              value={newGroupName}
              onChange={e => setNewGroupName(e.target.value)}
              style={{
                flex: 1,
                padding: '8px 12px',
                borderRadius: '8px',
                border: '1px solid #C084FC',
                fontSize: '13px',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              className="tactile-btn"
              style={{
                background: '#7E22CE',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                padding: '8px 14px',
                fontSize: '12px',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              Save
            </button>
          </form>
        )}

        {/* Body Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
          
          {/* Consolidated Financial Summary Card */}
          <div style={{
            background: 'linear-gradient(135deg, #1E1B4B 0%, #312E81 100%)',
            color: '#FFFFFF',
            borderRadius: '16px',
            padding: '16px',
            marginBottom: '16px',
            boxShadow: '0 4px 16px rgba(49, 46, 129, 0.2)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: 800, color: '#A5B4FC', textTransform: 'uppercase' }}>
                Consolidated Group Khata ({linkedBookings.length} Units)
              </span>
              <span style={{ fontSize: '11px', background: '#4338CA', color: '#FFFFFF', padding: '2px 8px', borderRadius: '10px' }}>
                {activeGroup?.name || 'Verma Wedding Group'}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginTop: '10px' }}>
              <div style={{ background: 'rgba(255,255,255,0.08)', padding: '10px', borderRadius: '10px', textAlign: 'center' }}>
                <div style={{ fontSize: '10px', color: '#C7D2FE' }}>TOTAL BILL</div>
                <div style={{ fontSize: '16px', fontWeight: 900, marginTop: '2px' }}>₹{totalBill.toLocaleString()}</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.08)', padding: '10px', borderRadius: '10px', textAlign: 'center' }}>
                <div style={{ fontSize: '10px', color: '#86EFAC' }}>PAID ADVANCE</div>
                <div style={{ fontSize: '16px', fontWeight: 900, color: '#4ADE80', marginTop: '2px' }}>₹{totalPaid.toLocaleString()}</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.08)', padding: '10px', borderRadius: '10px', textAlign: 'center' }}>
                <div style={{ fontSize: '10px', color: '#FDA4AF' }}>TOTAL DUE</div>
                <div style={{ fontSize: '16px', fontWeight: 900, color: '#FB7185', marginTop: '2px' }}>₹{totalDue.toLocaleString()}</div>
              </div>
            </div>
          </div>

          {/* Linked Rooms List */}
          <div style={{ marginBottom: '16px' }}>
            <h4 style={{ fontSize: '13px', fontWeight: 800, color: '#475569', margin: '0 0 10px 0', textTransform: 'uppercase' }}>
              Allocated Homestay Units in this Group
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {linkedBookings.map((b, idx) => (
                <div
                  key={b.id}
                  style={{
                    background: '#FFFFFF',
                    border: '1.5px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 900, color: '#0F172A' }}>
                      Room {idx + 1}: {b.property}
                    </div>
                    <div style={{ fontSize: '11.5px', color: '#64748B', marginTop: '2px' }}>
                      Guest: {b.guestName} • 👥 {b.guests} Guests
                    </div>
                    <div style={{ fontSize: '11px', color: '#16A34A', fontWeight: 700, marginTop: '2px' }}>
                      ₹{b.amount.toLocaleString()} (Paid ₹{b.paid.toLocaleString()} • Due ₹{b.due.toLocaleString()})
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      background: '#FEF3C7',
                      color: '#92400E',
                      border: '1px solid #FCD34D',
                      padding: '3px 8px',
                      borderRadius: '8px',
                      fontSize: '11px',
                      fontWeight: 800,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <Key size={12} />
                      <span>{b.lockPin}#</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Another Room to Group Dropdown */}
          {availableBookings.length > 0 && (
            <div style={{ background: '#F8FAFC', padding: '12px', borderRadius: '12px', border: '1px dashed #CBD5E1', marginBottom: '16px' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#334155', marginBottom: '6px' }}>
                + Add Another Booking to {activeGroup?.name || 'this Group'}:
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <select
                  id="link-booking-select"
                  style={{
                    flex: 1,
                    padding: '6px 10px',
                    borderRadius: '8px',
                    border: '1px solid #CBD5E1',
                    fontSize: '12px',
                    outline: 'none'
                  }}
                >
                  {availableBookings.map(b => (
                    <option key={b.id} value={b.id}>
                      {b.guestName} - {b.property} (₹{b.amount})
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => {
                    const sel = document.getElementById('link-booking-select');
                    if (sel && sel.value) {
                      onLinkBookingToGroup(sel.value, activeGroup?.id);
                    }
                  }}
                  className="tactile-btn"
                  style={{
                    background: '#7E22CE',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '6px 12px',
                    fontSize: '12px',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  Link Room
                </button>
              </div>
            </div>
          )}

          {/* Group Dispatch & Print Actions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <button
              onClick={handleCopyGroupPass}
              className="tactile-btn"
              style={{
                background: copiedGroupPass ? '#15803D' : '#10B981',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '12px',
                padding: '12px',
                fontSize: '12.5px',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
            >
              <Share2 size={16} />
              <span>{copiedGroupPass ? '✓ Pass Copied!' : '💬 WA Group Pass'}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="tactile-btn"
              style={{
                background: '#4338CA',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '12px',
                padding: '12px',
                fontSize: '12.5px',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
            >
              <Printer size={16} />
              <span>🏢 Group Receipt (PDF)</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
