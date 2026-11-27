import React, { useState } from 'react';
import { MessageSquareText, QrCode, FileText, CheckCircle2, ShieldCheck, RefreshCw, Send, AlertCircle } from 'lucide-react';

export function WhatsAppHubView({ waConfig, onUpdateConfig }) {
  const [activeTab, setActiveTab] = useState('settings');
  const [testPhone, setTestPhone] = useState('');
  const [testSent, setTestSent] = useState(false);

  const [localConfig, setLocalConfig] = useState(waConfig || {
    masterAutomation: true,
    sendGuestPass: true,
    sendBookingGroup: true,
    bookingGroupId: '120363425834560086@g.us',
    connectedPhone: '+91 91401 09911',
    connectedName: 'TUHH Official Concierge',
    status: 'CONNECTED',
    deliveredToday: 18
  });

  const handleToggle = (key) => {
    const updated = { ...localConfig, [key]: !localConfig[key] };
    setLocalConfig(updated);
    if (onUpdateConfig) onUpdateConfig(updated);
  };

  const handleSendTest = (e) => {
    e.preventDefault();
    if (!testPhone) return;
    setTestSent(true);
    setTimeout(() => setTestSent(false), 3000);
  };

  return (
    <div style={{ padding: '20px 16px', maxWidth: '800px', margin: '0 auto' }}>
      {/* Title */}
      <div style={{ marginBottom: '16px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0F172A', margin: 0 }}>
          WhatsApp Automation Hub
        </h2>
        <p style={{ fontSize: '12px', color: '#64748B', margin: '3px 0 0 0' }}>
          Zero-cost Baileys gateway for automated guest passes & booking data alerts
        </p>
      </div>

      {/* 3 Streamlined Tabs */}
      <div style={{
        display: 'flex',
        gap: '8px',
        borderBottom: '1.5px solid #E2E8F0',
        paddingBottom: '10px',
        marginBottom: '20px'
      }}>
        {[
          { id: 'settings', label: '⚙️ Automation & Groups' },
          { id: 'device', label: '📱 Link WhatsApp / QR' },
          { id: 'log', label: '📊 Message Delivery Logs' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: activeTab === tab.id ? '#E11D48' : '#F1F5F9',
              color: activeTab === tab.id ? '#FFFFFF' : '#475569',
              border: 'none',
              borderRadius: '999px',
              padding: '7px 16px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Automation & Groups */}
      {activeTab === 'settings' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Master Switch */}
          <div style={{
            background: localConfig.masterAutomation ? '#ECFDF5' : '#FEF2F2',
            border: `2px solid ${localConfig.masterAutomation ? '#86EFAC' : '#FCA5A5'}`,
            borderRadius: '16px',
            padding: '16px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer'
          }} onClick={() => handleToggle('masterAutomation')}>
            <div>
              <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0F172A' }}>
                ⚡ Master WhatsApp Automation Switch
              </div>
              <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>
                Booking confirm hote hi automatic alerts shoot karega.
              </div>
            </div>
            <span style={{
              fontSize: '12px',
              fontWeight: 800,
              padding: '4px 12px',
              borderRadius: '20px',
              background: localConfig.masterAutomation ? '#10B981' : '#DC2626',
              color: '#FFFFFF'
            }}>
              {localConfig.masterAutomation ? '🟢 ON' : '🔴 OFF'}
            </span>
          </div>

          {/* Sub-Toggles */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
            {/* Guest Pass */}
            <div style={{
              background: '#FFFFFF',
              border: '1.5px solid #E2E8F0',
              borderRadius: '14px',
              padding: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer'
            }} onClick={() => handleToggle('sendGuestPass')}>
              <div>
                <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#0F172A' }}>
                  🔑 Guest Booking Pass
                </div>
                <div style={{ fontSize: '11px', color: '#64748B' }}>
                  Guest ke WhatsApp par luxury pass bhejna
                </div>
              </div>
              <span style={{
                fontSize: '11px',
                fontWeight: 800,
                padding: '3px 10px',
                borderRadius: '12px',
                background: localConfig.sendGuestPass ? '#DCFCE7' : '#F1F5F9',
                color: localConfig.sendGuestPass ? '#15803D' : '#64748B'
              }}>
                {localConfig.sendGuestPass ? 'Active' : 'Off'}
              </span>
            </div>

            {/* Booking Data Group */}
            <div style={{
              background: '#FFFFFF',
              border: '1.5px solid #E2E8F0',
              borderRadius: '14px',
              padding: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer'
            }} onClick={() => handleToggle('sendBookingGroup')}>
              <div>
                <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#0F172A' }}>
                  📒 Booking Data Group Alert
                </div>
                <div style={{ fontSize: '11px', color: '#64748B' }}>
                  Operations WhatsApp group me alert bhejna
                </div>
              </div>
              <span style={{
                fontSize: '11px',
                fontWeight: 800,
                padding: '3px 10px',
                borderRadius: '12px',
                background: localConfig.sendBookingGroup ? '#DCFCE7' : '#F1F5F9',
                color: localConfig.sendBookingGroup ? '#15803D' : '#64748B'
              }}>
                {localConfig.sendBookingGroup ? 'Active' : 'Off'}
              </span>
            </div>
          </div>

          {/* Group ID Input */}
          <div style={{
            background: '#FFFFFF',
            border: '1.5px solid #E2E8F0',
            borderRadius: '14px',
            padding: '16px'
          }}>
            <label style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A', display: 'block', marginBottom: '6px' }}>
              📒 Operations / Booking Data Group JID:
            </label>
            <input
              type="text"
              value={localConfig.bookingGroupId}
              onChange={e => setLocalConfig({ ...localConfig, bookingGroupId: e.target.value })}
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1.5px solid #CBD5E1',
                borderRadius: '10px',
                fontFamily: 'monospace',
                fontSize: '13px',
                color: '#0F172A'
              }}
            />
          </div>
        </div>
      )}

      {/* Tab 2: Link WhatsApp / QR */}
      {activeTab === 'device' && (
        <div style={{
          background: '#FFFFFF',
          border: '1.5px solid #E2E8F0',
          borderRadius: '18px',
          padding: '24px',
          textAlign: 'center'
        }}>
          <div style={{
            background: '#F0FDF4',
            border: '2px solid #86EFAC',
            borderRadius: '14px',
            padding: '20px',
            marginBottom: '20px'
          }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🟢</div>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#15803D', textTransform: 'uppercase' }}>
              Connected & Ready
            </div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: '#0F172A', marginTop: '4px' }}>
              {localConfig.connectedPhone}
            </div>
            <div style={{ fontSize: '13px', color: '#64748B', marginTop: '2px' }}>
              Account: <b>{localConfig.connectedName}</b>
            </div>
            <p style={{ fontSize: '12px', color: '#16A34A', marginTop: '8px', lineHeight: 1.4 }}>
              ✅ All automated booking passes and WhatsApp group alerts will dispatch from this number.
            </p>
          </div>

          <button
            style={{
              background: '#DC2626',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '10px',
              padding: '12px 20px',
              fontSize: '13px',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            🔄 Switch / Link Different WhatsApp Number
          </button>
        </div>
      )}

      {/* Tab 3: Delivery Logs */}
      {activeTab === 'log' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Quick Test Sender */}
          <form onSubmit={handleSendTest} style={{
            background: '#FFFFFF',
            border: '1.5px solid #E2E8F0',
            borderRadius: '14px',
            padding: '14px',
            display: 'flex',
            gap: '8px'
          }}>
            <input
              type="tel"
              placeholder="Enter mobile number to test WhatsApp pass..."
              value={testPhone}
              onChange={e => setTestPhone(e.target.value)}
              style={{
                flex: 1,
                padding: '10px 12px',
                border: '1px solid #CBD5E1',
                borderRadius: '8px',
                fontSize: '13px'
              }}
            />
            <button
              type="submit"
              style={{
                background: '#E11D48',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                padding: '10px 16px',
                fontWeight: 800,
                fontSize: '12.5px',
                cursor: 'pointer'
              }}
            >
              Send Test
            </button>
          </form>

          {testSent && (
            <div style={{ background: '#DCFCE7', color: '#15803D', padding: '10px 14px', borderRadius: '10px', fontSize: '12.5px', fontWeight: 700 }}>
              ✅ Test WhatsApp pass dispatched successfully!
            </div>
          )}

          {/* Sample Audit Logs */}
          <div style={{ background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: '14px', overflow: 'hidden' }}>
            {[
              { id: '1', phone: '+91 98765 43210', type: 'Guest Pass', guest: 'Rohit Sharma', time: '10 mins ago', status: 'Delivered' },
              { id: '2', phone: '120363425834560086@g.us', type: 'Group Alert', guest: 'Dr. Alok Verma', time: '25 mins ago', status: 'Delivered' },
              { id: '3', phone: '+91 99887 76655', type: 'Guest Pass', guest: 'Vikramaditya Rao', time: '1 hour ago', status: 'Delivered' }
            ].map(l => (
              <div key={l.id} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderBottom: '1px solid #F1F5F9'
              }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A' }}>
                    {l.guest} ({l.type})
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'monospace' }}>
                    {l.phone} · {l.time}
                  </div>
                </div>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16A34A', background: '#DCFCE7', padding: '2px 8px', borderRadius: '10px' }}>
                  ✓ {l.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
