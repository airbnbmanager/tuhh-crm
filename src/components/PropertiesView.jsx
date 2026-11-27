import React, { useState } from 'react';
import { 
  Building2, Key, Phone, Star, MapPin, Users, Plus, 
  Search, FileText, Share2, Download, Edit3, Eye, 
  ExternalLink, MessageCircle, Check, Copy, Sparkles, Filter
} from 'lucide-react';
import confetti from 'canvas-confetti';

export function PropertiesView({ properties = [], onUpdateProperty }) {
  const [activeTab, setActiveTab] = useState('units'); // 'units', 'status', 'showcase', 'airbnb'
  const [searchQuery, setSearchQuery] = useState('');
  const [areaFilter, setAreaFilter] = useState('all'); // 'all', 'gomti', 'chinhat'
  const [selectedPropForEdit, setSelectedPropForEdit] = useState(null);
  const [previewProp, setPreviewProp] = useState(null);
  const [copiedLink, setCopiedLink] = useState(null);
  const [showCatalogModal, setShowCatalogModal] = useState(false);

  // Edit form state
  const [editRate, setEditRate] = useState('');
  const [editLockPin, setEditLockPin] = useState('');
  const [editCaretaker, setEditCaretaker] = useState('');
  const [editCaretakerPhone, setEditCaretakerPhone] = useState('');
  const [editMaxGuests, setEditMaxGuests] = useState('');

  const handleOpenEdit = (p) => {
    setSelectedPropForEdit(p);
    setEditRate(p.rate || 3500);
    setEditLockPin(p.lockPin || '1088');
    setEditCaretaker(p.caretaker || 'Arman');
    setEditCaretakerPhone(p.caretakerPhone || '8467080284');
    setEditMaxGuests(p.maxGuests || 4);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!selectedPropForEdit) return;

    const updated = {
      ...selectedPropForEdit,
      rate: Number(editRate),
      lockPin: editLockPin,
      caretaker: editCaretaker,
      caretakerPhone: editCaretakerPhone,
      maxGuests: Number(editMaxGuests)
    };

    if (onUpdateProperty) {
      onUpdateProperty(updated);
    }
    confetti({ particleCount: 40, spread: 60 });
    setSelectedPropForEdit(null);
  };

  const handleCopyPdfLink = (p) => {
    const link = `https://airbnbmanager.github.io/brochure/${p.code || 'unit'}.pdf`;
    navigator.clipboard?.writeText(link);
    setCopiedLink(p.id);
    setTimeout(() => setCopiedLink(null), 2500);
  };

  const filteredProperties = properties.filter(p => {
    // Area filter
    if (areaFilter === 'gomti' && !p.area?.toLowerCase().includes('gomti')) return false;
    if (areaFilter === 'chinhat' && !p.area?.toLowerCase().includes('chinhat') && !p.name?.toLowerCase().includes('villa')) return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = p.name?.toLowerCase().includes(q);
      const matchCode = p.code?.toLowerCase().includes(q);
      const matchCaretaker = p.caretaker?.toLowerCase().includes(q);
      const matchArea = p.area?.toLowerCase().includes(q);
      if (!matchName && !matchCode && !matchCaretaker && !matchArea) return false;
    }

    return true;
  });

  return (
    <div style={{ padding: '16px 14px 80px 14px', maxWidth: '1080px', margin: '0 auto' }}>
      
      {/* ─── HEADER: Matching Old CRM Image 4 Exactly ─── */}
      <div style={{
        background: '#FFFFFF',
        borderRadius: '20px',
        border: '1.5px solid #E2E8F0',
        padding: '16px 20px',
        marginBottom: '16px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '20px' }}>🏠</span>
              <h1 style={{ fontSize: '20px', fontWeight: 900, color: '#0F172A', margin: 0 }}>
                Units & Pricing (20 Total Units)
              </h1>
            </div>
            <p style={{ fontSize: '12px', color: '#64748B', margin: '3px 0 0 0' }}>
              Manage homestay inventory, base tariffs, lock PINs, caretaker contacts & photos
            </p>
          </div>

          {/* Top Action Cluster */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setShowCatalogModal(true)}
              className="tactile-btn"
              style={{
                background: '#22C55E',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '12px',
                padding: '9px 14px',
                fontSize: '12px',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(34, 197, 94, 0.25)'
              }}
            >
              <MessageCircle size={15} />
              <span>WhatsApp Catalog</span>
            </button>

            <button
              onClick={() => window.open('https://maps.google.com/?q=Gomti+Nagar+Lucknow', '_blank')}
              className="tactile-btn"
              style={{
                background: '#F1F5F9',
                border: '1.5px solid #CBD5E1',
                color: '#334155',
                borderRadius: '12px',
                padding: '9px 14px',
                fontSize: '12px',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}
            >
              <MapPin size={15} color="#E11D48" />
              <span>Map Pins</span>
            </button>

            <button
              onClick={() => alert('+ Add Unit Modal: Add a new homestay unit to master inventory')}
              className="tactile-btn"
              style={{
                background: '#0F172A',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '12px',
                padding: '9px 14px',
                fontSize: '12px',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}
            >
              <Plus size={16} />
              <span>+ Add Unit</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs (From Old CRM Image 4) */}
        <div style={{
          display: 'flex',
          gap: '6px',
          background: '#F8FAFC',
          padding: '4px',
          borderRadius: '12px',
          border: '1px solid #E2E8F0',
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch'
        }}>
          {[
            { id: 'units', label: 'Units & Pricing (20)' },
            { id: 'status', label: 'Flat Status & Cleaning' },
            { id: 'showcase', label: 'Website Showcase' },
            { id: 'airbnb', label: 'Airbnb Sync & iCal' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="tactile-btn"
              style={{
                padding: '8px 14px',
                borderRadius: '10px',
                border: 'none',
                background: activeTab === tab.id ? '#FFFFFF' : 'transparent',
                color: activeTab === tab.id ? '#E11D48' : '#64748B',
                fontWeight: activeTab === tab.id ? 800 : 700,
                fontSize: '12px',
                cursor: 'pointer',
                boxShadow: activeTab === tab.id ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
                whiteSpace: 'nowrap'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ─── SEARCH & FILTER BAR ─── */}
      <div style={{
        display: 'flex',
        gap: '10px',
        alignItems: 'center',
        marginBottom: '18px',
        flexWrap: 'wrap'
      }}>
        {/* Search Input */}
        <div style={{
          flex: 1,
          minWidth: '240px',
          background: '#FFFFFF',
          borderRadius: '14px',
          border: '1.5px solid #E2E8F0',
          padding: '8px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <Search size={16} color="#64748B" />
          <input
            type="text"
            placeholder="Search unit e.g. 101, Tehzeeb, Arman, Gomti..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{
              border: 'none',
              outline: 'none',
              width: '100%',
              fontSize: '12.5px',
              fontWeight: 600,
              color: '#0F172A'
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{ background: 'none', border: 'none', color: '#94A3B8', fontSize: '11px', cursor: 'pointer', fontWeight: 800 }}
            >
              Clear
            </button>
          )}
        </div>

        {/* Quick Area Filter Pills */}
        <div style={{ display: 'flex', gap: '6px' }}>
          {[
            { id: 'all', label: `All Units (${properties.length})` },
            { id: 'gomti', label: 'Gomti Nagar' },
            { id: 'chinhat', label: 'Chinhat & Villas' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setAreaFilter(f.id)}
              style={{
                background: areaFilter === f.id ? '#0F172A' : '#FFFFFF',
                color: areaFilter === f.id ? '#FFFFFF' : '#475569',
                border: areaFilter === f.id ? 'none' : '1px solid #CBD5E1',
                borderRadius: '999px',
                padding: '6px 14px',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* ─── 20 UNITS MASTER GRID (Matching Old CRM Image 4) ─── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '16px'
      }}>
        {filteredProperties.map(p => {
          const isClean = p.status?.toLowerCase().includes('clean');
          const caretakerPhone = p.caretakerPhone || '8467080284';
          const cleanPhone = caretakerPhone.replace(/\D/g, '');

          return (
            <div
              key={p.id}
              style={{
                background: '#FFFFFF',
                borderRadius: '20px',
                border: '1.5px solid #E2E8F0',
                overflow: 'hidden',
                boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease'
              }}
            >
              {/* Top Photo & Badges */}
              <div>
                <div style={{ height: '160px', position: 'relative', overflow: 'hidden', background: '#F1F5F9' }}>
                  <img
                    src={p.image || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80'}
                    alt={p.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80';
                    }}
                  />

                  {/* Unit Code Badge */}
                  <span style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: 'rgba(15, 23, 42, 0.9)',
                    backdropFilter: 'blur(8px)',
                    color: '#FFFFFF',
                    fontSize: '11px',
                    fontWeight: 900,
                    padding: '4px 10px',
                    borderRadius: '8px',
                    letterSpacing: '0.5px'
                  }}>
                    {p.code}
                  </span>

                  {/* Cleaning / Turnaround Status */}
                  <span style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: isClean ? '#DCFCE7' : '#FEF3C7',
                    color: isClean ? '#15803D' : '#B45309',
                    border: `1px solid ${isClean ? '#86EFAC' : '#FDE68A'}`,
                    fontSize: '11px',
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: '999px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <span>{isClean ? '●' : '⏳'}</span>
                    <span>{p.status || 'Clean & Ready'}</span>
                  </span>

                  {/* Lock PIN Floating Tag */}
                  <div style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '12px',
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(6px)',
                    padding: '3px 8px',
                    borderRadius: '8px',
                    fontSize: '11px',
                    fontWeight: 900,
                    color: '#0F172A',
                    fontFamily: 'monospace',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
                  }}>
                    <Key size={12} color="#D97706" />
                    <span>PIN: {p.lockPin}#</span>
                  </div>

                  {/* Rating Tag */}
                  <div style={{
                    position: 'absolute',
                    bottom: '10px',
                    right: '12px',
                    background: 'rgba(15, 23, 42, 0.85)',
                    color: '#FCD34D',
                    padding: '3px 8px',
                    borderRadius: '8px',
                    fontSize: '11px',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '3px'
                  }}>
                    <Star size={11} fill="#FCD34D" />
                    <span>{p.rating || '4.95'}</span>
                  </div>
                </div>

                {/* Content Box */}
                <div style={{ padding: '16px 16px 12px 16px' }}>
                  {/* Property Name & Nightly Tariff */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                    <div>
                      <h3 style={{ fontSize: '16px', fontWeight: 900, color: '#0F172A', margin: 0 }}>
                        {p.name}
                      </h3>
                      <div style={{ fontSize: '11.5px', color: '#64748B', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                        <MapPin size={12} color="#E11D48" />
                        <span>{p.area} • Floor 2 • Max {p.maxGuests || 4} Guests</span>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '16px', fontWeight: 900, color: '#E11D48' }}>
                        ₹{(p.rate || 3500).toLocaleString('en-IN')}
                      </div>
                      <div style={{ fontSize: '10px', color: '#64748B' }}>/ night</div>
                    </div>
                  </div>

                  {/* Caretaker & Manager Information Strip */}
                  <div style={{
                    background: '#F8FAFC',
                    borderRadius: '12px',
                    padding: '10px',
                    margin: '10px 0',
                    border: '1px solid #E2E8F0',
                    fontSize: '11.5px'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ color: '#475569' }}>
                        Caretaker: <b style={{ color: '#0F172A' }}>{p.caretaker}</b> ({caretakerPhone})
                      </span>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <a
                          href={`tel:${cleanPhone}`}
                          style={{
                            background: '#F1F5F9',
                            color: '#0284C7',
                            padding: '3px 6px',
                            borderRadius: '6px',
                            textDecoration: 'none',
                            fontSize: '10.5px',
                            fontWeight: 800,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '3px'
                          }}
                        >
                          <Phone size={10} />
                          <span>Call</span>
                        </a>
                        <a
                          href={`https://wa.me/91${cleanPhone}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            background: '#DCFCE7',
                            color: '#15803D',
                            padding: '3px 6px',
                            borderRadius: '6px',
                            textDecoration: 'none',
                            fontSize: '10.5px',
                            fontWeight: 800,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '3px'
                          }}
                        >
                          <MessageCircle size={10} />
                          <span>WA</span>
                        </a>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748B', fontSize: '11px' }}>
                      <span>Manager: <b style={{ color: '#334155' }}>Praveen (8090518744)</b></span>
                      <span>Wifi: <b>TUHH_Guest</b></span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 5 Bottom Action Buttons: Matching Old CRM Image 4 */}
              <div style={{
                padding: '10px 14px',
                borderTop: '1px solid #F1F5F9',
                background: '#FAFAFA',
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 1fr)',
                gap: '4px'
              }}>
                {/* 1. Map Pin */}
                <button
                  onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(p.name + ' Lucknow')}`, '_blank')}
                  className="tactile-btn"
                  title="Open Google Maps Location"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    padding: '6px 2px',
                    fontSize: '10.5px',
                    fontWeight: 700,
                    color: '#334155',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2px'
                  }}
                >
                  <MapPin size={13} color="#E11D48" />
                  <span>Map Pin</span>
                </button>

                {/* 2. Download PDF */}
                <button
                  onClick={() => window.open(`https://airbnbmanager.github.io/brochure/${p.code || 'unit'}.pdf`, '_blank')}
                  className="tactile-btn"
                  title="Download Guest House Manual PDF"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    padding: '6px 2px',
                    fontSize: '10.5px',
                    fontWeight: 700,
                    color: '#334155',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2px'
                  }}
                >
                  <Download size={13} color="#0284C7" />
                  <span>PDF</span>
                </button>

                {/* 3. Copy PDF Link */}
                <button
                  onClick={() => handleCopyPdfLink(p)}
                  className="tactile-btn"
                  title="Copy Brochure Share Link"
                  style={{
                    background: copiedLink === p.id ? '#DCFCE7' : '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    padding: '6px 2px',
                    fontSize: '10.5px',
                    fontWeight: 700,
                    color: copiedLink === p.id ? '#15803D' : '#334155',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2px'
                  }}
                >
                  {copiedLink === p.id ? <Check size={13} color="#15803D" /> : <Copy size={13} color="#64748B" />}
                  <span>{copiedLink === p.id ? 'Copied' : 'Link'}</span>
                </button>

                {/* 4. Edit Unit & Rates */}
                <button
                  onClick={() => handleOpenEdit(p)}
                  className="tactile-btn"
                  title="Edit Unit Tariff & Lock PIN"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    padding: '6px 2px',
                    fontSize: '10.5px',
                    fontWeight: 700,
                    color: '#0284C7',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2px'
                  }}
                >
                  <Edit3 size={13} color="#0284C7" />
                  <span>Edit</span>
                </button>

                {/* 5. Preview */}
                <button
                  onClick={() => setPreviewProp(p)}
                  className="tactile-btn"
                  title="Preview Unit Details"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    padding: '6px 2px',
                    fontSize: '10.5px',
                    fontWeight: 700,
                    color: '#15803D',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2px'
                  }}
                >
                  <Eye size={13} color="#15803D" />
                  <span>Preview</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── MODAL: EDIT UNIT & RATES ─── */}
      {selectedPropForEdit && (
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
              Edit Unit & Rates: {selectedPropForEdit.name}
            </h3>
            <p style={{ fontSize: '12px', color: '#64748B', margin: '0 0 16px 0' }}>
              Unit Code: <b>{selectedPropForEdit.code}</b> • {selectedPropForEdit.area}
            </p>

            <form onSubmit={handleSaveEdit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>
                  Base Nightly Tariff (₹)
                </label>
                <input
                  type="number"
                  required
                  value={editRate}
                  onChange={e => setEditRate(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1.5px solid #CBD5E1', fontSize: '14px', fontWeight: 800, boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>
                  Smart Door Lock PIN
                </label>
                <input
                  type="text"
                  required
                  value={editLockPin}
                  onChange={e => setEditLockPin(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1.5px solid #CBD5E1', fontSize: '14px', fontWeight: 800, fontFamily: 'monospace', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>
                    Caretaker Name
                  </label>
                  <input
                    type="text"
                    value={editCaretaker}
                    onChange={e => setEditCaretaker(e.target.value)}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1.5px solid #CBD5E1', fontSize: '12.5px', fontWeight: 700, boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>
                    Caretaker Phone
                  </label>
                  <input
                    type="text"
                    value={editCaretakerPhone}
                    onChange={e => setEditCaretakerPhone(e.target.value)}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1.5px solid #CBD5E1', fontSize: '12.5px', fontWeight: 700, boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>
                  Max Guest Capacity
                </label>
                <input
                  type="number"
                  value={editMaxGuests}
                  onChange={e => setEditMaxGuests(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1.5px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setSelectedPropForEdit(null)}
                  style={{ flex: 1, padding: '10px', borderRadius: '12px', border: 'none', background: '#F1F5F9', color: '#64748B', fontWeight: 700, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ flex: 2, padding: '10px', borderRadius: '12px', border: 'none', background: '#E11D48', color: '#FFFFFF', fontWeight: 800, cursor: 'pointer', boxShadow: '0 4px 12px rgba(225, 29, 72, 0.25)' }}
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL: PREVIEW UNIT ─── */}
      {previewProp && (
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
            borderRadius: '24px',
            maxWidth: '500px',
            width: '100%',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
            animation: 'scaleIn 0.2s ease-out'
          }}>
            <div style={{ height: '220px', position: 'relative' }}>
              <img
                src={previewProp.image}
                alt={previewProp.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <span style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                background: '#0F172A',
                color: '#FFFFFF',
                padding: '4px 10px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: 900
              }}>
                {previewProp.code}
              </span>
            </div>

            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: 900, color: '#0F172A', margin: 0 }}>
                    {previewProp.name}
                  </h3>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>
                    {previewProp.area} • Floor 2 • Max {previewProp.maxGuests || 4} Guests
                  </div>
                </div>
                <div style={{ fontSize: '20px', fontWeight: 900, color: '#E11D48' }}>
                  ₹{(previewProp.rate || 3500).toLocaleString('en-IN')}
                </div>
              </div>

              <div style={{
                background: '#F8FAFC',
                borderRadius: '12px',
                padding: '12px',
                margin: '14px 0',
                border: '1px solid #E2E8F0',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px',
                fontSize: '12px'
              }}>
                <div>Lock PIN: <b style={{ fontFamily: 'monospace' }}>🔑 {previewProp.lockPin}#</b></div>
                <div>Status: <b style={{ color: '#15803D' }}>{previewProp.status}</b></div>
                <div>Caretaker: <b>{previewProp.caretaker}</b></div>
                <div>Phone: <b>{previewProp.caretakerPhone || '8467080284'}</b></div>
              </div>

              <button
                onClick={() => setPreviewProp(null)}
                style={{
                  width: '100%',
                  background: '#0F172A',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '11px',
                  fontSize: '13px',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL: WHATSAPP CATALOG GENERATOR ─── */}
      {showCatalogModal && (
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
            maxWidth: '520px',
            width: '100%',
            padding: '24px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 900, color: '#0F172A', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MessageCircle size={20} color="#22C55E" />
              <span>WhatsApp Homestay Catalog Generator</span>
            </h3>
            <p style={{ fontSize: '12px', color: '#64748B', margin: '0 0 16px 0' }}>
              1-Click formatted luxury catalog for sharing with corporate clients and guest inquiries
            </p>

            <textarea
              readOnly
              rows={10}
              value={`🏡 *THE UNIQUE HAVEN HOMES — LUXURY HOMESTAY CATALOG*
━━━━━━━━━━━━━━━━━━━
Welcome to Lucknow's Premier Luxury Serviced Homestays!

🌟 *FEATURED PROPERTIES & TARIFFS:*
${properties.slice(0, 10).map((p, i) => `${i + 1}. *${p.name} (${p.code})* — ₹${(p.rate || 3500).toLocaleString('en-IN')}/night\n   📍 ${p.area} | 👥 Max ${p.maxGuests || 4} Guests`).join('\n\n')}

━━━━━━━━━━━━━━━━━━━
✨ *INCLUSIONS:* High-speed Wi-Fi • Fully Equipped Kitchen • Daily Caretaker Housekeeping • Smart TV with OTT • 100% Power Backup

📞 *Direct Booking & Concierge:* Praveen Singh (+91 8090518744)
🌐 *Website:* https://airbnbmanager.github.io`}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '12px',
                border: '1px solid #CBD5E1',
                fontSize: '11.5px',
                fontFamily: 'monospace',
                background: '#F8FAFC',
                boxSizing: 'border-box'
              }}
            />

            <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
              <button
                onClick={() => setShowCatalogModal(false)}
                style={{ flex: 1, padding: '11px', borderRadius: '12px', border: 'none', background: '#F1F5F9', color: '#64748B', fontWeight: 700, cursor: 'pointer' }}
              >
                Close
              </button>
              <button
                onClick={() => {
                  const catalogText = `🏡 *THE UNIQUE HAVEN HOMES — LUXURY HOMESTAY CATALOG*\n━━━━━━━━━━━━━━━━━━━\n${properties.slice(0, 10).map((p, i) => `${i + 1}. *${p.name} (${p.code})* — ₹${(p.rate || 3500).toLocaleString('en-IN')}/night`).join('\n')}\n━━━━━━━━━━━━━━━━━━━\n📞 Praveen Singh (+91 8090518744)`;
                  navigator.clipboard?.writeText(catalogText);
                  confetti({ particleCount: 35, spread: 60 });
                  alert('WhatsApp Catalog copied to clipboard!');
                }}
                style={{ flex: 2, padding: '11px', borderRadius: '12px', border: 'none', background: '#22C55E', color: '#FFFFFF', fontWeight: 800, cursor: 'pointer', boxShadow: '0 4px 12px rgba(34, 197, 94, 0.25)' }}
              >
                Copy Full Catalog (WA)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
