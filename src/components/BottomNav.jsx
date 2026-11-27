import React from 'react';
import { Home, Calendar, ReceiptText, TrendingUp, User, CheckSquare, Building2 } from 'lucide-react';

export function BottomNav({ activeTab, onSelectTab, currentUser }) {
  const isCaretaker = currentUser?.role === 'caretaker';

  const tabs = isCaretaker ? [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'profile', label: 'Profile', icon: User }
  ] : [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'expenses', label: 'Expenses', icon: ReceiptText },
    { id: 'investors', label: 'Investors', icon: TrendingUp },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      background: 'rgba(255, 255, 255, 0.96)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderTop: '1px solid #E2E8F0',
      padding: '8px 12px max(12px, env(safe-area-inset-bottom)) 12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      zIndex: 100,
      boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.06)'
    }}>
      {tabs.map(tab => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onSelectTab(tab.id)}
            className="tactile-btn"
            style={{
              background: isActive ? '#FFE4E6' : 'transparent',
              border: 'none',
              borderRadius: '20px',
              padding: isActive ? '6px 14px' : '6px 10px',
              display: 'flex',
              flexDirection: isActive ? 'row' : 'column',
              alignItems: 'center',
              gap: isActive ? '6px' : '3px',
              cursor: 'pointer',
              transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            <Icon 
              size={19} 
              color={isActive ? '#E11D48' : '#64748B'} 
              strokeWidth={isActive ? 2.5 : 2}
            />
            <span style={{
              fontSize: '11px',
              fontWeight: isActive ? 800 : 600,
              color: isActive ? '#E11D48' : '#64748B'
            }}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
