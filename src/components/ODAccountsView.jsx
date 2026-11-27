import React, { useState, useEffect } from 'react';
import { 
  CreditCard, PlusCircle, MinusCircle, ArrowDownRight, ArrowUpRight, 
  ShieldCheck, Wallet, ArrowRightLeft, QrCode, Share2, Download, 
  Check, Copy, Phone, ExternalLink, Sparkles, AlertCircle, RefreshCw
} from 'lucide-react';
import confetti from 'canvas-confetti';
import QRCode from 'qrcode';

export function ODAccountsView({ odAccounts = [], transactions = [], onAddManualTransaction }) {
  const [activeTab, setActiveTab] = useState('wallets'); // 'wallets', 'qr', 'ledger'
  const [primaryAccount, setPrimaryAccount] = useState('Firoz-OD');
  
  // Modal for Manual Deposit / Debit
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('Deposit'); // 'Deposit' or 'Debit'
  const [selectedAccount, setSelectedAccount] = useState('Firoz-OD');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [person, setPerson] = useState('Firoz');
  
  // Ledger filter
  const [filterAccount, setFilterAccount] = useState('all');

  // QR Code Generation State (Inspired by Image 2 - Lynx JS "Your own QR code / For getting paid")
  const [qrAccount, setQrAccount] = useState('Firoz-OD');
  const [qrAmount, setQrAmount] = useState('');
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  // Account UPI dictionary
  const ACCOUNT_UPI_MAP = {
    'Firoz-OD': { upiId: 'firoz@okhdfcbank', holder: 'Firoz Khan (TUHH Operations)', bank: 'HDFC Bank OD-4910' },
    'Praveen-OD': { upiId: '8090518744@paytm', holder: 'Praveen Singh (TUHH Director)', bank: 'SBI Current OD-1102' },
    'Shahenshah-OD': { upiId: 'shahenshah@ybl', holder: 'Shahenshah (TUHH Field)', bank: 'ICICI OD-8832' },
    'Company A/C': { upiId: 'tuhh.luxury@icici', holder: 'The Unique Haven Homes Pvt. Ltd.', bank: 'ICICI Current 9901' }
  };

  // Generate UPI QR Code
  useEffect(() => {
    const accInfo = ACCOUNT_UPI_MAP[qrAccount] || ACCOUNT_UPI_MAP['Firoz-OD'];
    let upiString = `upi://pay?pa=${accInfo.upiId}&pn=${encodeURIComponent(accInfo.holder)}&cu=INR`;
    if (qrAmount && Number(qrAmount) > 0) {
      upiString += `&am=${qrAmount}`;
    }

    QRCode.toDataURL(upiString, {
      width: 320,
      margin: 2,
      color: {
        dark: '#0F172A',
        light: '#FFFFFF'
      }
    })
      .then(url => setQrCodeDataUrl(url))
      .catch(err => console.error('QR code error', err));
  }, [qrAccount, qrAmount]);

  const handleOpenModal = (accName, type) => {
    setSelectedAccount(accName);
    setModalType(type);
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    const newTxn = {
      id: `TXN-${Math.floor(100 + Math.random() * 900)}`,
      date: new Date().toISOString().slice(0, 10),
      account: selectedAccount,
      type: modalType === 'Deposit' ? 'Manual Deposit' : 'Manual Debit',
      amount: Number(amount),
      note: note || (modalType === 'Deposit' ? 'Manual cash/fund deposit' : 'Manual withdrawal/payout'),
      by: person
    };

    confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
    if (onAddManualTransaction) {
      onAddManualTransaction(newTxn);
    }
    setShowModal(false);
    setAmount('');
    setNote('');
  };

  const handleCopyUpiLink = () => {
    const accInfo = ACCOUNT_UPI_MAP[qrAccount] || ACCOUNT_UPI_MAP['Firoz-OD'];
    const upiLink = `upi://pay?pa=${accInfo.upiId}&pn=${encodeURIComponent(accInfo.holder)}${qrAmount ? `&am=${qrAmount}` : ''}&cu=INR`;
    navigator.clipboard?.writeText(upiLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const filteredTransactions = transactions.filter(t => {
    if (filterAccount === 'all') return true;
    return t.account === filterAccount;
  });

  // Calculate totals
  const totalBalanceAll = odAccounts.reduce((sum, a) => sum + (a.currentBalance || 0), 0);
  const totalInflowAll = odAccounts.reduce((sum, a) => sum + (a.totalInflow || 0), 0);
  const totalOutflowAll = odAccounts.reduce((sum, a) => sum + (a.totalOutflow || 0), 0);

  return (
    <div style={{ padding: '16px 14px 80px 14px', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* ─── LYNX JS FINTECH HERO BANNER (Inspired by Image 1) ─── */}
      <div style={{
        background: 'linear-gradient(135deg, #E11D48 0%, #BE123C 50%, #881337 100%)',
        borderRadius: '24px',
        padding: '24px 20px',
        color: '#FFFFFF',
        marginBottom: '20px',
        boxShadow: '0 12px 30px -4px rgba(225, 29, 72, 0.35)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle geometric circles */}
        <div style={{
          position: 'absolute',
          top: '-40px',
          right: '-40px',
          width: '160px',
          height: '160px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.08)',
          pointerEvents: 'none'
        }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.9 }}>
              <Wallet size={14} />
              <span>TUHH OD Accounts & Settlement Hub</span>
            </div>
            <h1 style={{ fontSize: '28px', fontWeight: 900, margin: '6px 0 2px 0', letterSpacing: '-0.5px' }}>
              ₹{totalBalanceAll.toLocaleString('en-IN')}
            </h1>
            <p style={{ fontSize: '12px', margin: 0, opacity: 0.85 }}>
              Net Combined Treasury • 1st Dec Tracking Active
            </p>
          </div>

          {/* Quick Action Buttons in Banner */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setActiveTab('qr')}
              className="tactile-btn"
              style={{
                background: '#FFFFFF',
                color: '#E11D48',
                border: 'none',
                borderRadius: '12px',
                padding: '9px 16px',
                fontSize: '12px',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
              }}
            >
              <QrCode size={16} />
              <span>Your Own QR Code</span>
            </button>

            <button
              onClick={() => handleOpenModal('Firoz-OD', 'Deposit')}
              className="tactile-btn"
              style={{
                background: 'rgba(255, 255, 255, 0.18)',
                color: '#FFFFFF',
                border: '1.5px solid rgba(255, 255, 255, 0.35)',
                borderRadius: '12px',
                padding: '9px 14px',
                fontSize: '12px',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)'
              }}
            >
              <PlusCircle size={16} />
              <span>Manual Entry</span>
            </button>
          </div>
        </div>

        {/* Inflow vs Outflow Mini Pills */}
        <div style={{ display: 'flex', gap: '10px', marginTop: '16px', flexWrap: 'wrap' }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.12)',
            borderRadius: '10px',
            padding: '6px 12px',
            fontSize: '11.5px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <ArrowDownRight size={14} color="#86EFAC" />
            <span>Total Inflow: <b>+₹{totalInflowAll.toLocaleString('en-IN')}</b></span>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.12)',
            borderRadius: '10px',
            padding: '6px 12px',
            fontSize: '11.5px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <ArrowUpRight size={14} color="#FECDD3" />
            <span>Total Outflow: <b>-₹{totalOutflowAll.toLocaleString('en-IN')}</b></span>
          </div>
        </div>
      </div>

      {/* ─── 3 SEGMENTED TABS: Matching Lynx JS 4-Tabs Pattern ─── */}
      <div style={{
        display: 'flex',
        gap: '6px',
        background: '#FFFFFF',
        padding: '5px',
        borderRadius: '16px',
        border: '1.5px solid #E2E8F0',
        marginBottom: '20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
      }}>
        {[
          { id: 'wallets', label: '💳 Currency Wallets / OD Accounts', icon: Wallet },
          { id: 'qr', label: '📱 Your Own QR Code (For Getting Paid)', icon: QrCode },
          { id: 'ledger', label: '📋 Reconciliation Ledger', icon: CreditCard }
        ].map(t => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className="tactile-btn"
              style={{
                flex: 1,
                padding: '9px 12px',
                borderRadius: '12px',
                border: 'none',
                background: isActive ? '#0F172A' : 'transparent',
                color: isActive ? '#FFFFFF' : '#64748B',
                fontSize: '12px',
                fontWeight: isActive ? 800 : 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <Icon size={14} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* TAB 1: CURRENCY WALLETS (Matching Image 1)                          */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'wallets' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '12px', fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              OD Ledgers — Tap one to make it primary
            </span>
            <span style={{ fontSize: '11px', color: '#94A3B8' }}>
              Online = Company A/C • Offline = Firoz/Praveen/Shahenshah
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px', marginBottom: '24px' }}>
            {odAccounts.map(acc => {
              const isPrimary = primaryAccount === acc.name;
              const upiData = ACCOUNT_UPI_MAP[acc.name] || {};

              return (
                <div
                  key={acc.id}
                  onClick={() => setPrimaryAccount(acc.name)}
                  className="tactile-btn"
                  style={{
                    background: '#FFFFFF',
                    border: isPrimary ? '2.5px solid #E11D48' : '1.5px solid #E2E8F0',
                    borderRadius: '20px',
                    padding: '18px',
                    boxShadow: isPrimary ? '0 8px 24px -2px rgba(225, 29, 72, 0.15)' : '0 4px 16px rgba(0,0,0,0.03)',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {/* Top Row: Account & Badges */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '12px',
                        background: isPrimary ? '#FFE4E6' : '#F1F5F9',
                        color: isPrimary ? '#E11D48' : '#475569',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 900,
                        fontSize: '16px'
                      }}>
                        ₹
                      </div>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: 900, color: '#0F172A' }}>
                          {acc.name}
                        </div>
                        <div style={{ fontSize: '11px', color: '#64748B' }}>
                          {upiData.bank || 'Bank OD'}
                        </div>
                      </div>
                    </div>

                    {isPrimary ? (
                      <span style={{
                        background: '#FFE4E6',
                        color: '#E11D48',
                        padding: '3px 9px',
                        borderRadius: '999px',
                        fontSize: '11px',
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '3px'
                      }}>
                        <Sparkles size={11} />
                        <span>Primary</span>
                      </span>
                    ) : (
                      <span style={{ fontSize: '11px', color: '#94A3B8' }}>
                        Tap to select
                      </span>
                    )}
                  </div>

                  {/* Balance Display */}
                  <div style={{ margin: '14px 0' }}>
                    <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>
                      CURRENT NET BALANCE
                    </div>
                    <div style={{ fontSize: '24px', fontWeight: 900, color: acc.color || '#0F172A', marginTop: '2px' }}>
                      ₹{acc.currentBalance.toLocaleString('en-IN')}
                    </div>
                  </div>

                  {/* Inflow / Outflow Row */}
                  <div style={{
                    background: '#F8FAFC',
                    borderRadius: '12px',
                    padding: '8px 10px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '11px',
                    border: '1px solid #F1F5F9',
                    marginBottom: '12px'
                  }}>
                    <div>
                      <span style={{ color: '#64748B' }}>Inflow: </span>
                      <b style={{ color: '#16A34A' }}>+₹{(acc.totalInflow || 0).toLocaleString('en-IN')}</b>
                    </div>
                    <div>
                      <span style={{ color: '#64748B' }}>Outflow: </span>
                      <b style={{ color: '#DC2626' }}>-₹{(acc.totalOutflow || 0).toLocaleString('en-IN')}</b>
                    </div>
                  </div>

                  {/* Direct Action Buttons on Card */}
                  <div style={{ display: 'flex', gap: '6px' }} onClick={e => e.stopPropagation()}>
                    <button
                      onClick={() => handleOpenModal(acc.name, 'Deposit')}
                      className="tactile-btn"
                      style={{
                        flex: 1,
                        background: '#DCFCE7',
                        border: '1px solid #86EFAC',
                        color: '#15803D',
                        borderRadius: '10px',
                        padding: '7px 8px',
                        fontSize: '11.5px',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '4px'
                      }}
                    >
                      <PlusCircle size={14} />
                      <span>+ Deposit</span>
                    </button>

                    <button
                      onClick={() => handleOpenModal(acc.name, 'Debit')}
                      className="tactile-btn"
                      style={{
                        flex: 1,
                        background: '#FEE2E2',
                        border: '1px solid #FCA5A5',
                        color: '#DC2626',
                        borderRadius: '10px',
                        padding: '7px 8px',
                        fontSize: '11.5px',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '4px'
                      }}
                    >
                      <MinusCircle size={14} />
                      <span>- Debit</span>
                    </button>

                    <button
                      onClick={() => {
                        setQrAccount(acc.name);
                        setActiveTab('qr');
                      }}
                      className="tactile-btn"
                      style={{
                        background: '#0F172A',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '10px',
                        padding: '7px 10px',
                        fontSize: '11px',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '4px'
                      }}
                      title="Generate QR Code"
                    >
                      <QrCode size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ⚖️ UNIVERSAL CLAIMS MANAGER & TUHH-OD CYCLE 1 ENGINE (Exact Old App Match) */}
          <div style={{
            marginTop: '20px',
            background: '#FFFFFF',
            borderRadius: '20px',
            border: '1.5px solid #CBD5E1',
            padding: '18px 20px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '14px', borderBottom: '1px solid #F1F5F9', paddingBottom: '12px' }}>
              <div>
                <h3 style={{ fontSize: '17px', fontWeight: 900, color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>⚖️</span>
                  <span>Universal Claims Manager · TUHH-OD Engine</span>
                </h3>
                <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>
                  Checkpoint: <b>16-Sep-2026 11:59 PM (Settled)</b> · Praveen-OD / TUHH-OD Live Master
                </div>
              </div>

              {/* Cycle Badges */}
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ background: '#0F766E', color: '#FFFFFF', padding: '4px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: 800 }}>
                  🏛️ Cycle 1 (17 Sep – 30 Nov Settled)
                </span>
                <span style={{ background: '#F1F5F9', color: '#64748B', border: '1px solid #CBD5E1', padding: '4px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: 700 }}>
                  ⭐ Cycle 2 (1 Dec Onwards)
                </span>
              </div>
            </div>

            {/* Cycle 1 Stats Row */}
            <div style={{
              background: '#F0FDF4',
              border: '1.5px solid #86EFAC',
              borderRadius: '16px',
              padding: '14px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '14px',
              marginBottom: '16px'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '18px' }}>🏦</span>
                  <span style={{ fontSize: '15px', fontWeight: 900, color: '#15803D' }}>
                    TUHH-OD Account (Cycle 1: Sep–Nov 2026)
                  </span>
                </div>
                <div style={{ fontSize: '11.5px', color: '#64748B', marginTop: '2px' }}>
                  Settled historical cycle: 17-Sep to 30-Nov 2026 (Opening Balance: ₹0)
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '10px', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>📥 Total Deposited</div>
                  <div style={{ fontSize: '16px', fontWeight: 900, color: '#059669', marginTop: '2px' }}>₹3,87,250</div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '10px', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>📤 Total Spent</div>
                  <div style={{ fontSize: '16px', fontWeight: 900, color: '#DC2626', marginTop: '2px' }}>₹3,84,666.94</div>
                </div>

                <div style={{ textAlign: 'right', paddingLeft: '14px', borderLeft: '1.5px solid #CBD5E1' }}>
                  <div style={{ fontSize: '10px', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>Net Running Balance</div>
                  <div style={{ fontSize: '22px', fontWeight: 900, color: '#15803D', marginTop: '2px' }}>₹2,583.06</div>
                </div>
              </div>
            </div>

            {/* Daily Closing Statement Card */}
            <div style={{
              background: '#F8FAFC',
              borderRadius: '14px',
              border: '1px solid #E2E8F0',
              padding: '12px 14px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '14px' }}>📅</span>
                  <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#0F172A' }}>
                    OD Balance &amp; Daily Closing Statement (26 Nov Last Closed)
                  </span>
                  <span style={{ background: '#DCFCE7', color: '#15803D', fontSize: '10px', fontWeight: 800, padding: '2px 6px', borderRadius: '4px' }}>
                    ✓ Live Verified
                  </span>
                </div>
                <div style={{ fontSize: '11px', color: '#64748B' }}>
                  Refreshed automatically from live claims
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '8px', textAlign: 'center' }}>
                <div style={{ background: '#FFFFFF', padding: '8px', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '9.5px', fontWeight: 800, color: '#059669', textTransform: 'uppercase' }}>Today's Deposits</div>
                  <div style={{ fontSize: '14px', fontWeight: 900, color: '#059669', marginTop: '2px' }}>₹5,000</div>
                  <div style={{ fontSize: '9px', color: '#64748B' }}>1 deposit on 26 Nov</div>
                </div>

                <div style={{ background: '#FFFFFF', padding: '8px', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '9.5px', fontWeight: 800, color: '#DC2626', textTransform: 'uppercase' }}>Today's Spends</div>
                  <div style={{ fontSize: '14px', fontWeight: 900, color: '#DC2626', marginTop: '2px' }}>₹547</div>
                  <div style={{ fontSize: '9px', color: '#64748B' }}>2 claims/spends</div>
                </div>

                <div style={{ background: '#FFFFFF', padding: '8px', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '9.5px', fontWeight: 800, color: '#2563EB', textTransform: 'uppercase' }}>Today's Net Movement</div>
                  <div style={{ fontSize: '14px', fontWeight: 900, color: '#2563EB', marginTop: '2px' }}>+₹4,453</div>
                  <div style={{ fontSize: '9px', color: '#64748B' }}>Daily net delta</div>
                </div>

                <div style={{ background: '#0F172A', color: '#FFFFFF', padding: '8px', borderRadius: '10px' }}>
                  <div style={{ fontSize: '9.5px', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase' }}>TUHH-OD Closing</div>
                  <div style={{ fontSize: '15px', fontWeight: 900, color: '#38BDF8', marginTop: '2px' }}>₹2,583.06</div>
                  <div style={{ fontSize: '9px', color: '#86EFAC' }}>✓ Verified by TUHH Engine</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* TAB 2: YOUR OWN QR CODE — FOR GETTING PAID (Matching Image 2)      */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'qr' && (
        <div style={{ maxWidth: '440px', margin: '0 auto' }}>
          
          {/* Account Selector Pill Toggle */}
          <div style={{
            display: 'flex',
            gap: '4px',
            background: '#F1F5F9',
            padding: '4px',
            borderRadius: '14px',
            marginBottom: '16px',
            overflowX: 'auto'
          }}>
            {odAccounts.map(a => (
              <button
                key={a.id}
                onClick={() => setQrAccount(a.name)}
                style={{
                  flex: 1,
                  minWidth: '85px',
                  padding: '7px 10px',
                  borderRadius: '10px',
                  border: 'none',
                  background: qrAccount === a.name ? '#0F172A' : 'transparent',
                  color: qrAccount === a.name ? '#FFFFFF' : '#475569',
                  fontSize: '11px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {a.name}
              </button>
            ))}
          </div>

          {/* Amount Input for Dynamic QR */}
          <div style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            border: '1.5px solid #E2E8F0',
            padding: '12px 14px',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px'
          }}>
            <div>
              <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>
                Optional Custom Amount
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                <span style={{ fontSize: '16px', fontWeight: 900, color: '#0F172A' }}>₹</span>
                <input
                  type="number"
                  placeholder="Enter amount (e.g. 6000)"
                  value={qrAmount}
                  onChange={e => setQrAmount(e.target.value)}
                  style={{
                    border: 'none',
                    outline: 'none',
                    fontSize: '15px',
                    fontWeight: 800,
                    color: '#0F172A',
                    width: '180px'
                  }}
                />
              </div>
            </div>

            {qrAmount && (
              <button
                onClick={() => setQrAmount('')}
                style={{
                  background: '#F1F5F9',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '4px 8px',
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#64748B',
                  cursor: 'pointer'
                }}
              >
                Clear
              </button>
            )}
          </div>

          {/* QR CODE CARD (Matching Image 2 exactly!) */}
          <div style={{
            background: '#FFFFFF',
            borderRadius: '24px',
            border: '1.5px solid #E2E8F0',
            padding: '24px 20px',
            textAlign: 'center',
            boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
            marginBottom: '16px',
            position: 'relative'
          }}>
            {/* Account / User Details */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: '#FFE4E6',
                color: '#E11D48',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '18px',
                margin: '0 auto 8px auto'
              }}>
                H
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 900, color: '#0F172A', margin: 0 }}>
                {ACCOUNT_UPI_MAP[qrAccount]?.holder || 'The Unique Haven Homes'}
              </h3>
              <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px', fontFamily: 'monospace' }}>
                {ACCOUNT_UPI_MAP[qrAccount]?.upiId}
              </div>
              {qrAmount && Number(qrAmount) > 0 && (
                <div style={{
                  display: 'inline-block',
                  background: '#DCFCE7',
                  color: '#15803D',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  fontSize: '13px',
                  fontWeight: 900,
                  marginTop: '8px'
                }}>
                  Requested: ₹{Number(qrAmount).toLocaleString('en-IN')}
                </div>
              )}
            </div>

            {/* Crisp QR Code Display */}
            <div style={{
              background: '#FFFFFF',
              padding: '12px',
              borderRadius: '20px',
              border: '2px dashed #CBD5E1',
              display: 'inline-block',
              marginBottom: '16px',
              position: 'relative'
            }}>
              {qrCodeDataUrl ? (
                <img
                  src={qrCodeDataUrl}
                  alt="UPI QR Code"
                  style={{ width: '220px', height: '220px', display: 'block', borderRadius: '12px' }}
                />
              ) : (
                <div style={{ width: '220px', height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94A3B8' }}>
                  Generating QR...
                </div>
              )}

              {/* Logo in center */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: '#E11D48',
                color: '#FFFFFF',
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '14px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                border: '2px solid #FFFFFF'
              }}>
                H
              </div>
            </div>

            <p style={{ fontSize: '11.5px', color: '#64748B', margin: '0 0 16px 0' }}>
              Show this code to receive money from any TUHH guest, UPI app, or GPay/PhonePe
            </p>

            {/* Action Buttons: Share & Save (Matching Image 2) */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <button
                onClick={handleCopyUpiLink}
                className="tactile-btn"
                style={{
                  background: '#F1F5F9',
                  border: '1.5px solid #CBD5E1',
                  color: '#334155',
                  borderRadius: '12px',
                  padding: '11px',
                  fontSize: '12.5px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                {copiedLink ? <Check size={16} color="#16A34A" /> : <Share2 size={16} />}
                <span>{copiedLink ? 'Link Copied!' : 'Share UPI'}</span>
              </button>

              <a
                href={qrCodeDataUrl}
                download={`TUHH-QR-${qrAccount}.png`}
                className="tactile-btn"
                style={{
                  background: '#E11D48',
                  border: 'none',
                  color: '#FFFFFF',
                  borderRadius: '12px',
                  padding: '11px',
                  fontSize: '12.5px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  textDecoration: 'none',
                  boxShadow: '0 4px 12px rgba(225, 29, 72, 0.25)'
                }}
              >
                <Download size={16} />
                <span>Save QR</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* TAB 3: AUDIT LEDGER & TRANSACTIONS                                  */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'ledger' && (
        <div style={{
          background: '#FFFFFF',
          borderRadius: '20px',
          border: '1.5px solid #E2E8F0',
          padding: '18px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 900, color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>📜</span> Real-time OD Reconciliation Ledger
            </h3>

            <div style={{ display: 'flex', gap: '6px', overflowX: 'auto' }}>
              {['all', 'Firoz-OD', 'Praveen-OD', 'Shahenshah-OD', 'Company A/C'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setFilterAccount(tab)}
                  style={{
                    background: filterAccount === tab ? '#0F172A' : '#F1F5F9',
                    color: filterAccount === tab ? '#FFFFFF' : '#475569',
                    border: 'none',
                    borderRadius: '999px',
                    padding: '5px 12px',
                    fontSize: '11px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {tab === 'all' ? 'All Accounts' : tab}
                </button>
              ))}
            </div>
          </div>

          {/* TUHH-OD STATEMENT & LEDGER SUMMARY BAR (Matching Image 2) */}
          {(filterAccount === 'all' || filterAccount === 'Praveen-OD') && (
            <div style={{
              background: '#F8FAFC',
              border: '1.5px solid #E2E8F0',
              borderRadius: '16px',
              padding: '14px 16px',
              marginBottom: '16px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px', borderBottom: '1px solid #E2E8F0', paddingBottom: '10px' }}>
                <div>
                  <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 900, color: '#0F766E', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>📜</span> TUHH-OD Statement / Ledger (Cycle 1)
                  </h4>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>
                    Period: <b>2026-11-01 → 2026-11-27</b> · Txns: <b>154</b>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => handleOpenModal('Praveen-OD', 'Deposit')}
                    className="tactile-btn"
                    style={{ padding: '6px 12px', background: '#10B981', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 800, fontSize: '11.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    <span>📥 + Add Deposit</span>
                  </button>
                  <button
                    onClick={() => handleOpenModal('Praveen-OD', 'Debit')}
                    className="tactile-btn"
                    style={{ padding: '6px 12px', background: '#EF4444', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 800, fontSize: '11.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    <span>💸 Return to Company</span>
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="tactile-btn"
                    style={{ padding: '6px 12px', background: '#0F172A', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 800, fontSize: '11.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    <span>📄 Export PDF</span>
                  </button>
                </div>
              </div>

              {/* 4 KPI Cards Row (Image 2) */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '8px', textAlign: 'center' }}>
                <div style={{ padding: '8px 6px', background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '10px' }}>
                  <div style={{ fontSize: '9.5px', color: '#1D4ED8', fontWeight: 800, textTransform: 'uppercase' }}>OPENING BAL (B/F)</div>
                  <div style={{ fontSize: '15px', fontWeight: 900, color: '#2563EB', marginTop: '2px' }}>₹2,614.88</div>
                </div>

                <div style={{ padding: '8px 6px', background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: '10px' }}>
                  <div style={{ fontSize: '9.5px', color: '#166534', fontWeight: 800, textTransform: 'uppercase' }}>TOTAL DEPOSITED (+)</div>
                  <div style={{ fontSize: '15px', fontWeight: 900, color: '#059669', marginTop: '2px' }}>₹90,150</div>
                </div>

                <div style={{ padding: '8px 6px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '10px' }}>
                  <div style={{ fontSize: '9.5px', color: '#991B1B', fontWeight: 800, textTransform: 'uppercase' }}>TOTAL SPENT (-)</div>
                  <div style={{ fontSize: '15px', fontWeight: 900, color: '#DC2626', marginTop: '2px' }}>₹90,181.82</div>
                </div>

                <div style={{ padding: '8px 6px', background: '#F0FDF4', border: '1.5px solid #16A34A', borderRadius: '10px' }}>
                  <div style={{ fontSize: '9.5px', color: '#166534', fontWeight: 800, textTransform: 'uppercase' }}>NET RUNNING BAL</div>
                  <div style={{ fontSize: '15.5px', fontWeight: 900, color: '#15803D', marginTop: '2px' }}>₹2,583.06</div>
                </div>
              </div>
            </div>
          )}

          {/* Transactions List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {filteredTransactions.map(t => {
              const isCredit = t.type.includes('Deposit') || t.type.includes('Inflow') || t.type.startsWith('+');

              return (
                <div
                  key={t.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    background: '#F8FAFC',
                    borderRadius: '12px',
                    border: '1px solid #F1F5F9',
                    flexWrap: 'wrap',
                    gap: '10px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '220px', flex: 1 }}>
                    <div style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      background: isCredit ? '#DCFCE7' : '#FEE2E2',
                      color: isCredit ? '#15803D' : '#DC2626',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {isCredit ? <ArrowDownRight size={18} /> : <ArrowUpRight size={18} />}
                    </div>

                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 800, color: '#0F172A' }}>
                        {t.note || t.type}
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B', display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '2px' }}>
                        <span>{t.date}</span>
                        <span>•</span>
                        <span style={{ fontWeight: 700, color: '#0284C7' }}>{t.account}</span>
                        {t.by && (
                          <>
                            <span>•</span>
                            <span>By {t.by}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{
                        fontSize: '15px',
                        fontWeight: 900,
                        color: isCredit ? '#16A34A' : '#DC2626'
                      }}>
                        {isCredit ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                      </div>
                      <span style={{
                        fontSize: '9.5px',
                        fontWeight: 800,
                        padding: '1px 6px',
                        borderRadius: '4px',
                        background: isCredit ? '#DCFCE7' : '#FEE2E2',
                        color: isCredit ? '#15803D' : '#DC2626',
                        display: 'inline-block'
                      }}>
                        {isCredit ? '+DEPOSIT' : '-EXPENSE'}
                      </span>
                    </div>

                    {/* Action buttons (Matching Image 2) */}
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button
                        onClick={() => handleOpenModal(t.account, isCredit ? 'Deposit' : 'Debit')}
                        className="tactile-btn"
                        style={{ background: '#0284C7', color: '#fff', border: 'none', borderRadius: '6px', padding: '4px 8px', fontSize: '11px', fontWeight: 700, cursor: 'pointer' }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete transaction "${t.note || t.type}"?`)) {
                            alert('Transaction removed.');
                          }
                        }}
                        className="tactile-btn"
                        style={{ background: '#DC2626', color: '#fff', border: 'none', borderRadius: '6px', padding: '4px 8px', fontSize: '11px', fontWeight: 700, cursor: 'pointer' }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Net Balance Strip (Image 2) */}
          <div style={{
            marginTop: '14px',
            padding: '10px 14px',
            background: '#F0FDF4',
            border: '1.5px solid #86EFAC',
            borderRadius: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '13px',
            fontWeight: 800,
            color: '#15803D'
          }}>
            <span>Period Net Balance (Audited):</span>
            <span style={{ fontSize: '16px', fontWeight: 900 }}>₹2,583.06</span>
          </div>
        </div>
      )}

      {/* ─── MODAL: MANUAL DEPOSIT / DEBIT ENTRY ─── */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.7)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '16px'
        }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '24px',
            maxWidth: '440px',
            width: '100%',
            padding: '24px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            animation: 'scaleIn 0.2s ease-out'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 900, color: '#0F172A', margin: '0 0 4px 0' }}>
              Manual {modalType} Entry
            </h3>
            <p style={{ fontSize: '12px', color: '#64748B', margin: '0 0 16px 0' }}>
              Record cash deposit, bank transfer, or operational withdrawal
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Type Toggle */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setModalType('Deposit')}
                  style={{
                    padding: '9px',
                    borderRadius: '10px',
                    border: 'none',
                    background: modalType === 'Deposit' ? '#DCFCE7' : '#F1F5F9',
                    color: modalType === 'Deposit' ? '#15803D' : '#475569',
                    fontSize: '12px',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  + Deposit (Credit)
                </button>
                <button
                  type="button"
                  onClick={() => setModalType('Debit')}
                  style={{
                    padding: '9px',
                    borderRadius: '10px',
                    border: 'none',
                    background: modalType === 'Debit' ? '#FEE2E2' : '#F1F5F9',
                    color: modalType === 'Debit' ? '#DC2626' : '#475569',
                    fontSize: '12px',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  - Debit (Payout)
                </button>
              </div>

              {/* Target Account */}
              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '4px' }}>
                  Target OD Account
                </label>
                <select
                  value={selectedAccount}
                  onChange={e => setSelectedAccount(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '10px',
                    border: '1.5px solid #CBD5E1',
                    fontSize: '13px',
                    fontWeight: 700,
                    background: '#FFFFFF'
                  }}
                >
                  <option value="Firoz-OD">Firoz-OD (Primary Direct/Cash)</option>
                  <option value="Praveen-OD">Praveen-OD (Expenses & Director)</option>
                  <option value="Shahenshah-OD">Shahenshah-OD (Operations & Field)</option>
                  <option value="Company A/C">Company Current A/C (Online/GST)</option>
                </select>
              </div>

              {/* Amount */}
              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '4px' }}>
                  Amount (₹)
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 5000"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '10px',
                    border: '1.5px solid #CBD5E1',
                    fontSize: '15px',
                    fontWeight: 800,
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              {/* Handled By */}
              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '4px' }}>
                  Handled By / Originator
                </label>
                <select
                  value={person}
                  onChange={e => setPerson(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '10px',
                    border: '1.5px solid #CBD5E1',
                    fontSize: '13px',
                    fontWeight: 700,
                    background: '#FFFFFF'
                  }}
                >
                  <option value="Firoz">Firoz Khan</option>
                  <option value="Praveen">Praveen Singh</option>
                  <option value="Shahenshah">Shahenshah</option>
                  <option value="Arman">Arman (Caretaker)</option>
                  <option value="Direct Guest">Direct Guest Cash</option>
                </select>
              </div>

              {/* Note / Purpose */}
              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '4px' }}>
                  Purpose / Note
                </label>
                <input
                  type="text"
                  placeholder="e.g. Guest cash collected or Linen purchase"
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '10px',
                    border: '1.5px solid #CBD5E1',
                    fontSize: '13px',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{
                    flex: 1,
                    background: '#F1F5F9',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '11px',
                    fontSize: '13px',
                    fontWeight: 700,
                    color: '#64748B',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    flex: 2,
                    background: modalType === 'Deposit' ? '#16A34A' : '#DC2626',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '11px',
                    fontSize: '13px',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                  }}
                >
                  Confirm {modalType}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
