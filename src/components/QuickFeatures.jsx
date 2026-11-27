import React from 'react';
import { Key, Wifi, MapPin, Sparkles, RefreshCw, ChevronRight } from 'lucide-react';

export function QuickFeatures({ onFeatureClick }) {
  const features = [
    { id: 'lock-codes', title: 'Lock PINs', desc: 'Active Key Codes', icon: Key, color: '#D97706', bg: '#FEF3C7' },
    { id: 'wifi', title: 'Wi-Fi Hub', desc: '1-Tap Passwords', icon: Wifi, color: '#2563EB', bg: '#DBEAFE' },
    { id: 'maps', title: 'Google Maps', desc: 'Directions to Villas', icon: MapPin, color: '#DC2626', bg: '#FEE2E2' },
    { id: 'cleaning', title: 'Cleaning', desc: 'Turnaround Queue', icon: Sparkles, color: '#0D9488', bg: '#CCFBF1' },
    { id: 'ical', title: 'Airbnb iCal', desc: 'Realtime Sync', icon: RefreshCw, color: '#E11D48', bg: '#FFE4E6' }
  ];

  return (
    <div style={{ margin: '20px 16px 0 16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
        <h4 style={{ fontSize: '13.5px', fontWeight: 800, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          Quick Features
        </h4>
        <span style={{ fontSize: '11px', color: '#94A3B8' }}>Swipe &rarr;</span>
      </div>

      <div 
        className="no-scrollbar"
        style={{
          display: 'flex',
          gap: '10px',
          overflowX: 'auto',
          paddingBottom: '4px',
          scrollSnapType: 'x mandatory'
        }}
      >
        {features.map(f => {
          const Icon = f.icon;
          return (
            <div
              key={f.id}
              onClick={() => onFeatureClick(f.id)}
              className="tactile-btn"
              style={{
                background: '#FFFFFF',
                border: '1.5px solid #F1F5F9',
                borderRadius: '16px',
                padding: '12px 14px',
                minWidth: '132px',
                flexShrink: 0,
                scrollSnapAlign: 'start',
                boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
            >
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: f.bg,
                color: f.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Icon size={18} strokeWidth={2.2} />
              </div>

              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A' }}>
                  {f.title}
                </div>
                <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>
                  {f.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
