import React from 'react';
import { Home, ArrowRight, ShieldCheck } from 'lucide-react';

export function PromoCard({ 
  activeStays = 14, 
  todayCheckIns = 4, 
  pendingCleanings = 2,
  onOpenOperations 
}) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)',
      border: '1.5px solid #A7F3D0',
      borderRadius: '20px',
      padding: '16px 18px',
      margin: '16px 16px 0 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '14px',
      boxShadow: '0 4px 14px rgba(16, 185, 129, 0.08)'
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
          <span style={{
            fontSize: '10.5px',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            background: '#10B981',
            color: '#FFFFFF',
            padding: '2px 8px',
            borderRadius: '12px'
          }}>
            Live Homestay Operations
          </span>
          <span style={{ fontSize: '11px', color: '#047857', fontWeight: 600 }}>
            {activeStays} Active Stays
          </span>
        </div>

        <h4 style={{
          fontSize: '14.5px',
          fontWeight: 700,
          color: '#064E3B',
          margin: '0 0 4px 0',
          lineHeight: 1.3
        }}>
          {todayCheckIns} Check-ins Today · {pendingCleanings} Cleanings Pending
        </h4>

        <p style={{
          fontSize: '12px',
          color: '#047857',
          margin: 0,
          lineHeight: 1.4
        }}>
          100% on-ground caretaker coverage in Gomti Nagar & Chinhat.
        </p>

        <button 
          onClick={onOpenOperations}
          style={{
            background: 'none',
            border: 'none',
            color: '#059669',
            fontSize: '12.5px',
            fontWeight: 800,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            marginTop: '8px',
            padding: 0
          }}
        >
          <span>View Operations Matrix</span>
          <ArrowRight size={14} />
        </button>
      </div>

      {/* Round Dark Icon as in bBash screenshot */}
      <div style={{
        width: '52px',
        height: '52px',
        borderRadius: '50%',
        background: '#064E3B',
        color: '#A7F3D0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: '0 4px 12px rgba(6, 78, 59, 0.25)'
      }}>
        <Home size={26} strokeWidth={2.2} />
      </div>
    </div>
  );
}
