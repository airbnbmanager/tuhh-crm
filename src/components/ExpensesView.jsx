import React, { useState } from 'react';
import { Plus, Tag, Calendar, Building2, CreditCard, Filter, ReceiptText } from 'lucide-react';
import confetti from 'canvas-confetti';

export function ExpensesView({ expenses, properties, onAddExpense }) {
  const [showModal, setShowModal] = useState(false);
  const [filterAccount, setFilterAccount] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');

  // New expense form state
  const [property, setProperty] = useState(properties[0]?.name ? `${properties[0].name} (${properties[0].code})` : 'General Operations');
  const [account, setAccount] = useState('Firoz-OD'); // By default Firoz-OD as requested
  const [category, setCategory] = useState('Laundry');
  const [amount, setAmount] = useState('');
  const [paidTo, setPaidTo] = useState('');
  const [note, setNote] = useState('');

  const categories = [
    'Laundry',
    'Repairs & Maintenance',
    'Linen & Toiletries',
    'Electricity & Wi-Fi',
    'Cleaning Supplies',
    'Staff Advance / Food'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    const newExp = {
      id: `EXP-${Math.floor(100 + Math.random() * 900)}`,
      date: new Date().toISOString().slice(0, 10),
      property,
      account,
      category,
      amount: Number(amount),
      paidTo: paidTo || 'Local Vendor',
      note: note || category
    };

    confetti({ particleCount: 45, spread: 60, origin: { y: 0.6 } });
    onAddExpense(newExp);
    setShowModal(false);
    setAmount('');
    setNote('');
    setPaidTo('');
  };

  const filtered = expenses.filter(exp => {
    if (filterAccount !== 'all' && exp.account !== filterAccount) return false;
    if (filterCategory !== 'all' && exp.category !== filterCategory) return false;
    return true;
  });

  const totalSpent = filtered.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div style={{ padding: '20px 16px', maxWidth: '920px', margin: '0 auto' }}>
      {/* Title & Add Button */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ReceiptText size={22} color="#E11D48" />
            <span>Homestay Expenses Tracker</span>
          </h2>
          <p style={{ fontSize: '12px', color: '#64748B', margin: '2px 0 0 0' }}>
            1st Dec tracking with Firoz-OD (default), Praveen-OD & Shahenshah-OD
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="tactile-btn"
          style={{
            background: '#E11D48',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '12px',
            padding: '10px 16px',
            fontSize: '13px',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: '0 4px 12px rgba(225, 29, 72, 0.25)'
          }}
        >
          <Plus size={18} />
          <span>Add Expense</span>
        </button>
      </div>

      {/* Total Spent Stat Card */}
      <div style={{
        background: 'linear-gradient(135deg, #0F172A, #1E293B)',
        borderRadius: '20px',
        padding: '20px',
        color: '#FFFFFF',
        marginBottom: '20px',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div>
          <div style={{ fontSize: '11.5px', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94A3B8', fontWeight: 700 }}>
            Total Operational Outflow
          </div>
          <div style={{ fontSize: '28px', fontWeight: 900, color: '#F43F5E', marginTop: '4px' }}>
            ₹{totalSpent.toLocaleString('en-IN')}
          </div>
          <div style={{ fontSize: '12px', color: '#CBD5E1', marginTop: '2px' }}>
            {filtered.length} Categorized expenses recorded
          </div>
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          padding: '10px 14px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          fontSize: '12px'
        }}>
          <span>Default Payment OD: </span>
          <b style={{ color: '#86EFAC' }}>Firoz-OD</b>
        </div>
      </div>

      {/* Account Filters */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', overflowX: 'auto', paddingBottom: '4px' }}>
        {['all', 'Firoz-OD', 'Praveen-OD', 'Shahenshah-OD'].map(acc => (
          <button
            key={acc}
            onClick={() => setFilterAccount(acc)}
            style={{
              background: filterAccount === acc ? '#E11D48' : '#F1F5F9',
              color: filterAccount === acc ? '#FFFFFF' : '#475569',
              border: 'none',
              borderRadius: '999px',
              padding: '6px 14px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            {acc === 'all' ? 'All Accounts' : acc}
          </button>
        ))}
      </div>

      {/* Expenses Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {filtered.map(exp => (
          <div
            key={exp.id}
            style={{
              background: '#FFFFFF',
              border: '1.5px solid #F1F5F9',
              borderRadius: '16px',
              padding: '14px 16px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{
                  fontSize: '10.5px',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '10px',
                  background: '#FFE4E6',
                  color: '#BE123C'
                }}>
                  {exp.category}
                </span>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', background: '#DBEAFE', padding: '2px 8px', borderRadius: '10px' }}>
                  {exp.account}
                </span>
              </div>

              <div style={{ fontSize: '14px', fontWeight: 800, color: '#0F172A' }}>
                {exp.note}
              </div>

              <div style={{ fontSize: '11.5px', color: '#64748B', display: 'flex', gap: '10px', marginTop: '2px' }}>
                <span>🏢 {exp.property}</span>
                <span>👤 Paid to: {exp.paidTo}</span>
                <span>📅 {exp.date}</span>
              </div>
            </div>

            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontSize: '16px', fontWeight: 900, color: '#DC2626' }}>
                -₹{exp.amount.toLocaleString('en-IN')}
              </div>
              <div style={{ fontSize: '10.5px', color: '#16A34A', fontWeight: 700 }}>
                ✓ Cleared
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Expense Modal */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 220,
          padding: '16px'
        }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '24px',
            width: '100%',
            maxWidth: '460px',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '24px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                Record Homestay Expense
              </h3>
              <button onClick={() => setShowModal(false)} style={{ background: '#F1F5F9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}>
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
                  Paid From Account *
                </label>
                <select
                  value={account}
                  onChange={e => setAccount(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #CBD5E1', fontSize: '13px', fontWeight: 800, color: '#0F172A' }}
                >
                  <option value="Firoz-OD">Firoz-OD (By Default)</option>
                  <option value="Praveen-OD">Praveen-OD (TUHH-OD)</option>
                  <option value="Shahenshah-OD">Shahenshah-OD</option>
                  <option value="Company A/C">Company A/C</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
                  Homestay Property Tag (For Investor Statement) *
                </label>
                <select
                  value={property}
                  onChange={e => setProperty(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #CBD5E1', fontSize: '13px', fontWeight: 600 }}
                >
                  <option value="General Operations">General Operations / Central Supply</option>
                  {properties.map(p => (
                    <option key={p.id} value={`${p.name} (${p.code})`}>
                      {p.name} ({p.code})
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #CBD5E1', fontSize: '12.5px', fontWeight: 600 }}
                  >
                    {categories.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
                    Amount (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 850"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #CBD5E1', fontSize: '14.5px', fontWeight: 800 }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
                  Paid To / Vendor Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Metro Cash & Carry, Local Electrician"
                  value={paidTo}
                  onChange={e => setPaidTo(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #CBD5E1', fontSize: '13px' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
                  Description / Item Details
                </label>
                <input
                  type="text"
                  placeholder="e.g. 10 bedsheets wash, AC gas top-up"
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #CBD5E1', fontSize: '13px' }}
                />
              </div>

              <button
                type="submit"
                className="tactile-btn"
                style={{
                  background: 'linear-gradient(135deg, #BE123C, #E11D48)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '13px',
                  fontWeight: 800,
                  fontSize: '14px',
                  marginTop: '8px',
                  cursor: 'pointer'
                }}
              >
                ✓ Save Expense & Deduct from {account}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
