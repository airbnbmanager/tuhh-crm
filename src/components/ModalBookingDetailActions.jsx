import React, { useState, useEffect } from 'react';
import {
  X,
  MessageCircle,
  Phone,
  CreditCard,
  Edit3,
  FileText,
  Copy,
  Clock,
  Calendar,
  ShieldCheck,
  Trash2,
  CheckCircle2,
  Users,
  Plus,
  ArrowRight,
  Building2,
  Printer,
  Share2,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { formatBookingDataGroupAlert } from '../lib/whatsappTemplates';
import { TUHH_COMPANY, numToWords } from '../lib/reportUtils';

export function ModalBookingDetailActions({
  booking,
  properties,
  odAccounts,
  onClose,
  onUpdateBooking,
  onAddPayment,
  onDeletePayment,
  onDeleteBooking,
  onOpenGroupManager
}) {
  if (!booking) return null;

  const [activeTab, setActiveTab] = useState('actions'); // 'actions' or 'khata'
  const [copiedAlert, setCopiedAlert] = useState(false);
  const [subView, setSubView] = useState(null); // 'payment', 'receipt', 'gst-invoice', 'extend', 'deposit'

  // Payment subview state
  const [payAmount, setPayAmount] = useState(booking.due > 0 ? booking.due : 1000);
  const [payAccount, setPayAccount] = useState('Firoz-OD');
  const [payMode, setPayMode] = useState('UPI');
  const [payNote, setPayNote] = useState('Settlement collected');

  // Extend stay state
  const [extendNights, setExtendNights] = useState(1);
  const [extendRate, setExtendRate] = useState(booking.amount / (booking.nights || 1));

  // Security deposit state
  const [secDepositAmount, setSecDepositAmount] = useState(booking.securityDeposit || 2000);

  // Edit booking state
  const [editGuestName, setEditGuestName] = useState(booking.guestName || '');
  const [editPhone, setEditPhone] = useState(booking.phone || '');
  const [editGuests, setEditGuests] = useState(booking.guests || 2);
  const [editAmount, setEditAmount] = useState(booking.amount || 0);
  const [editPaid, setEditPaid] = useState(booking.paid || 0);
  const [editCheckIn, setEditCheckIn] = useState(booking.checkIn || '');
  const [editCheckOut, setEditCheckOut] = useState(booking.checkOut || '');
  const [editLockPin, setEditLockPin] = useState(booking.lockPin || '');
  const [editNotes, setEditNotes] = useState(booking.notes || '');

  // Keep edit fields in sync whenever booking changes or edit subview opens
  useEffect(() => {
    if (booking) {
      setEditGuestName(booking.guestName || '');
      setEditPhone(booking.phone || '');
      setEditGuests(booking.guests || 2);
      setEditAmount(booking.amount || 0);
      setEditPaid(booking.paid || 0);
      setEditCheckIn(booking.checkIn || '');
      setEditCheckOut(booking.checkOut || '');
      setEditLockPin(booking.lockPin || '');
      setEditNotes(booking.notes || '');
      setPayAmount(booking.due > 0 ? booking.due : 1000);
    }
  }, [booking, subView]);

  const handleSaveBookingEdit = () => {
    const amt = Number(editAmount) || 0;
    const pd = Number(editPaid) || 0;
    const updated = {
      ...booking,
      guestName: editGuestName,
      phone: editPhone,
      guests: Number(editGuests),
      amount: amt,
      paid: pd,
      due: Math.max(0, amt - pd),
      checkIn: editCheckIn,
      checkOut: editCheckOut,
      lockPin: editLockPin,
      notes: editNotes,
      paymentStatus: pd === 0 ? 'Unpaid' : (pd >= amt ? 'Paid' : 'Partial')
    };
    onUpdateBooking(updated);
    if (pd === 0 && booking.paid > 0 && onDeletePayment) {
      onDeletePayment(booking);
    }
    confetti({ particleCount: 40, spread: 60 });
    setSubView(null);
  };

  // Copy WhatsApp Booking Data Group Alert (Exact format requested)
  const handleCopyGroupAlert = () => {
    const text = formatBookingDataGroupAlert(booking);

    navigator.clipboard?.writeText(text);
    setCopiedAlert(true);
    confetti({ particleCount: 35, spread: 60, origin: { y: 0.7 } });
    setTimeout(() => setCopiedAlert(false), 3000);
  };

  // Submit Payment
  const handleCollectPayment = () => {
    if (payAmount <= 0) return;
    onAddPayment(booking, Number(payAmount), payAccount, payMode, payNote);
    confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
    setSubView(null);
  };

  // Extend Stay Handler
  const handleConfirmExtend = () => {
    const addAmt = Number(extendRate) * Number(extendNights);
    const updated = {
      ...booking,
      nights: booking.nights + Number(extendNights),
      amount: booking.amount + addAmt,
      due: booking.due + addAmt
    };
    onUpdateBooking(updated);
    setSubView(null);
  };

  // Late Check-Out Handler
  const handleLateCheckout = () => {
    const updated = {
      ...booking,
      notes: (booking.notes || '') + ' [Approved Late Check-Out until 3:00 PM]'
    };
    onUpdateBooking(updated);
    alert('Late Check-Out until 3:00 PM recorded for ' + booking.guestName);
  };

  // Early Check-Out Handler
  const handleEarlyCheckout = () => {
    const updated = {
      ...booking,
      status: 'Checked Out',
      notes: (booking.notes || '') + ' [Early Checked Out. Turnaround triggered]'
    };
    onUpdateBooking(updated);
    alert('Early Check-Out completed. Housekeeping notified for room turnaround.');
  };

  // Security Deposit update
  const handleUpdateDeposit = (status) => {
    const updated = {
      ...booking,
      securityDeposit: Number(secDepositAmount),
      securityDepositStatus: status
    };
    onUpdateBooking(updated);
    setSubView(null);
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
      alignItems: 'flex-end',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '0'
    }}>
      <div
        style={{
          background: '#FFFFFF',
          width: '100%',
          maxWidth: '540px',
          maxHeight: '92vh',
          borderRadius: '24px 24px 0 0',
          boxShadow: '0 -10px 40px rgba(0,0,0,0.3)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'slideUp 0.25s ease-out'
        }}
      >
        {/* ======================================================== */}
        {/* HEADER: Matching Screenshot exactly */}
        {/* ======================================================== */}
        <div style={{
          padding: '16px 20px 12px 20px',
          borderBottom: '1px solid #E2E8F0',
          background: '#FFFFFF'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', letterSpacing: '0.5px' }}>
                BOOKING: {booking.id}
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 900, color: '#0F172A', margin: '2px 0 2px 0' }}>
                {booking.guestName}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', fontWeight: 700, color: '#0284C7' }}>
                <Phone size={14} />
                <span>{booking.phone}</span>
              </div>
            </div>

            {/* Top Right Action Cluster: WA, Call, Close */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <a
                href={`https://wa.me/91${booking.phone.replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="tactile-btn"
                style={{
                  background: '#22C55E',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '7px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '12px',
                  fontWeight: 800,
                  textDecoration: 'none',
                  boxShadow: '0 2px 8px rgba(34, 197, 94, 0.3)'
                }}
              >
                <MessageCircle size={15} />
                <span>WA</span>
              </a>

              <a
                href={`tel:${booking.phone}`}
                className="tactile-btn"
                style={{
                  background: '#F1F5F9',
                  color: '#334155',
                  border: '1.5px solid #CBD5E1',
                  borderRadius: '10px',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none'
                }}
              >
                <Phone size={16} />
              </a>

              <button
                onClick={onClose}
                className="tactile-btn"
                style={{
                  background: '#F8FAFC',
                  color: '#64748B',
                  border: '1.5px solid #E2E8F0',
                  borderRadius: '10px',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* TABS: Quick Actions vs Details & Khata */}
        {/* ======================================================== */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          padding: '8px 16px',
          background: '#F8FAFC',
          gap: '8px',
          borderBottom: '1px solid #E2E8F0'
        }}>
          <button
            onClick={() => { setActiveTab('actions'); setSubView(null); }}
            className="tactile-btn"
            style={{
              padding: '10px',
              borderRadius: '12px',
              border: 'none',
              fontSize: '13px',
              fontWeight: 800,
              cursor: 'pointer',
              background: activeTab === 'actions' ? '#0F172A' : '#FFFFFF',
              color: activeTab === 'actions' ? '#FFFFFF' : '#475569',
              boxShadow: activeTab === 'actions' ? '0 2px 8px rgba(15, 23, 42, 0.2)' : 'none',
              transition: 'all 0.15s ease'
            }}
          >
            ⚡ Quick Actions (1 Page)
          </button>
          <button
            onClick={() => { setActiveTab('khata'); setSubView(null); }}
            className="tactile-btn"
            style={{
              padding: '10px',
              borderRadius: '12px',
              border: 'none',
              fontSize: '13px',
              fontWeight: 800,
              cursor: 'pointer',
              background: activeTab === 'khata' ? '#0F172A' : '#FFFFFF',
              color: activeTab === 'khata' ? '#FFFFFF' : '#475569',
              boxShadow: activeTab === 'khata' ? '0 2px 8px rgba(15, 23, 42, 0.2)' : 'none',
              transition: 'all 0.15s ease'
            }}
          >
            📋 Details & Khata (1)
          </button>
        </div>

        {/* ======================================================== */}
        {/* SCROLLABLE BODY */}
        {/* ======================================================== */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', WebkitOverflowScrolling: 'touch' }}>

          {/* PROPERTY & FINANCIAL SUMMARY CARD (Always Visible) */}
          <div style={{
            background: '#FFFFFF',
            borderRadius: '18px',
            border: '1.5px solid #E2E8F0',
            padding: '14px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
            marginBottom: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '16px' }}>🏠</span>
                <span style={{ fontSize: '15px', fontWeight: 900, color: '#0F172A' }}>
                  {booking.property}
                </span>
              </div>
              <span style={{
                background: '#DCFCE7',
                color: '#15803D',
                padding: '3px 8px',
                borderRadius: '8px',
                fontSize: '11px',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                <span>●</span>
                <span>🏠 {booking.source}</span>
              </span>
            </div>

            <div style={{ fontSize: '12.5px', color: '#475569', fontWeight: 700, marginBottom: '12px' }}>
              📅 {booking.checkIn} → {booking.checkOut} ({booking.nights}N • 👥 {booking.guests} Guests)
            </div>

            {/* 3 Metrics Box: TOTAL BILL | PAID | DUE */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              background: '#F8FAFC',
              borderRadius: '12px',
              padding: '10px 8px',
              textAlign: 'center',
              border: '1px solid #F1F5F9'
            }}>
              <div>
                <div style={{ fontSize: '10px', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>
                  TOTAL BILL
                </div>
                <div style={{ fontSize: '16px', fontWeight: 900, color: '#0F172A', marginTop: '2px' }}>
                  ₹{booking.amount.toLocaleString()}
                </div>
              </div>

              <div style={{ borderLeft: '1px solid #E2E8F0', borderRight: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '10px', fontWeight: 800, color: '#16A34A', textTransform: 'uppercase' }}>
                  PAID
                </div>
                <div style={{ fontSize: '16px', fontWeight: 900, color: '#16A34A', marginTop: '2px' }}>
                  ₹{booking.paid.toLocaleString()}
                </div>
                {booking.paid > 0 && (
                  <button
                    onClick={() => {
                      if (window.confirm(`⚠️ Delete this payment of ₹${booking.paid.toLocaleString()} and reset status to Unpaid?`)) {
                        if (onDeletePayment) onDeletePayment(booking);
                        else onUpdateBooking({ ...booking, paid: 0, due: booking.amount, paymentStatus: 'Unpaid' });
                      }
                    }}
                    className="tactile-btn"
                    style={{
                      background: '#FEE2E2',
                      border: '1px solid #FCA5A5',
                      color: '#DC2626',
                      borderRadius: '6px',
                      fontSize: '9.5px',
                      fontWeight: 800,
                      padding: '2px 6px',
                      marginTop: '4px',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '2px'
                    }}
                    title="Delete / Clear Payment"
                  >
                    <Trash2 size={10} />
                    <span>Delete Pay</span>
                  </button>
                )}
              </div>

              <div>
                <div style={{ fontSize: '10px', fontWeight: 800, color: '#E11D48', textTransform: 'uppercase' }}>
                  DUE
                </div>
                <div style={{ fontSize: '16px', fontWeight: 900, color: '#E11D48', marginTop: '2px' }}>
                  ₹{booking.due.toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* TAB 1: QUICK ACTIONS VIEW */}
          {/* ======================================================== */}
          {activeTab === 'actions' && !subView && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

              {/* SECTION 1: QUICK ACTIONS */}
              <div>
                <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#64748B', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  ⚡ QUICK ACTIONS
                </div>

                {/* Big Full-Width Green Button: WhatsApp Group Alert (Copy) */}
                <button
                  onClick={handleCopyGroupAlert}
                  className="tactile-btn"
                  style={{
                    width: '100%',
                    background: copiedAlert ? '#15803D' : '#10B981',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '14px',
                    padding: '13px',
                    fontSize: '13.5px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    marginBottom: '10px',
                    boxShadow: '0 4px 14px rgba(16, 185, 129, 0.3)',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <MessageCircle size={18} />
                  <span>{copiedAlert ? '✓ Group Alert Copied to Clipboard!' : '💬 WhatsApp Group Alert (Copy)'}</span>
                </button>

                {/* 2-Column Grid of 6 Quick Actions */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {/* Edit Booking */}
                  <button
                    onClick={() => setSubView('edit')}
                    className="tactile-btn"
                    style={{
                      background: '#0284C7',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '12px 8px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      boxShadow: '0 2px 6px rgba(2, 132, 199, 0.25)'
                    }}
                  >
                    <span>✏️ Edit Booking</span>
                  </button>

                  {/* + Add Payment */}
                  <button
                    onClick={() => setSubView('payment')}
                    className="tactile-btn"
                    style={{
                      background: '#0D9488',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '12px 8px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      boxShadow: '0 2px 6px rgba(13, 148, 136, 0.25)'
                    }}
                  >
                    <span>💳 + Add Payment</span>
                  </button>

                  {/* Delete Payment Quick Action (Visible when payment recorded) */}
                  {booking.paid > 0 && (
                    <button
                      onClick={() => {
                        if (window.confirm(`⚠️ Are you sure you want to delete this payment of ₹${booking.paid.toLocaleString()}?\n\nThis will remove the payment and reset balance due to ₹${booking.amount.toLocaleString()}.`)) {
                          if (onDeletePayment) onDeletePayment(booking);
                          else onUpdateBooking({ ...booking, paid: 0, due: booking.amount, paymentStatus: 'Unpaid' });
                        }
                      }}
                      className="tactile-btn"
                      style={{
                        background: '#FEF2F2',
                        color: '#DC2626',
                        border: '1.5px solid #FCA5A5',
                        borderRadius: '12px',
                        padding: '12px 8px',
                        fontSize: '12px',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      <Trash2 size={14} />
                      <span>Delete Pay (₹{booking.paid.toLocaleString()})</span>
                    </button>
                  )}

                  {/* Booking Receipt */}
                  <button
                    onClick={() => setSubView('receipt')}
                    className="tactile-btn"
                    style={{
                      background: '#0F172A',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '12px 8px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>📄 Booking Receipt</span>
                  </button>

                  {/* Duplicate Booking */}
                  <button
                    onClick={() => {
                      const dup = {
                        ...booking,
                        id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
                        guestName: `${booking.guestName} (Copy)`
                      };
                      onUpdateBooking(dup);
                      alert('Duplicate booking created: ' + dup.id);
                    }}
                    className="tactile-btn"
                    style={{
                      background: '#4F46E5',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '12px 8px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>📋 Duplicate Booking</span>
                  </button>

                  {/* Bill (No GST) */}
                  <button
                    onClick={() => setSubView('bill-nogst')}
                    className="tactile-btn"
                    style={{
                      background: '#2563EB',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '12px 8px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>📄 Bill (No GST)</span>
                  </button>

                  {/* GST Tax Invoice */}
                  <button
                    onClick={() => setSubView('gst-invoice')}
                    className="tactile-btn"
                    style={{
                      background: '#B45309',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '12px 8px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>📜 GST Tax Invoice</span>
                  </button>
                </div>
              </div>

              {/* SECTION 2: STAY OPERATIONS */}
              <div>
                <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#64748B', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  🏠 STAY OPERATIONS
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
                  {/* Late Check-Out */}
                  <button
                    onClick={handleLateCheckout}
                    className="tactile-btn"
                    style={{
                      background: '#D97706',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '12px 8px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>🌅 Late Check-Out</span>
                  </button>

                  {/* Early Check-Out */}
                  <button
                    onClick={handleEarlyCheckout}
                    className="tactile-btn"
                    style={{
                      background: '#DC2626',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '12px 8px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>⚡ Early Check-Out</span>
                  </button>

                  {/* Extend Stay */}
                  <button
                    onClick={() => setSubView('extend')}
                    className="tactile-btn"
                    style={{
                      background: '#9333EA',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '12px 8px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>⏭️ Extend Stay</span>
                  </button>

                  {/* Security Deposit */}
                  <button
                    onClick={() => setSubView('deposit')}
                    className="tactile-btn"
                    style={{
                      background: '#0D9488',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '12px 8px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>🛡️ Security Deposit</span>
                  </button>

                  {/* Guest Ledger */}
                  <button
                    onClick={() => setActiveTab('khata')}
                    className="tactile-btn"
                    style={{
                      background: '#FFFFFF',
                      color: '#1E293B',
                      border: '1.5px solid #CBD5E1',
                      borderRadius: '12px',
                      padding: '12px 8px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>📄 Guest Ledger</span>
                  </button>

                  {/* Group Receipt */}
                  <button
                    onClick={() => onOpenGroupManager && onOpenGroupManager(booking)}
                    className="tactile-btn"
                    style={{
                      background: '#4338CA',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '12px 8px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>🏢 Group Receipt</span>
                  </button>
                </div>

                {/* Group Manager Full Width Button */}
                <button
                  onClick={() => onOpenGroupManager && onOpenGroupManager(booking)}
                  className="tactile-btn"
                  style={{
                    width: '100%',
                    background: '#7E22CE',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '14px',
                    padding: '12px',
                    fontSize: '13px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    marginBottom: '8px',
                    boxShadow: '0 2px 10px rgba(126, 34, 206, 0.25)'
                  }}
                >
                  <Users size={16} />
                  <span>👨‍👩‍👧‍👦 Group Manager</span>
                </button>

                {/* Delete Booking Full Width Button */}
                <button
                  onClick={() => {
                    if (window.confirm(`Are you sure you want to delete booking for ${booking.guestName}?`)) {
                      onDeleteBooking(booking.id);
                      onClose();
                    }
                  }}
                  className="tactile-btn"
                  style={{
                    width: '100%',
                    background: '#EF4444',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '14px',
                    padding: '12px',
                    fontSize: '13px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Trash2 size={16} />
                  <span>🗑️ Delete Booking</span>
                </button>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 2: DETAILS & KHATA VIEW */}
          {/* ======================================================== */}
          {activeTab === 'khata' && !subView && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{
                background: '#F8FAFC',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                padding: '14px'
              }}>
                <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#0F172A', margin: '0 0 10px 0' }}>
                  Financial Breakdown & Taxes
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                    <span>Room Charges ({booking.nights}N × ₹{(booking.amount / (booking.nights || 1)).toLocaleString()})</span>
                    <span style={{ fontWeight: 700, color: '#0F172A' }}>₹{booking.amount.toLocaleString()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                    <span>GST (12% Composition / Inclusive)</span>
                    <span style={{ fontWeight: 700, color: '#0F172A' }}>₹{Math.round(booking.amount * 0.12).toLocaleString()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                    <span>Security Deposit (Refundable at Checkout)</span>
                    <span style={{ fontWeight: 700, color: '#0D9488' }}>
                      ₹{booking.securityDeposit || 2000} ({booking.securityDepositStatus || 'Collected'})
                    </span>
                  </div>
                  <div style={{ height: '1px', background: '#E2E8F0', margin: '4px 0' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px', fontWeight: 800 }}>
                    <span style={{ color: '#0F172A' }}>Total Amount</span>
                    <span style={{ color: '#0F172A' }}>₹{booking.amount.toLocaleString()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#16A34A', fontWeight: 800 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span>Advance Received ({booking.account || 'Firoz-OD'})</span>
                      {booking.paid > 0 && (
                        <button
                          onClick={() => {
                            if (window.confirm(`⚠️ Are you sure you want to delete this payment of ₹${booking.paid.toLocaleString()}?\n\nThis will remove the payment and update the balance due to ₹${booking.amount.toLocaleString()}.`)) {
                              if (onDeletePayment) onDeletePayment(booking);
                              else onUpdateBooking({ ...booking, paid: 0, due: booking.amount, paymentStatus: 'Unpaid' });
                            }
                          }}
                          className="tactile-btn"
                          style={{
                            background: '#FEE2E2',
                            color: '#DC2626',
                            border: '1px solid #FCA5A5',
                            borderRadius: '6px',
                            padding: '2px 8px',
                            fontSize: '11px',
                            fontWeight: 800,
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '3px'
                          }}
                        >
                          <Trash2 size={11} />
                          <span>Delete Payment</span>
                        </button>
                      )}
                    </div>
                    <span>-₹{booking.paid.toLocaleString()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#E11D48', fontWeight: 900, fontSize: '14px' }}>
                    <span>Net Balance Due to Collect</span>
                    <span>₹{booking.due.toLocaleString()}</span>
                  </div>
                </div>

                {booking.due > 0 && (
                  <button
                    onClick={() => setSubView('payment')}
                    className="tactile-btn"
                    style={{
                      width: '100%',
                      marginTop: '12px',
                      background: '#0D9488',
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
                      gap: '6px'
                    }}
                  >
                    <CreditCard size={16} />
                    <span>Collect Remaining ₹{booking.due.toLocaleString()} Now</span>
                  </button>
                )}
              </div>

              {/* Stay & Operations Details */}
              <div style={{
                background: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                padding: '14px'
              }}>
                <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#0F172A', margin: '0 0 10px 0' }}>
                  Guest Stay & Security Status
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '12px' }}>
                  <div style={{ background: '#F8FAFC', padding: '8px', borderRadius: '8px' }}>
                    <div style={{ color: '#64748B', fontWeight: 700 }}>Smart Lock PIN</div>
                    <div style={{ fontSize: '14px', fontWeight: 900, color: '#D97706', marginTop: '2px' }}>
                      🔑 {booking.lockPin}#
                    </div>
                  </div>

                  <div style={{ background: '#F8FAFC', padding: '8px', borderRadius: '8px' }}>
                    <div style={{ color: '#64748B', fontWeight: 700 }}>Govt ID Proof</div>
                    <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#16A34A', marginTop: '2px' }}>
                      ✓ Aadhaar Verified
                    </div>
                  </div>

                  <div style={{ background: '#F8FAFC', padding: '8px', borderRadius: '8px' }}>
                    <div style={{ color: '#64748B', fontWeight: 700 }}>Caretaker</div>
                    <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#0F172A', marginTop: '2px' }}>
                      Arman (Chinhat)
                    </div>
                  </div>

                  <div style={{ background: '#F8FAFC', padding: '8px', borderRadius: '8px' }}>
                    <div style={{ color: '#64748B', fontWeight: 700 }}>Settlement OD</div>
                    <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#2563EB', marginTop: '2px' }}>
                      {booking.account || 'Firoz-OD'}
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '12px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                    Internal Manager Notes
                  </label>
                  <textarea
                    defaultValue={booking.notes || 'No special instructions recorded.'}
                    rows={2}
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '12px',
                      outline: 'none',
                      resize: 'none'
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* SUBVIEW: ✏️ EDIT BOOKING INLINE */}
          {/* ======================================================== */}
          {subView === 'edit' && (
            <div style={{
              background: '#F8FAFC',
              borderRadius: '16px',
              border: '1.5px solid #0284C7',
              padding: '16px',
              animation: 'fadeIn 0.2s ease-out'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Edit3 size={18} color="#0284C7" />
                  <span>Edit Booking Details</span>
                </h4>
                <button
                  onClick={() => setSubView(null)}
                  style={{ background: 'none', border: 'none', color: '#64748B', fontWeight: 800, cursor: 'pointer' }}
                >
                  Cancel
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>Guest Name</label>
                    <input
                      type="text"
                      value={editGuestName}
                      onChange={e => setEditGuestName(e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '12.5px', fontWeight: 700, boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>Phone Number</label>
                    <input
                      type="text"
                      value={editPhone}
                      onChange={e => setEditPhone(e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '12.5px', fontWeight: 700, boxSizing: 'border-box' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>Check-In Date</label>
                    <input
                      type="date"
                      value={editCheckIn}
                      onChange={e => setEditCheckIn(e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 700, boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>Check-Out Date</label>
                    <input
                      type="date"
                      value={editCheckOut}
                      onChange={e => setEditCheckOut(e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 700, boxSizing: 'border-box' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>Total Bill (₹)</label>
                    <input
                      type="number"
                      value={editAmount}
                      onChange={e => setEditAmount(e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '12.5px', fontWeight: 800, boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3px' }}>
                      <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569' }}>Paid (₹)</label>
                      {editPaid > 0 && (
                        <button
                          type="button"
                          onClick={() => setEditPaid(0)}
                          style={{
                            background: '#FEE2E2',
                            color: '#DC2626',
                            border: '1px solid #FCA5A5',
                            borderRadius: '4px',
                            fontSize: '9px',
                            fontWeight: 800,
                            padding: '1px 5px',
                            cursor: 'pointer'
                          }}
                        >
                          Reset to 0
                        </button>
                      )}
                    </div>
                    <input
                      type="number"
                      value={editPaid}
                      onChange={e => setEditPaid(e.target.value === '' ? '' : Number(e.target.value))}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '12.5px', fontWeight: 800, color: '#16A34A', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>Lock PIN</label>
                    <input
                      type="text"
                      value={editLockPin}
                      onChange={e => setEditLockPin(e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '12.5px', fontWeight: 800, fontFamily: 'monospace', boxSizing: 'border-box' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>Notes / Special Requests</label>
                  <textarea
                    rows={2}
                    value={editNotes}
                    onChange={e => setEditNotes(e.target.value)}
                    placeholder="Guest notes, extra beds, arrival time..."
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '12px', resize: 'none', boxSizing: 'border-box' }}
                  />
                </div>

                <button
                  onClick={handleSaveBookingEdit}
                  className="tactile-btn"
                  style={{
                    background: '#0284C7',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '12px',
                    fontSize: '13px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    marginTop: '6px',
                    boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)'
                  }}
                >
                  Save Booking Changes
                </button>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* SUBVIEW: + ADD PAYMENT MODAL INLINE */}
          {/* ======================================================== */}
          {subView === 'payment' && (
            <div style={{
              background: '#F8FAFC',
              borderRadius: '16px',
              border: '1.5px solid #0D9488',
              padding: '16px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CreditCard size={18} color="#0D9488" />
                  <span>Record Payment Settlement</span>
                </h4>
                <button
                  onClick={() => setSubView(null)}
                  style={{ background: 'none', border: 'none', color: '#64748B', fontWeight: 800, cursor: 'pointer' }}
                >
                  Cancel
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '4px' }}>
                    Payment Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={payAmount}
                    onChange={e => setPayAmount(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: '1.5px solid #CBD5E1',
                      fontSize: '16px',
                      fontWeight: 800,
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '4px' }}>
                    Deposit Into OD Account (Default: Firoz-OD)
                  </label>
                  <select
                    value={payAccount}
                    onChange={e => setPayAccount(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '10px',
                      border: '1.5px solid #CBD5E1',
                      fontSize: '13px',
                      fontWeight: 800,
                      outline: 'none'
                    }}
                  >
                    <option value="Firoz-OD">Firoz-OD (Default Account)</option>
                    <option value="Praveen-OD">Praveen-OD (TUHH-OD)</option>
                    <option value="Shahenshah-OD">Shahenshah-OD</option>
                    <option value="Company A/C">Company A/C (Online)</option>
                  </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '4px' }}>
                      Payment Mode
                    </label>
                    <select
                      value={payMode}
                      onChange={e => setPayMode(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px',
                        borderRadius: '10px',
                        border: '1.5px solid #CBD5E1',
                        fontSize: '13px',
                        fontWeight: 700,
                        outline: 'none'
                      }}
                    >
                      <option value="UPI">Direct UPI (QR / PhonePe / GPay)</option>
                      <option value="Cash">Cash Collected on-ground</option>
                      <option value="Bank Transfer">NEFT / IMPS Bank Transfer</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '4px' }}>
                      Payment Note
                    </label>
                    <input
                      type="text"
                      value={payNote}
                      onChange={e => setPayNote(e.target.value)}
                      placeholder="e.g. UPI Ref: 3349102"
                      style={{
                        width: '100%',
                        padding: '10px',
                        borderRadius: '10px',
                        border: '1.5px solid #CBD5E1',
                        fontSize: '13px',
                        outline: 'none'
                      }}
                    />
                  </div>
                </div>

                <button
                  onClick={handleCollectPayment}
                  className="tactile-btn"
                  style={{
                    background: '#0D9488',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '12px',
                    fontSize: '14px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    marginTop: '6px'
                  }}
                >
                  ✓ Confirm & Credit ₹{Number(payAmount).toLocaleString()} into {payAccount}
                </button>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* SUBVIEW 1: 📱 DEDICATED MOBILE PAYMENT SLIP (OLD APP MATCH)*/}
          {/* ======================================================== */}
          {subView === 'receipt' && (
            <div style={{
              background: '#F1F5F9',
              borderRadius: '20px',
              border: '1.5px solid #CBD5E1',
              padding: '12px',
              animation: 'fadeIn 0.2s ease-out'
            }}>
              {/* Slip Top Controls */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontSize: '12px', fontWeight: 900, color: '#0F172A', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>📱</span>
                  <span>Official Mobile Payment Voucher Slip</span>
                </span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    onClick={() => window.print()}
                    style={{ background: '#0F172A', color: '#fff', border: 'none', borderRadius: '8px', padding: '5px 10px', fontSize: '11px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                  >
                    <Printer size={12} />
                    <span>Print PDF</span>
                  </button>
                  <button
                    onClick={() => {
                      const text = `🧾 *THE UNIQUE HAVEN HOMES — OFFICIAL PAYMENT SLIP*\n━━━━━━━━━━━━━━━━━━\n🔖 *Ref:* UHH-REC/${booking.id}\n👤 *Guest:* ${booking.guestName} (${booking.phone})\n🏠 *Property:* ${booking.property}\n📅 *Stay:* ${booking.checkIn} to ${booking.checkOut} (${booking.nights}N • 👥 ${booking.guests} Guests)\n🔑 *Smart Lock PIN:* ${booking.lockPin || '1061'}#\n━━━━━━━━━━━━━━━━━━\n💰 *Total Stay Bill:* ₹${booking.amount.toLocaleString('en-IN')}\n🟢 *Advance Paid:* ₹${booking.paid.toLocaleString('en-IN')} (${numToWords(booking.paid)})\n${booking.due > 0 ? `🔴 *Balance Due at Check-in:* ₹${booking.due.toLocaleString('en-IN')}` : `✅ *Status:* FULL PAYMENT SETTLED`}\n━━━━━━━━━━━━━━━━━━\n👑 Shahanshah: +91 94500 55554 | Firoz Khan: +91 82996 00709\n_Approved Official Digital Voucher_`;
                      window.open(`https://wa.me/91${booking.phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`, '_blank');
                    }}
                    style={{ background: '#22C55E', color: '#fff', border: 'none', borderRadius: '8px', padding: '5px 10px', fontSize: '11px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                  >
                    <Share2 size={12} />
                    <span>WA Slip</span>
                  </button>
                  <button
                    onClick={() => setSubView(null)}
                    style={{ background: '#FFFFFF', border: '1px solid #CBD5E1', borderRadius: '8px', padding: '5px 10px', fontSize: '11px', fontWeight: 800, color: '#64748B', cursor: 'pointer' }}
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* 🎫 VERTICAL MOBILE SLIP CARD (Matching booking-receipt.js #uhhMobileSlipCard) */}
              <div
                id="uhhMobileSlipCard"
                style={{
                  width: '100%',
                  maxWidth: '520px',
                  background: '#FFFFFF',
                  color: '#0F172A',
                  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
                  padding: '18px 16px',
                  borderRadius: '16px',
                  boxSizing: 'border-box',
                  border: '2px solid #0F172A',
                  margin: '0 auto',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.08)'
                }}
              >
                {/* Header Strip */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #E2E8F0', paddingBottom: '10px', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#0F172A', color: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '18px' }}>
                      H
                    </div>
                    <div>
                      <div style={{ fontSize: '9.5px', fontWeight: 900, letterSpacing: '0.8px', textTransform: 'uppercase', color: '#B45309' }}>
                        THE UNIQUE HAVEN HOMES
                      </div>
                      <div style={{ fontSize: '14px', fontWeight: 900, color: '#0F172A', lineHeight: 1.2 }}>
                        {TUHH_COMPANY.name}
                      </div>
                      <div style={{ fontSize: '10.5px', color: '#475569', marginTop: '2px', fontWeight: 600 }}>
                        📞 +91 80905 18744 · Lucknow, UP
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ background: '#0F172A', color: '#FFFFFF', padding: '3px 8px', borderRadius: '6px', fontSize: '10px', fontWeight: 800, textTransform: 'uppercase' }}>
                      Official Pass
                    </div>
                    <div style={{ fontSize: '10px', color: '#64748B', marginTop: '3px', fontWeight: 700 }}>
                      {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </div>
                  </div>
                </div>

                {/* 🎫 IRCTC-Style PNR / Booking Reference Bar */}
                <div style={{ background: '#0F172A', color: '#FFFFFF', borderRadius: '8px', padding: '8px 12px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '9px', fontWeight: 800, letterSpacing: '0.8px', color: '#94A3B8', textTransform: 'uppercase' }}>
                      BOOKING REFERENCE / PNR
                    </div>
                    <div style={{ fontSize: '15px', fontWeight: 900, fontFamily: 'monospace', letterSpacing: '0.6px', color: '#38BDF8' }}>
                      UHH-REC/{booking.id}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ background: '#4F46E5', color: '#fff', fontSize: '10px', padding: '2px 8px', borderRadius: '10px', fontWeight: 800, textTransform: 'uppercase' }}>
                      Single Homestay
                    </span>
                  </div>
                </div>

                {/* Status Banner */}
                <div style={{
                  background: booking.due > 0 ? '#FEF9C3' : '#ECFDF5',
                  border: `1.5px solid ${booking.due > 0 ? '#F59E0B' : '#10B981'}`,
                  color: booking.due > 0 ? '#854D0E' : '#065F46',
                  borderRadius: '10px',
                  padding: '8px 10px',
                  marginBottom: '10px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '13px', fontWeight: 900 }}>
                    {booking.due > 0 ? `⚠️ ADVANCE PAID · ₹${booking.due.toLocaleString('en-IN')} DUE AT CHECK-IN` : '✅ FULL PAYMENT SETTLED'}
                  </div>
                </div>

                {/* Primary Guest Details */}
                <div style={{ background: '#F8FAFC', border: '1.5px solid #CBD5E1', borderRadius: '10px', padding: '10px 12px', marginBottom: '10px' }}>
                  <div style={{ fontSize: '9.5px', fontWeight: 900, color: '#B45309', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Primary Guest Details
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 900, color: '#0F172A', marginTop: '2px' }}>
                    {booking.guestName}
                  </div>
                  <div style={{ fontSize: '12px', color: '#1E293B', marginTop: '3px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                    <span>📱 <strong>{booking.phone}</strong></span>
                    <span>👥 <strong>{booking.guests || 2} Guests Total</strong></span>
                    <span>🌐 <strong>{booking.source || 'Direct'}</strong></span>
                  </div>
                </div>

                {/* Reserved Homestay Card */}
                <div style={{ background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: '10px', padding: '10px 12px', marginBottom: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                    <div>
                      <div style={{ fontSize: '9.5px', fontWeight: 800, color: '#B45309', textTransform: 'uppercase' }}>Booked Homestay</div>
                      <div style={{ fontSize: '15px', fontWeight: 900, color: '#0F172A' }}>{booking.property}</div>
                      <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>📍 Blossom Skyline / Gomti Nagar, Lucknow</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '15px', fontWeight: 900, color: '#0F172A' }}>₹{booking.amount.toLocaleString('en-IN')}</div>
                      <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'monospace' }}>#{booking.id.slice(-6)}</div>
                    </div>
                  </div>

                  <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '8px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '9.5px', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>Check-In</div>
                      <div style={{ fontSize: '12px', fontWeight: 800, color: '#0F172A' }}>{booking.checkIn}</div>
                      <div style={{ fontSize: '10.5px', color: '#475569' }}>⏰ 14:00</div>
                    </div>
                    <div style={{ color: '#94A3B8', fontWeight: 'bold' }}>&rarr;</div>
                    <div>
                      <div style={{ fontSize: '9.5px', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>Check-Out</div>
                      <div style={{ fontSize: '12px', fontWeight: 800, color: '#0F172A' }}>{booking.checkOut}</div>
                      <div style={{ fontSize: '10.5px', color: '#475569' }}>⏰ 11:00</div>
                    </div>
                    <div style={{ borderLeft: '1px dashed #CBD5E1', paddingLeft: '8px' }}>
                      <div style={{ fontSize: '9.5px', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>Stay</div>
                      <div style={{ fontSize: '12px', fontWeight: 800, color: '#4F46E5' }}>{booking.nights} Night(s)</div>
                      <div style={{ fontSize: '10.5px', color: '#475569' }}>🔑 PIN: {booking.lockPin || '1061'}#</div>
                    </div>
                  </div>
                </div>

                {/* Financial Statement Hero Metric Boxes */}
                <div style={{ border: '1.5px solid #0F172A', borderRadius: '10px', overflow: 'hidden', marginBottom: '10px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', background: '#F8FAFC', textAlign: 'center' }}>
                    <div style={{ padding: '8px 4px', borderRight: '1px solid #CBD5E1' }}>
                      <div style={{ fontSize: '9px', fontWeight: 900, color: '#475569', textTransform: 'uppercase' }}>Stay Total</div>
                      <div style={{ fontSize: '15px', fontWeight: 900, color: '#0F172A', marginTop: '2px' }}>₹{booking.amount.toLocaleString('en-IN')}</div>
                    </div>
                    <div style={{ padding: '8px 4px', borderRight: '1px solid #CBD5E1', background: '#F0FDF4' }}>
                      <div style={{ fontSize: '9px', fontWeight: 900, color: '#15803D', textTransform: 'uppercase' }}>Advance Paid</div>
                      <div style={{ fontSize: '15px', fontWeight: 900, color: '#059669', marginTop: '2px' }}>₹{booking.paid.toLocaleString('en-IN')}</div>
                    </div>
                    <div style={{ padding: '8px 4px', background: booking.due > 0 ? '#FEF2F2' : '#F0FDF4' }}>
                      <div style={{ fontSize: '9px', fontWeight: 900, color: booking.due > 0 ? '#DC2626' : '#15803D', textTransform: 'uppercase' }}>
                        {booking.due > 0 ? 'Due at Check-in' : 'Cleared'}
                      </div>
                      <div style={{ fontSize: '15px', fontWeight: 900, color: booking.due > 0 ? '#DC2626' : '#059669', marginTop: '2px' }}>
                        ₹{booking.due.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>

                  {/* Payment Log */}
                  <div style={{ padding: '8px 10px', background: '#FFFFFF', borderTop: '1px solid #CBD5E1', fontSize: '11px' }}>
                    <div style={{ fontWeight: 800, color: '#0F172A', marginBottom: '3px' }}>
                      💳 Payment Log: Recorded via <b>UPI / Firoz-OD</b> (Settled)
                    </div>
                    <div style={{ color: '#475569' }}>
                      <strong>Advance Paid in Words:</strong> <span style={{ color: '#059669', fontWeight: 800 }}>{numToWords(booking.paid)}</span>
                      {booking.due > 0 && (
                        <span> &bull; <strong>Balance Due:</strong> <span style={{ color: '#DC2626', fontWeight: 800 }}>{numToWords(booking.due)}</span></span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Support Strip */}
                <div style={{ background: '#F8FAFC', border: '1.5px solid #CBD5E1', borderRadius: '10px', padding: '8px 10px', marginBottom: '10px', fontSize: '10.5px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    👑 <strong>Shahanshah:</strong> +91 94500 55554<br />
                    👑 <strong>Firoz Khan:</strong> +91 82996 00709
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong>Operations Director:</strong><br />
                    Praveen Singh: +91 80905 18744
                  </div>
                </div>

                {/* Compact Guidelines */}
                <div style={{ background: '#F8FAFC', border: '1px solid #CBD5E1', borderRadius: '8px', padding: '8px 10px', marginBottom: '10px', fontSize: '10px', color: '#334155', lineHeight: 1.4 }}>
                  <div style={{ fontWeight: 900, color: '#0F172A', marginBottom: '2px' }}>📋 Important Stay Guidelines:</div>
                  • Original Govt Photo ID (Aadhaar / Passport / DL) mandatory at check-in.<br />
                  • Check-in: 02:00 PM | Check-out: 11:00 AM.<br />
                  • Remaining balance must be settled before door unlock / key handover.
                </div>

                {/* Footer Signature & Stamp */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1.5px solid #0F172A', paddingTop: '6px' }}>
                  <div style={{ fontSize: '9.5px', color: '#64748B', lineHeight: 1.3 }}>
                    <strong style={{ color: '#0F172A' }}>{TUHH_COMPANY.name}</strong><br />
                    CIN: {TUHH_COMPANY.cin} &bull; PAN: {TUHH_COMPANY.pan}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ borderBottom: '1px dashed #CBD5E1', width: '100px', marginLeft: 'auto', marginBottom: '2px' }} />
                    <div style={{ fontSize: '9.5px', color: '#475569', fontWeight: 800 }}>Authorised Signatory</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* SUBVIEW 2: 📄 FORMAL BILL (NO GST)                       */}
          {/* ======================================================== */}
          {subView === 'bill-nogst' && (
            <div
              id="uhhNonGstBillCard"
              style={{
                background: '#FFFFFF',
                borderRadius: '20px',
                border: '1.5px solid #CBD5E1',
                padding: '24px 20px',
                boxShadow: '0 8px 30px rgba(0,0,0,0.06)',
                animation: 'fadeIn 0.2s ease-out'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #E2E8F0', paddingBottom: '14px', marginBottom: '16px' }}>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 900, color: '#E11D48', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
                    OFFICIAL HOSPITALITY BILL (NO GST)
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: 900, color: '#0F172A', margin: '3px 0 0 0' }}>
                    {TUHH_COMPANY.name}
                  </h3>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>
                    {TUHH_COMPANY.address} &bull; CIN: {TUHH_COMPANY.cin}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ background: '#0F172A', color: '#FFFFFF', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 800 }}>
                    BILL VOUCHER
                  </span>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: '4px', fontWeight: 700 }}>
                    Bill #: TUHH/BILL/2026/{booking.id.slice(-6)}
                  </div>
                </div>
              </div>

              {/* Guest & Stay Details Meta */}
              <div style={{ background: '#F8FAFC', borderRadius: '12px', border: '1px solid #E2E8F0', padding: '12px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px', marginBottom: '16px' }}>
                <div><b>Guest Name:</b> {booking.guestName}</div>
                <div><b>Stay Period:</b> {booking.checkIn} to {booking.checkOut}</div>
                <div><b>Contact Phone:</b> {booking.phone}</div>
                <div><b>Duration:</b> {booking.nights} Night(s) &bull; 👥 {booking.guests} Guests</div>
                <div><b>Property / Unit:</b> {booking.property}</div>
                <div><b>Bill Date:</b> {new Date().toLocaleDateString('en-IN')}</div>
              </div>

              {/* Particulars Table */}
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', marginBottom: '16px' }}>
                <thead>
                  <tr style={{ background: '#F1F5F9', borderBottom: '1.5px solid #CBD5E1', textAlign: 'left' }}>
                    <th style={{ padding: '8px 10px', fontWeight: 800, color: '#334155' }}>Particulars / Description</th>
                    <th style={{ padding: '8px 10px', fontWeight: 800, color: '#334155', textAlign: 'center' }}>Nights</th>
                    <th style={{ padding: '8px 10px', fontWeight: 800, color: '#334155', textAlign: 'right' }}>Rate</th>
                    <th style={{ padding: '8px 10px', fontWeight: 800, color: '#334155', textAlign: 'right' }}>Total (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <td style={{ padding: '10px' }}>
                      <b>Serviced Luxury Homestay Accommodation</b>
                      <div style={{ fontSize: '10.5px', color: '#64748B' }}>{booking.property} (Private Stay with High-Speed Wi-Fi &amp; Housekeeping)</div>
                    </td>
                    <td style={{ padding: '10px', textAlign: 'center', fontWeight: 700 }}>{booking.nights}N</td>
                    <td style={{ padding: '10px', textAlign: 'right' }}>₹{Math.round(booking.amount / booking.nights).toLocaleString('en-IN')}</td>
                    <td style={{ padding: '10px', textAlign: 'right', fontWeight: 900 }}>₹{booking.amount.toLocaleString('en-IN')}</td>
                  </tr>
                </tbody>
              </table>

              {/* Settlement Summary */}
              <div style={{ background: '#F8FAFC', borderRadius: '12px', border: '1px solid #E2E8F0', padding: '12px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '3px 0' }}>
                  <span>Total Bill Amount:</span>
                  <b>₹{booking.amount.toLocaleString('en-IN')}</b>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '3px 0', color: '#16A34A' }}>
                  <span>Amount Paid / Settled:</span>
                  <b>₹{booking.paid.toLocaleString('en-IN')}</b>
                </div>
                {booking.due > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', padding: '4px 0', color: '#DC2626', fontWeight: 900, borderTop: '1px dashed #CBD5E1', marginTop: '4px' }}>
                    <span>Balance Due at Check-in:</span>
                    <span>₹{booking.due.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div style={{ fontSize: '11px', color: '#64748B', marginTop: '6px' }}>
                  <b>In Words:</b> {numToWords(booking.paid)}
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => window.print()}
                  className="tactile-btn"
                  style={{ flex: 1, background: '#0F172A', color: '#fff', border: 'none', borderRadius: '12px', padding: '10px', fontSize: '12.5px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                >
                  <Printer size={15} />
                  <span>Print Bill</span>
                </button>
                <button
                  onClick={() => setSubView(null)}
                  className="tactile-btn"
                  style={{ background: '#F1F5F9', color: '#64748B', border: '1px solid #CBD5E1', borderRadius: '12px', padding: '10px 18px', fontSize: '12.5px', fontWeight: 800, cursor: 'pointer' }}
                >
                  Close
                </button>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* SUBVIEW 3: 📜 FORMAL GST TAX INVOICE                     */}
          {/* ======================================================== */}
          {subView === 'gst-invoice' && (
            <div
              id="uhhGstInvoiceCard"
              style={{
                background: '#FFFFFF',
                borderRadius: '20px',
                border: '1.5px solid #CBD5E1',
                padding: '24px 20px',
                boxShadow: '0 8px 30px rgba(0,0,0,0.06)',
                animation: 'fadeIn 0.2s ease-out'
              }}
            >
              {/* GST Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #0F172A', paddingBottom: '14px', marginBottom: '16px' }}>
                <div>
                  <div style={{ background: '#0F172A', color: '#FFFFFF', padding: '3px 8px', borderRadius: '6px', fontSize: '10px', fontWeight: 800, display: 'inline-block', marginBottom: '4px' }}>
                    TAX INVOICE
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: 900, color: '#0F172A', margin: 0 }}>
                    {TUHH_COMPANY.name}
                  </h3>
                  <div style={{ fontSize: '11px', color: '#334155', marginTop: '2px' }}>
                    {TUHH_COMPANY.address}<br />
                    <b>GSTIN:</b> {TUHH_COMPANY.gstin} &bull; <b>PAN:</b> {TUHH_COMPANY.pan} &bull; <b>CIN:</b> {TUHH_COMPANY.cin}
                  </div>
                </div>

                <div style={{ textAlign: 'right', fontSize: '11.5px' }}>
                  <div style={{ fontWeight: 900, color: '#0F172A' }}>Invoice #: TUHH/GST/26-27/{booking.id.slice(-5)}</div>
                  <div style={{ color: '#64748B', marginTop: '2px' }}>Date: {new Date().toLocaleDateString('en-IN')}</div>
                  <div style={{ color: '#64748B' }}>Place of Supply: <b>Uttar Pradesh (09)</b></div>
                  <div style={{ color: '#64748B' }}>Reverse Charge: <b>No</b></div>
                </div>
              </div>

              {/* Billed To */}
              <div style={{ background: '#F8FAFC', borderRadius: '10px', border: '1px solid #E2E8F0', padding: '10px 14px', marginBottom: '14px', fontSize: '12px' }}>
                <div style={{ fontSize: '10px', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>Billed To Guest:</div>
                <div style={{ fontSize: '14px', fontWeight: 900, color: '#0F172A', marginTop: '2px' }}>{booking.guestName}</div>
                <div style={{ color: '#475569' }}>Phone: {booking.phone} &bull; State: Uttar Pradesh</div>
              </div>

              {/* GST Itemized Table */}
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11.5px', marginBottom: '16px' }}>
                <thead>
                  <tr style={{ background: '#F1F5F9', borderBottom: '1.5px solid #CBD5E1', textAlign: 'left' }}>
                    <th style={{ padding: '8px' }}>SAC Code &amp; Description</th>
                    <th style={{ padding: '8px', textAlign: 'center' }}>Qty</th>
                    <th style={{ padding: '8px', textAlign: 'right' }}>Taxable Val</th>
                    <th style={{ padding: '8px', textAlign: 'right' }}>CGST 6%</th>
                    <th style={{ padding: '8px', textAlign: 'right' }}>SGST 6%</th>
                    <th style={{ padding: '8px', textAlign: 'right' }}>Total (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <td style={{ padding: '10px 8px' }}>
                      <b>SAC 996311</b>: Serviced Homestay Accommodation<br />
                      <span style={{ fontSize: '10.5px', color: '#64748B' }}>{booking.property} ({booking.checkIn} to {booking.checkOut})</span>
                    </td>
                    <td style={{ padding: '10px 8px', textAlign: 'center' }}>{booking.nights}N</td>
                    <td style={{ padding: '10px 8px', textAlign: 'right' }}>₹{Math.round(booking.amount / 1.12).toLocaleString('en-IN')}</td>
                    <td style={{ padding: '10px 8px', textAlign: 'right' }}>₹{Math.round((booking.amount / 1.12) * 0.06).toLocaleString('en-IN')}</td>
                    <td style={{ padding: '10px 8px', textAlign: 'right' }}>₹{Math.round((booking.amount / 1.12) * 0.06).toLocaleString('en-IN')}</td>
                    <td style={{ padding: '10px 8px', textAlign: 'right', fontWeight: 900 }}>₹{booking.amount.toLocaleString('en-IN')}</td>
                  </tr>
                </tbody>
              </table>

              {/* Total & Bank Details */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px', fontSize: '11.5px' }}>
                <div style={{ background: '#F8FAFC', padding: '10px', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontWeight: 800, color: '#0F172A', marginBottom: '3px' }}>Bank Details for NEFT / RTGS:</div>
                  <div>Bank: <b>{TUHH_COMPANY.bankDetails.bankName}</b></div>
                  <div>A/C Name: <b>{TUHH_COMPANY.bankDetails.accountName}</b></div>
                  <div>A/C No: <b>{TUHH_COMPANY.bankDetails.accountNumber}</b></div>
                  <div>IFSC: <b>{TUHH_COMPANY.bankDetails.ifsc}</b></div>
                </div>

                <div style={{ background: '#F8FAFC', padding: '10px', borderRadius: '10px', border: '1px solid #E2E8F0', textAlign: 'right' }}>
                  <div>Total Taxable Amount: <b>₹{Math.round(booking.amount / 1.12).toLocaleString('en-IN')}</b></div>
                  <div>Total Tax (CGST + SGST 12%): <b>₹{Math.round(booking.amount - (booking.amount / 1.12)).toLocaleString('en-IN')}</b></div>
                  <div style={{ fontSize: '15px', fontWeight: 900, color: '#0F172A', marginTop: '6px', borderTop: '1px solid #CBD5E1', paddingTop: '4px' }}>
                    Invoice Total: ₹{booking.amount.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: '10.5px', color: '#16A34A', fontWeight: 800, marginTop: '2px' }}>
                    Total In Words: {numToWords(booking.amount)}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => window.print()}
                  className="tactile-btn"
                  style={{ flex: 1, background: '#B45309', color: '#fff', border: 'none', borderRadius: '12px', padding: '10px', fontSize: '12.5px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                >
                  <Printer size={15} />
                  <span>Print GST Invoice</span>
                </button>
                <button
                  onClick={() => setSubView(null)}
                  className="tactile-btn"
                  style={{ background: '#F1F5F9', color: '#64748B', border: '1px solid #CBD5E1', borderRadius: '12px', padding: '10px 18px', fontSize: '12.5px', fontWeight: 800, cursor: 'pointer' }}
                >
                  Close
                </button>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* SUBVIEW: EXTEND STAY */}
          {/* ======================================================== */}
          {subView === 'extend' && (
            <div style={{
              background: '#FDF4FF',
              borderRadius: '16px',
              border: '1.5px solid #9333EA',
              padding: '16px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#581C87', margin: 0 }}>
                  ⏭️ Extend Guest Stay
                </h4>
                <button
                  onClick={() => setSubView(null)}
                  style={{ background: 'none', border: 'none', color: '#64748B', fontWeight: 800, cursor: 'pointer' }}
                >
                  Cancel
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '4px' }}>
                    Extra Nights to Add
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={extendNights}
                    onChange={e => setExtendNights(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1.5px solid #CBD5E1',
                      fontSize: '15px',
                      fontWeight: 800,
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '4px' }}>
                    Nightly Rate (₹)
                  </label>
                  <input
                    type="number"
                    value={extendRate}
                    onChange={e => setExtendRate(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1.5px solid #CBD5E1',
                      fontSize: '15px',
                      fontWeight: 800,
                      outline: 'none'
                    }}
                  />
                </div>

                <div style={{ background: '#FFFFFF', padding: '10px', borderRadius: '8px', fontSize: '12px', fontWeight: 700, color: '#581C87' }}>
                  Additional Cost: ₹{(Number(extendRate) * Number(extendNights)).toLocaleString()} (Added to Due Balance)
                </div>

                <button
                  onClick={handleConfirmExtend}
                  className="tactile-btn"
                  style={{
                    background: '#9333EA',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '10px',
                    fontSize: '13px',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  Confirm Stay Extension
                </button>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* SUBVIEW: SECURITY DEPOSIT */}
          {/* ======================================================== */}
          {subView === 'deposit' && (
            <div style={{
              background: '#F0FDFA',
              borderRadius: '16px',
              border: '1.5px solid #0D9488',
              padding: '16px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#134E4A', margin: 0 }}>
                  🛡️ Manage Security Deposit
                </h4>
                <button
                  onClick={() => setSubView(null)}
                  style={{ background: 'none', border: 'none', color: '#64748B', fontWeight: 800, cursor: 'pointer' }}
                >
                  Cancel
                </button>
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '4px' }}>
                  Deposit Amount (₹)
                </label>
                <input
                  type="number"
                  value={secDepositAmount}
                  onChange={e => setSecDepositAmount(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1.5px solid #CBD5E1',
                    fontSize: '15px',
                    fontWeight: 800,
                    outline: 'none',
                    marginBottom: '10px'
                  }}
                />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <button
                    onClick={() => handleUpdateDeposit('Collected')}
                    className="tactile-btn"
                    style={{
                      background: '#0D9488',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '10px',
                      padding: '10px',
                      fontSize: '12px',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    ✓ Mark Collected
                  </button>
                  <button
                    onClick={() => handleUpdateDeposit('Refunded')}
                    className="tactile-btn"
                    style={{
                      background: '#0F172A',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '10px',
                      padding: '10px',
                      fontSize: '12px',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    🔄 Mark Refunded
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
