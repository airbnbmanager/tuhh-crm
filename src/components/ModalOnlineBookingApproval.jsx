import React from 'react';
import { 
  X, 
  Globe, 
  CheckCircle2, 
  XCircle, 
  ShieldAlert, 
  Clock, 
  Calendar, 
  Phone, 
  Mail, 
  CreditCard, 
  Building2, 
  Sparkles,
  Key
} from 'lucide-react';
import confetti from 'canvas-confetti';

export function ModalOnlineBookingApproval({ 
  pendingBookings, 
  onClose, 
  onApproveBooking, 
  onDeclineBooking,
  currentUserRole = 'Owner' // 'Owner' or 'Admin' required
}) {
  const isAuthorized = currentUserRole === 'Owner' || currentUserRole === 'Admin' || currentUserRole === 'SuperAdmin';

  const handleApprove = (req) => {
    // Generate new random lock PIN
    const generatedPin = Math.floor(1000 + Math.random() * 9000).toString();
    const confirmedBooking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      guestName: req.guestName,
      phone: req.phone,
      property: req.property,
      checkIn: req.checkIn,
      checkOut: req.checkOut,
      nights: req.nights,
      guests: req.guests,
      amount: req.amount,
      paid: req.paidOnline,
      due: req.amount - req.paidOnline,
      status: 'Upcoming Confirmed',
      source: 'Website Online',
      account: req.account || 'Company A/C',
      lockPin: generatedPin,
      whatsappSent: true,
      securityDeposit: 2000,
      securityDepositStatus: 'Pending',
      notes: req.specialRequest || 'Online website direct booking'
    };

    onApproveBooking(req.id, confirmedBooking);
    confetti({ particleCount: 50, spread: 70 });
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
        boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid #E2E8F0',
          background: 'linear-gradient(135deg, #0284C7 0%, #0369A1 100%)',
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
              <Globe size={20} />
            </span>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 900, margin: 0 }}>
                Online Website Bookings Approval
              </h3>
              <p style={{ fontSize: '11px', color: '#E0F2FE', margin: '2px 0 0 0' }}>
                Admin & Owner Protected Queue ({pendingBookings.length} Requests Pending)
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

        {/* RBAC Security Notice */}
        <div style={{
          padding: '10px 16px',
          background: isAuthorized ? '#F0FDF4' : '#FEF2F2',
          borderBottom: '1px solid #E2E8F0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '11.5px',
          fontWeight: 700,
          color: isAuthorized ? '#15803D' : '#991B1B'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {isAuthorized ? <CheckCircle2 size={15} /> : <ShieldAlert size={15} />}
            <span>
              {isAuthorized 
                ? 'Logged in as Owner / SuperAdmin (Full Approval Control Granted)' 
                : 'Access Denied: Only Owner & Admin roles can approve website bookings'}
            </span>
          </div>
          <span style={{ background: isAuthorized ? '#DCFCE7' : '#FEE2E2', padding: '2px 8px', borderRadius: '6px' }}>
            Role: {currentUserRole}
          </span>
        </div>

        {/* Requests List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
          {pendingBookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#64748B' }}>
              <CheckCircle2 size={40} color="#16A34A" style={{ margin: '0 auto 10px auto' }} />
              <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                All Online Bookings Reviewed!
              </h4>
              <p style={{ fontSize: '12px', margin: '4px 0 0 0' }}>
                There are no pending website reservation requests awaiting approval.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {pendingBookings.map(req => (
                <div
                  key={req.id}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    border: '1.5px solid #CBD5E1',
                    padding: '16px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <div>
                      <span style={{ fontSize: '10px', fontWeight: 800, color: '#0284C7', textTransform: 'uppercase' }}>
                        ● Received {req.receivedAt} via {req.source}
                      </span>
                      <h4 style={{ fontSize: '17px', fontWeight: 900, color: '#0F172A', margin: '2px 0 0 0' }}>
                        {req.guestName}
                      </h4>
                      <div style={{ fontSize: '12px', color: '#64748B', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <Phone size={11} /> {req.phone}
                        </span>
                        <span>•</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <Mail size={11} /> {req.email}
                        </span>
                      </div>
                    </div>

                    <span style={{
                      background: '#FEF3C7',
                      color: '#B45309',
                      padding: '4px 8px',
                      borderRadius: '8px',
                      fontSize: '11px',
                      fontWeight: 800
                    }}>
                      Pending Review
                    </span>
                  </div>

                  {/* Requested Stay Details */}
                  <div style={{
                    background: '#F8FAFC',
                    borderRadius: '12px',
                    padding: '10px 12px',
                    border: '1px solid #E2E8F0',
                    marginBottom: '10px',
                    fontSize: '12px'
                  }}>
                    <div style={{ fontWeight: 800, color: '#0F172A', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Building2 size={14} color="#0284C7" />
                      <span>{req.property}</span>
                    </div>
                    <div style={{ color: '#475569', marginTop: '4px' }}>
                      📅 {req.checkIn} → {req.checkOut} ({req.nights} Nights • 👥 {req.guests} Guests)
                    </div>
                    {req.specialRequest && (
                      <div style={{ marginTop: '6px', color: '#6B21A8', background: '#F3E8FF', padding: '6px 8px', borderRadius: '6px', fontSize: '11.5px', fontWeight: 700 }}>
                        💬 Request: "{req.specialRequest}"
                      </div>
                    )}
                  </div>

                  {/* Payment Details */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: '#F0FDF4',
                    border: '1px solid #BBF7D0',
                    borderRadius: '10px',
                    padding: '8px 12px',
                    marginBottom: '12px',
                    fontSize: '12px'
                  }}>
                    <div>
                      <span style={{ color: '#166534', fontWeight: 800 }}>Online Advance Paid: </span>
                      <span style={{ fontWeight: 900, color: '#15803D' }}>₹{req.paidOnline.toLocaleString()}</span>
                      <span style={{ color: '#64748B', fontSize: '11px', marginLeft: '6px' }}>
                        (via Razorpay into {req.account})
                      </span>
                    </div>
                    <div style={{ fontWeight: 800, color: req.amount > req.paidOnline ? '#DC2626' : '#15803D' }}>
                      {req.amount > req.paidOnline ? `Due: ₹${(req.amount - req.paidOnline).toLocaleString()}` : '✓ Fully Paid'}
                    </div>
                  </div>

                  {/* Action Buttons (Only enabled if authorized) */}
                  {isAuthorized ? (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <button
                        onClick={() => handleApprove(req)}
                        className="tactile-btn"
                        style={{
                          background: '#16A34A',
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: '10px',
                          padding: '10px',
                          fontSize: '13px',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          boxShadow: '0 2px 6px rgba(22, 163, 74, 0.25)'
                        }}
                      >
                        <CheckCircle2 size={16} />
                        <span>Approve & Issue PIN</span>
                      </button>

                      <button
                        onClick={() => {
                          if (window.confirm(`Decline and refund online booking for ${req.guestName}?`)) {
                            onDeclineBooking(req.id);
                          }
                        }}
                        className="tactile-btn"
                        style={{
                          background: '#F1F5F9',
                          color: '#DC2626',
                          border: '1px solid #FECDD3',
                          borderRadius: '10px',
                          padding: '10px',
                          fontSize: '13px',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px'
                        }}
                      >
                        <XCircle size={16} />
                        <span>Decline & Refund</span>
                      </button>
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center', fontSize: '11px', color: '#DC2626', fontWeight: 700, padding: '6px' }}>
                      🔒 Ground staff cannot approve online bookings. Contact Praveen Singh (Owner).
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
