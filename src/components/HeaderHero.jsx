import React, { useState } from 'react';
import { 
  Search, Bell, Plus, Calendar, Key, MessageCircle, 
  CreditCard, Sparkles, TrendingUp, Users, ChevronDown, ChevronUp,
  Eye, EyeOff, Globe, Camera, Layers, CheckSquare, ReceiptText, Wallet, Building2
} from 'lucide-react';

export function HeaderHero({ 
  onQuickAction, 
  revenue = 1304108, 
  activeStays = 14,
  pendingApprovalsCount = 0,
  currentUser,
  onOpenApprovals,
  onOpenSearch,
  onOpenBookingDataStatus,
  onOpenProfileDP
}) {
  const [showBalance, setShowBalance] = useState(true);
  const [expandedActions, setExpandedActions] = useState(false);

  const isCaretaker = currentUser?.role === 'caretaker';

  // Exactly 8 main actions requested by user:
  // Row 1: New Booking | Multi Booking | Calendar | Task
  // Row 2: Expenses | OD Accounts | Investors | Properties
  const mainActions = isCaretaker ? [
    { id: 'calendar', label: 'My Calendar', icon: Calendar, color: '#2563EB', bg: '#DBEAFE' },
    { id: 'guest-pass', label: 'Guest Pass', icon: Key, color: '#D97706', bg: '#FEF3C7' },
    { id: 'wa-status', label: 'WA Status', icon: MessageCircle, color: '#16A34A', bg: '#DCFCE7' }
  ] : [
    { id: 'new-booking', label: 'New Booking', icon: Plus, color: '#E11D48', bg: '#FFE4E6' },
    { id: 'multi-booking', label: 'Multi Booking', icon: Layers, color: '#7C3AED', bg: '#EDE9FE' },
    { id: 'calendar', label: 'Calendar', icon: Calendar, color: '#2563EB', bg: '#DBEAFE' },
    { id: 'task', label: 'Task', icon: CheckSquare, color: '#EA580C', bg: '#FFEDD5' },
    { id: 'expenses', label: 'Expenses', icon: ReceiptText, color: '#BE123C', bg: '#FFE4E6' },
    { id: 'od-accounts', label: 'OD Accounts', icon: Wallet, color: '#0284C7', bg: '#E0F2FE' },
    { id: 'investors', label: 'Investors', icon: TrendingUp, color: '#0D9488', bg: '#CCFBF1' },
    { id: 'properties', label: 'Properties', icon: Building2, color: '#4F46E5', bg: '#EEF2FF' }
  ];

  const extraActions = isCaretaker ? [] : [
    { id: 'guest-pass', label: 'Guest Pass', icon: Key, color: '#D97706', bg: '#FEF3C7' },
    { id: 'wa-status', label: 'WA Status', icon: MessageCircle, color: '#16A34A', bg: '#DCFCE7' },
    { id: 'payment', label: 'Add Payment', icon: CreditCard, color: '#9333EA', bg: '#F3E8FF' },
    { id: 'whatsapp', label: 'WhatsApp Hub', icon: MessageCircle, color: '#15803D', bg: '#DCFCE7' }
  ];

  const visibleActions = expandedActions ? [...mainActions, ...extraActions] : mainActions;

  const handleActionClick = (id) => {
    if (id === 'wa-status') {
      onOpenBookingDataStatus();
    } else {
      onQuickAction(id);
    }
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #BE123C 0%, #E11D48 50%, #F43F5E 100%)',
      paddingTop: 'max(56px, calc(env(safe-area-inset-top) + 20px))',
      paddingBottom: '26px',
      paddingLeft: '18px',
      paddingRight: '18px',
      borderRadius: '0 0 28px 28px',
      color: '#FFFFFF',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 10px 30px -5px rgba(225, 29, 72, 0.35)'
    }}>
      {/* Background Decorative Silhouette */}
      <div style={{
        position: 'absolute',
        bottom: -10,
        right: -20,
        opacity: 0.12,
        pointerEvents: 'none',
        userSelect: 'none'
      }}>
        <svg width="260" height="120" viewBox="0 0 260 120" fill="none">
          <path d="M10 120 L50 70 L90 120 Z" fill="#FFFFFF" />
          <path d="M70 120 L120 50 L170 120 Z" fill="#FFFFFF" />
          <path d="M150 120 L195 60 L240 120 Z" fill="#FFFFFF" />
          <circle cx="210" cy="40" r="18" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Top Bar: Ultra-Clean Single-Row Layout (Zero Wrapping!) */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '16px',
        position: 'relative',
        zIndex: 2
      }}>
        {/* Left: Avatar with DP change prompt + Brand Name & Revenue Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
          <div 
            onClick={onOpenProfileDP}
            className="tactile-btn"
            style={{
              position: 'relative',
              width: '46px',
              height: '46px',
              flexShrink: 0,
              cursor: 'pointer'
            }}
            title="Tap to change profile picture or switch account"
          >
            <div style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              border: '2.5px solid #FFFFFF',
              overflow: 'hidden',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
              background: '#FFE4E6'
            }}>
              <img 
                src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"} 
                alt={currentUser?.name || "TUHH User"} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            {/* Camera Badge Indicator */}
            <div style={{
              position: 'absolute',
              bottom: '-2px',
              right: '-2px',
              background: '#0F172A',
              color: '#FFFFFF',
              borderRadius: '50%',
              width: '18px',
              height: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1.5px solid #FFFFFF'
            }}>
              <Camera size={10} />
            </div>
          </div>

          <div style={{ minWidth: 0 }}>
            <div style={{ 
              fontSize: '11px', 
              letterSpacing: '0.06em', 
              textTransform: 'uppercase', 
              color: '#FFE4E6', 
              fontWeight: 700,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>
              {isCaretaker ? 'Caretaker Portal' : 'The Unique Haven Homes'}
            </div>

            {/* Crisp Opaque Pill (No Muddy Blur on iPhone) */}
            {!isCaretaker ? (
              <button 
                onClick={() => setShowBalance(!showBalance)}
                className="tactile-btn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  background: '#FFFFFF',
                  borderRadius: '999px',
                  padding: '4px 11px',
                  color: '#0F172A',
                  fontSize: '12px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  marginTop: '3px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                  border: 'none'
                }}
              >
                <span>{showBalance ? `₹${revenue.toLocaleString('en-IN')}` : '••••••••'}</span>
                {showBalance ? <Eye size={12} color="#E11D48" /> : <EyeOff size={12} color="#64748B" />}
                <span style={{ fontSize: '9.5px', color: '#E11D48', fontWeight: 800 }}>(MTD Rev)</span>
              </button>
            ) : (
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                background: '#DCFCE7',
                borderRadius: '999px',
                padding: '3px 9px',
                color: '#15803D',
                fontSize: '11px',
                fontWeight: 800,
                marginTop: '3px',
                border: '1px solid #86EFAC'
              }}>
                <span>● {currentUser?.name}</span>
                <span style={{ fontSize: '9.5px', color: '#166534' }}>({currentUser?.assignedLocations?.[0] || 'Vikalp Khand'})</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Clean 2-Icon Action Cluster (Search & Notification Bell) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <button 
            onClick={onOpenSearch}
            className="tactile-btn"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: '#FFFFFF',
              color: '#E11D48',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
            title="Search bookings, guests, lock codes"
          >
            <Search size={17} />
          </button>
          
          {!isCaretaker && (
            <button 
              onClick={onOpenApprovals}
              className="tactile-btn"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: pendingApprovalsCount > 0 ? '#FEF08A' : '#FFFFFF',
                color: pendingApprovalsCount > 0 ? '#854D0E' : '#E11D48',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                cursor: 'pointer',
                boxShadow: pendingApprovalsCount > 0 ? '0 0 15px rgba(254, 240, 138, 0.7)' : '0 2px 8px rgba(0,0,0,0.1)'
              }}
              title={pendingApprovalsCount > 0 ? `${pendingApprovalsCount} Online Bookings Pending Approval` : 'Notifications'}
            >
              <Bell size={17} />
              {pendingApprovalsCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-3px',
                  right: '-3px',
                  background: '#DC2626',
                  color: '#FFFFFF',
                  borderRadius: '50%',
                  width: '18px',
                  height: '18px',
                  fontSize: '10px',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid #FFFFFF'
                }}>
                  {pendingApprovalsCount}
                </span>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Online Bookings Pending Alert Banner (Owner / Admin Exclusive) */}
      {!isCaretaker && pendingApprovalsCount > 0 && (
        <div 
          onClick={onOpenApprovals}
          className="tactile-btn"
          style={{
            background: '#FEF08A',
            color: '#854D0E',
            borderRadius: '14px',
            padding: '9px 14px',
            marginBottom: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            border: '1.5px solid #FDE047',
            boxShadow: '0 4px 12px rgba(0,0,0,0.12)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', fontWeight: 800 }}>
            <Globe size={16} color="#CA8A04" />
            <span>🛎️ {pendingApprovalsCount} Website Bookings Pending Approval</span>
          </div>
          <span style={{ fontSize: '11px', background: '#854D0E', color: '#FEF08A', padding: '3px 8px', borderRadius: '6px', fontWeight: 800 }}>
            Review
          </span>
        </div>
      )}

      {/* Circular Quick Action Bubbles (8 Grid with WA Status integrated!) */}
      <div style={{
        background: '#FFFFFF',
        borderRadius: '22px',
        padding: '16px 14px 12px 14px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
        color: '#0F172A',
        position: 'relative',
        zIndex: 2
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isCaretaker ? 'repeat(4, 1fr)' : 'repeat(4, 1fr)',
          gap: '12px 8px',
          textAlign: 'center'
        }}>
          {visibleActions.map(action => {
            const Icon = action.icon;
            return (
              <div 
                key={action.id}
                onClick={() => handleActionClick(action.id)}
                className="tactile-btn"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  cursor: 'pointer'
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: action.bg,
                  color: action.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '6px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  transition: 'transform 0.15s ease'
                }}>
                  <Icon size={22} strokeWidth={2.3} />
                </div>
                <span style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: '#334155',
                  lineHeight: 1.2
                }}>
                  {action.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* See More Toggle (Only for Owner) */}
        {!isCaretaker && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: '10px',
            paddingTop: '6px',
            borderTop: '1px solid #F1F5F9'
          }}>
            <button 
              onClick={() => setExpandedActions(!expandedActions)}
              style={{
                background: 'none',
                border: 'none',
                color: '#E11D48',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <span>{expandedActions ? 'See Less' : 'See More Actions'}</span>
              {expandedActions ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
