import React from 'react';
import { 
  Home, Calendar, Building2, MessageCircle, TrendingUp, 
  Users, Settings, ShieldCheck, Wallet, ReceiptText, User, LogOut
} from 'lucide-react';

export function DesktopSidebar({ 
  activeTab, 
  onSelectTab, 
  pendingApprovalsCount = 0,
  currentUser,
  onLogout
}) {
  const isCaretaker = currentUser?.role === 'caretaker';

  const allNavItems = [
    { id: 'home', label: 'Operations Feed', icon: Home, roles: ['Owner', 'Admin', 'caretaker'] },
    { id: 'calendar', label: isCaretaker ? 'My Assigned Calendar' : 'Room Calendar', icon: Calendar, roles: ['Owner', 'Admin', 'caretaker'] },
    { id: 'staff-hrms', label: 'Staff HRMS & Tasks', icon: Users, roles: ['Owner', 'Admin'] },
    { id: 'properties', label: 'Properties (20 Units)', icon: Building2, roles: ['Owner', 'Admin'] },
    { id: 'bookings', label: 'Bookings & Ledger', icon: Building2, roles: ['Owner', 'Admin'] },
    { id: 'expenses', label: 'Expenses (1st Dec)', icon: ReceiptText, roles: ['Owner', 'Admin'] },
    { id: 'od-accounts', label: 'OD Accounts & Tally', icon: Wallet, roles: ['Owner', 'Admin'] },
    { id: 'investors', label: 'Investor Reports', icon: TrendingUp, roles: ['Owner', 'Admin'] },
    { id: 'profile', label: 'Profile & Role', icon: User, roles: ['Owner', 'Admin', 'caretaker'] },
    { id: 'whatsapp-hub', label: 'WhatsApp Hub', icon: MessageCircle, roles: ['Owner', 'Admin'] }
  ];

  const visibleNavItems = allNavItems.filter(item => item.roles.includes(currentUser?.role || 'Owner'));

  return (
    <aside style={{
      width: '265px',
      background: '#FFFFFF',
      borderRight: '1.5px solid #E2E8F0',
      minHeight: '100vh',
      padding: '24px 16px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0
    }}>
      <div>
        {/* Brand Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0 8px 20px 8px', borderBottom: '1.5px solid #F1F5F9' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #BE123C, #E11D48)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 900,
            fontSize: '20px',
            boxShadow: '0 4px 12px rgba(225, 29, 72, 0.3)'
          }}>
            T
          </div>
          <div>
            <div style={{ fontSize: '15px', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              TUHH Pro CRM
            </div>
            <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600 }}>
              The Unique Haven Homes
            </div>
          </div>
        </div>

        {/* Nav List */}
        <nav style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
          {visibleNavItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className="tactile-btn"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  textAlign: 'left',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  border: 'none',
                  background: isActive ? '#FFE4E6' : 'transparent',
                  color: isActive ? '#E11D48' : '#334155',
                  fontWeight: isActive ? 800 : 600,
                  fontSize: '13px',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
                  <Icon size={18} color={isActive ? '#E11D48' : '#64748B'} strokeWidth={isActive ? 2.5 : 2} />
                  <span>{item.label}</span>
                </div>
                {item.id === 'home' && !isCaretaker && pendingApprovalsCount > 0 && (
                  <span style={{
                    background: '#DC2626',
                    color: '#FFFFFF',
                    borderRadius: '50%',
                    width: '18px',
                    height: '18px',
                    fontSize: '10px',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {pendingApprovalsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer User Pill & Logout */}
      <div style={{
        background: '#F8FAFC',
        borderRadius: '14px',
        padding: '12px',
        border: '1px solid #E2E8F0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              background: isCaretaker ? '#0284C7' : '#E11D48',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '13px'
            }}>
              {currentUser?.name?.charAt(0) || 'P'}
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#0F172A' }}>
                {currentUser?.name || 'Praveen Singh'}
              </div>
              <div style={{ fontSize: '10.5px', color: isCaretaker ? '#0284C7' : '#16A34A', fontWeight: 700 }}>
                {isCaretaker ? '● Ground Caretaker' : '● SuperAdmin (Full Power)'}
              </div>
            </div>
          </div>

          <button
            onClick={onLogout}
            style={{
              background: 'none',
              border: 'none',
              color: '#64748B',
              cursor: 'pointer',
              padding: '4px'
            }}
            title="Log Out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
