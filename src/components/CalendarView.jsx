import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Clock, 
  Key, 
  Phone, 
  Building2, 
  PlusCircle, 
  Sparkles, 
  ArrowRight,
  Layers,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export function CalendarView({ bookings = [], properties = [], onSelectBooking, onNewBooking }) {
  // Default to a specific property so the month view is clean, readable, and authentic (not 20 rooms mashed into 1 box)
  const defaultProp = properties[0]?.name || 'The Brown (FLAT202)';
  const [selectedProperty, setSelectedProperty] = useState(defaultProp);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' (Month Calendar) is DEFAULT!
  
  // Set default to current live operational date: Nov 26, 2026
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(10); // 10 = November (0-indexed)
  const [selectedDateStr, setSelectedDateStr] = useState('2026-11-26');

  // If properties load or change and selectedProperty is not found or empty, set to first property
  React.useEffect(() => {
    if (properties.length > 0 && selectedProperty !== 'all') {
      const exists = properties.some(p => p.name === selectedProperty || selectedProperty.includes(p.name));
      if (!exists) {
        setSelectedProperty(properties[0].name);
      }
    }
  }, [properties]);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const dayNamesShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Days in current view month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();

  // Filter bookings by property if selected
  const filteredBookings = bookings.filter(b => {
    if (selectedProperty !== 'all') {
      const propLower = (b.property || '').toLowerCase();
      const selLower = selectedProperty.toLowerCase();
      if (!propLower.includes(selLower)) return false;
    }
    return true;
  });

  // Query bookings for any YYYY-MM-DD string
  const getBookingsForDate = (dateStr) => {
    return filteredBookings.filter(b => {
      const ci = b.checkIn || b.check_in;
      const co = b.checkOut || b.check_out;
      return dateStr >= ci && dateStr <= co;
    });
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleJumpToday = () => {
    setCurrentYear(2026);
    setCurrentMonth(10);
    setSelectedDateStr('2026-11-26');
  };

  const selectedDateBookings = getBookingsForDate(selectedDateStr);

  // Determine occupied rooms on selected date
  const occupiedRoomNames = new Set(selectedDateBookings.map(b => (b.property || '').toLowerCase()));
  const vacantProperties = properties.filter(p => {
    const pName = p.name.toLowerCase();
    const pCode = (p.code || '').toLowerCase();
    return !Array.from(occupiedRoomNames).some(name => name.includes(pName) || (pCode && name.includes(pCode)));
  });

  return (
    <div style={{
      width: '100%',
      maxWidth: '1000px',
      margin: '0 auto',
      padding: '12px 10px 80px 10px',
      boxSizing: 'border-box'
    }}>
      
      {/* ─── 1. TOP CONTROL BAR ─── */}
      <div style={{
        background: '#FFFFFF',
        borderRadius: '20px',
        border: '1.5px solid #E2E8F0',
        padding: '12px 14px',
        marginBottom: '12px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.03)',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        
        {/* Row 1: Month Navigator & Quick Controls (Fluid Wrap for iPhone, iPad & Tabs) */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px'
        }}>
          {/* Month Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <button
              onClick={handlePrevMonth}
              className="tactile-btn"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                border: '1px solid #CBD5E1',
                background: '#F8FAFC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#334155'
              }}
              title="Previous Month"
            >
              <ChevronLeft size={16} />
            </button>

            <div style={{ minWidth: '110px', textAlign: 'center' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 900, color: '#0F172A', margin: 0 }}>
                {monthNames[currentMonth]} {currentYear}
              </h3>
            </div>

            <button
              onClick={handleNextMonth}
              className="tactile-btn"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                border: '1px solid #CBD5E1',
                background: '#F8FAFC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#334155'
              }}
              title="Next Month"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Right: Mode Toggle + Jump Today */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <button
              onClick={handleJumpToday}
              className="tactile-btn"
              style={{
                background: '#FFE4E6',
                border: '1px solid #FDA4AF',
                borderRadius: '8px',
                padding: '5px 10px',
                fontSize: '11px',
                fontWeight: 800,
                color: '#E11D48',
                cursor: 'pointer'
              }}
            >
              Today
            </button>

            {/* View Mode Toggle: Grid vs Timeline */}
            <div style={{
              display: 'flex',
              background: '#F1F5F9',
              borderRadius: '8px',
              padding: '2px',
              border: '1px solid #E2E8F0'
            }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  background: viewMode === 'grid' ? '#FFFFFF' : 'transparent',
                  color: viewMode === 'grid' ? '#E11D48' : '#64748B',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '4px 8px',
                  fontSize: '11px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  boxShadow: viewMode === 'grid' ? '0 1px 4px rgba(0,0,0,0.08)' : 'none'
                }}
              >
                Month
              </button>
              <button
                onClick={() => setViewMode('timeline')}
                style={{
                  background: viewMode === 'timeline' ? '#FFFFFF' : 'transparent',
                  color: viewMode === 'timeline' ? '#E11D48' : '#64748B',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '4px 8px',
                  fontSize: '11px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  boxShadow: viewMode === 'timeline' ? '0 1px 4px rgba(0,0,0,0.08)' : 'none'
                }}
              >
                Timeline
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: Property Filter & 1-Click Horizontal Property Pills */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Building2 size={16} color="#64748B" style={{ flexShrink: 0 }} />
            <select
              value={selectedProperty}
              onChange={(e) => setSelectedProperty(e.target.value)}
              style={{
                flex: 1,
                width: '100%',
                padding: '7px 10px',
                borderRadius: '10px',
                border: '1.5px solid #CBD5E1',
                fontSize: '12.5px',
                fontWeight: 800,
                background: '#FFFFFF',
                color: '#0F172A',
                outline: 'none',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
              }}
            >
              <option value="all">🏘️ All Properties Overview ({properties.length || 20} Units)</option>
              {properties.map(p => (
                <option key={p.id} value={p.name}>
                  {p.name} ({p.code}) — ₹{p.rate}/night
                </option>
              ))}
            </select>
          </div>

          {/* Quick Property Switcher Pills (1-Tap to inspect any property's month calendar) */}
          <div 
            className="no-scrollbar"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              overflowX: 'auto',
              paddingBottom: '2px',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {properties.map(p => {
              const isSelectedProp = selectedProperty === p.name || (selectedProperty !== 'all' && selectedProperty.includes(p.name));
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedProperty(p.name)}
                  className="tactile-btn"
                  style={{
                    padding: '5px 11px',
                    borderRadius: '8px',
                    border: isSelectedProp ? '1.5px solid #FF385C' : '1px solid #CBD5E1',
                    background: isSelectedProp ? '#FFF1F2' : '#FFFFFF',
                    color: isSelectedProp ? '#E11D48' : '#334155',
                    fontSize: '11px',
                    fontWeight: isSelectedProp ? 900 : 700,
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    flexShrink: 0,
                    boxShadow: isSelectedProp ? '0 2px 6px rgba(255, 56, 92, 0.2)' : 'none'
                  }}
                >
                  {p.name}
                </button>
              );
            })}
            <button
              onClick={() => setSelectedProperty('all')}
              className="tactile-btn"
              style={{
                padding: '5px 11px',
                borderRadius: '8px',
                border: selectedProperty === 'all' ? '1.5px solid #0F172A' : '1px solid #CBD5E1',
                background: selectedProperty === 'all' ? '#0F172A' : '#FFFFFF',
                color: selectedProperty === 'all' ? '#FFFFFF' : '#334155',
                fontSize: '11px',
                fontWeight: 800,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                flexShrink: 0
              }}
            >
              🏘️ All Units
            </button>
          </div>
        </div>

        {/* Row 3: Online vs Offline Color Legend */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          paddingTop: '6px',
          borderTop: '1px solid #F1F5F9',
          fontSize: '11px',
          fontWeight: 700,
          color: '#475569',
          flexWrap: 'wrap'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{ width: '12px', height: '12px', borderRadius: '4px', background: '#FF385C', display: 'inline-block' }} />
            <strong style={{ color: '#E11D48' }}>Airbnb (Pink Online)</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{ width: '12px', height: '12px', borderRadius: '4px', background: '#0284C7', display: 'inline-block' }} />
            <strong style={{ color: '#0284C7' }}>Direct (Sky Blue Offline)</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{ width: '12px', height: '12px', borderRadius: '4px', background: '#DCFCE7', border: '1px solid #86EFAC', display: 'inline-block' }} />
            <strong style={{ color: '#16A34A' }}>Free (Available)</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{ width: '12px', height: '12px', borderRadius: '4px', background: '#475569', display: 'inline-block' }} />
            <strong style={{ color: '#475569' }}>Blocked</strong>
          </div>
        </div>
      </div>

      {/* ─── 2. VIEW MODE 1: IMMACULATE FLUID MONTH GRID ─── */}
      {viewMode === 'grid' && (
        <div style={{
          background: '#FFFFFF',
          borderRadius: '22px',
          border: '1.5px solid #E2E8F0',
          padding: '10px 8px 12px 8px',
          boxShadow: '0 4px 18px rgba(0,0,0,0.03)',
          marginBottom: '16px',
          width: '100%',
          boxSizing: 'border-box'
        }}>
          {/* Day of Week Headers: Strictly Fluid on iPhone, iPad & Desktop */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
            gap: '3px',
            textAlign: 'center',
            fontSize: '11px',
            fontWeight: 800,
            color: '#64748B',
            paddingBottom: '8px',
            borderBottom: '1px solid #F1F5F9',
            width: '100%',
            boxSizing: 'border-box'
          }}>
            {dayNamesShort.map(name => (
              <div key={name} style={{ minWidth: 0, overflow: 'hidden' }}>{name}</div>
            ))}
          </div>

          {/* Days Grid: 100% Fluid Width with minmax(0, 1fr) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
            gap: '3px',
            marginTop: '6px',
            width: '100%',
            boxSizing: 'border-box'
          }}>
            {/* Empty slots for first week offset */}
            {Array.from({ length: firstDayIndex }).map((_, i) => (
              <div 
                key={`empty-${i}`} 
                style={{ 
                  minHeight: '48px', 
                  background: '#F8FAFC', 
                  borderRadius: '10px', 
                  opacity: 0.35,
                  minWidth: 0 
                }} 
              />
            ))}

            {/* Days in Month */}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const dayBookings = getBookingsForDate(dateStr);
              const isToday = dateStr === '2026-11-26';
              const isSelected = dateStr === selectedDateStr;
              const hasBookings = dayBookings.length > 0;
              const isSingleUnit = selectedProperty !== 'all';
              const activePropObj = properties.find(p => p.name === selectedProperty || selectedProperty.includes(p.name)) || properties[0];
              const activePropRate = activePropObj?.rate || 5200;

              // Check booking properties
              const onlineBookings = dayBookings.filter(b => (b.source || '').toLowerCase().includes('airbnb') || (b.source || '').toLowerCase().includes('online'));
              const offlineBookings = dayBookings.filter(b => !((b.source || '').toLowerCase().includes('airbnb') || (b.source || '').toLowerCase().includes('online')));
              const hasOnline = onlineBookings.length > 0;
              const hasOffline = offlineBookings.length > 0;

              // Single Unit Mode: Primary stay on this date
              const primaryBooking = dayBookings[0];
              const isOnlineStay = primaryBooking && ((primaryBooking.source || '').toLowerCase().includes('airbnb') || (primaryBooking.source || '').toLowerCase().includes('online'));
              const isBlockedStay = primaryBooking && ((primaryBooking.guestName || '').includes('Blocked') || (primaryBooking.status || '').includes('Blocked'));

              let cellBg = '#FFFFFF';
              let cellBorder = '1px solid #E2E8F0';

              if (isSelected) {
                cellBg = 'linear-gradient(135deg, #BE123C 0%, #E11D48 100%)';
                cellBorder = '2px solid #9F1239';
              } else if (isToday) {
                cellBg = '#FFF1F2';
                cellBorder = '1.5px solid #FDA4AF';
              } else if (isSingleUnit) {
                if (isBlockedStay) {
                  cellBg = '#F8FAFC';
                  cellBorder = '1px dashed #94A3B8';
                } else if (isOnlineStay) {
                  cellBg = '#FFF5F5';
                  cellBorder = '1.5px solid #FF385C';
                } else if (primaryBooking) {
                  cellBg = '#F0F9FF';
                  cellBorder = '1.5px solid #0284C7';
                }
              } else {
                // All units overview
                if (hasOnline && !hasOffline) {
                  cellBg = '#FFF5F5';
                  cellBorder = '1.5px solid #FF385C';
                } else if (hasOffline && !hasOnline) {
                  cellBg = '#F0F9FF';
                  cellBorder = '1.5px solid #0284C7';
                } else if (hasBookings) {
                  cellBg = '#FAF5FF';
                  cellBorder = '1.5px solid #C084FC';
                }
              }

              return (
                <div
                  key={`day-${day}`}
                  onClick={() => setSelectedDateStr(dateStr)}
                  className="tactile-btn"
                  style={{
                    minHeight: isSingleUnit ? '64px' : '52px',
                    borderRadius: '12px',
                    padding: '4px 3px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxSizing: 'border-box',
                    minWidth: 0,
                    overflow: 'hidden',
                    background: cellBg,
                    border: cellBorder,
                    color: isSelected ? '#FFFFFF' : '#0F172A',
                    boxShadow: isSelected ? '0 4px 12px rgba(225, 29, 72, 0.35)' : (primaryBooking ? '0 1px 3px rgba(0,0,0,0.04)' : 'none'),
                    transition: 'all 0.15s ease'
                  }}
                >
                  {/* Day Number & Status Bar */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minWidth: 0 }}>
                    <span style={{
                      fontSize: '12px',
                      fontWeight: (isToday || isSelected) ? 900 : 800,
                      color: isSelected ? '#FFFFFF' : (isToday ? '#E11D48' : '#334155'),
                      lineHeight: 1
                    }}>
                      {day}
                    </span>

                    {/* Payment or Status Tag */}
                    {isSingleUnit && primaryBooking && !isBlockedStay && (
                      <span style={{
                        fontSize: '8px',
                        fontWeight: 900,
                        color: isSelected ? '#FFFFFF' : ((primaryBooking.due || 0) > 0 ? '#DC2626' : '#15803D')
                      }}>
                        {isSelected ? '' : ((primaryBooking.due || 0) > 0 ? 'Due' : '✓ Paid')}
                      </span>
                    )}

                    {isToday && !isSelected && !primaryBooking && (
                      <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#E11D48', flexShrink: 0 }} />
                    )}
                  </div>

                  {/* Single Unit Month View: Authentic Solid Airbnb Pink or Direct Blue Pill */}
                  {isSingleUnit ? (
                    primaryBooking ? (
                      <div style={{ marginTop: '2px', minWidth: 0, overflow: 'hidden' }}>
                        {isBlockedStay ? (
                          <div
                            style={{
                              background: '#475569',
                              color: '#FFFFFF',
                              borderRadius: '6px',
                              padding: '4px 2px',
                              fontSize: '9.5px',
                              fontWeight: 900,
                              textAlign: 'center',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}
                          >
                            🔒 Block
                          </div>
                        ) : isOnlineStay ? (
                          <div
                            style={{
                              background: isSelected ? 'rgba(255,255,255,0.3)' : '#FF385C',
                              color: '#FFFFFF',
                              borderRadius: '6px',
                              padding: '4px 3px',
                              fontSize: '10px',
                              fontWeight: 900,
                              textAlign: 'center',
                              boxShadow: isSelected ? 'none' : '0 2px 6px rgba(255, 56, 92, 0.4)',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              letterSpacing: '-0.2px'
                            }}
                            title={`Airbnb Stay: ${primaryBooking.guestName} (${primaryBooking.checkIn} → ${primaryBooking.checkOut})`}
                          >
                            🌐 {primaryBooking.guestName ? primaryBooking.guestName.split(' ')[0] : 'Airbnb'}
                          </div>
                        ) : (
                          <div
                            style={{
                              background: isSelected ? 'rgba(255,255,255,0.3)' : '#0284C7',
                              color: '#FFFFFF',
                              borderRadius: '6px',
                              padding: '4px 3px',
                              fontSize: '10px',
                              fontWeight: 900,
                              textAlign: 'center',
                              boxShadow: isSelected ? 'none' : '0 2px 6px rgba(2, 132, 199, 0.35)',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              letterSpacing: '-0.2px'
                            }}
                            title={`Direct Stay: ${primaryBooking.guestName} (${primaryBooking.checkIn} → ${primaryBooking.checkOut})`}
                          >
                            🏠 {primaryBooking.guestName ? primaryBooking.guestName.split(' ')[0] : 'Direct'}
                          </div>
                        )}
                      </div>
                    ) : (
                      /* Free / Available Day */
                      <div style={{ textAlign: 'center', padding: '2px 0' }}>
                        <div style={{ fontSize: '9px', color: isSelected ? '#FFFFFF' : '#16A34A', fontWeight: 800 }}>
                          ● Free
                        </div>
                        <div style={{ fontSize: '9.5px', color: isSelected ? '#FFE4E6' : '#059669', fontWeight: 900, marginTop: '1px' }}>
                          ₹{activePropRate >= 1000 ? `${(activePropRate/1000).toFixed(activePropRate % 1000 === 0 ? 0 : 1)}k` : activePropRate}
                        </div>
                      </div>
                    )
                  ) : (
                    /* All Properties Overview Mode: Clean Aggregate Stats (Zero Mess!) */
                    hasBookings ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginTop: '2px', minWidth: 0, overflow: 'hidden' }}>
                        <div
                          style={{
                            background: isSelected ? 'rgba(255,255,255,0.25)' : (hasOnline ? '#FF385C' : '#0284C7'),
                            color: '#FFFFFF',
                            borderRadius: '5px',
                            padding: '2px 2px',
                            fontSize: '9px',
                            fontWeight: 900,
                            textAlign: 'center',
                            lineHeight: 1.1,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                        >
                          {dayBookings.length} Booked
                        </div>

                        {/* Breakdown Pills */}
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '2px', fontSize: '7.5px', fontWeight: 800 }}>
                          {hasOnline && (
                            <span style={{ color: isSelected ? '#FFFFFF' : '#E11D48' }}>
                              {onlineBookings.length} Air
                            </span>
                          )}
                          {hasOffline && (
                            <span style={{ color: isSelected ? '#FFFFFF' : '#0369A1' }}>
                              {offlineBookings.length} Dir
                            </span>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div style={{
                        fontSize: '9px',
                        color: isSelected ? '#FFFFFF' : '#16A34A',
                        fontWeight: 800,
                        textAlign: 'center',
                        padding: '4px 0'
                      }}>
                        ● All Free
                      </div>
                    )
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ─── 3. VIEW MODE 2: ROOM TIMELINE MATRIX (PMS STYLE) ─── */}
      {viewMode === 'timeline' && (
        <div style={{
          background: '#FFFFFF',
          borderRadius: '20px',
          border: '1.5px solid #E2E8F0',
          padding: '12px',
          marginBottom: '16px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.03)',
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch'
        }}>
          <div style={{ minWidth: '600px' }}>
            {/* Header: Next 7 Days */}
            <div style={{ display: 'grid', gridTemplateColumns: '160px repeat(7, 1fr)', gap: '4px', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748B' }}>Property / Room</div>
              {Array.from({ length: 7 }).map((_, i) => {
                const d = new Date(selectedDateStr);
                d.setDate(d.getDate() + i);
                const str = d.toISOString().slice(0, 10);
                return (
                  <div key={str} style={{ textAlign: 'center', fontSize: '10.5px', fontWeight: 800, color: '#0F172A' }}>
                    <div>{dayNamesShort[d.getDay()]}</div>
                    <div style={{ color: '#E11D48' }}>{d.getDate()}</div>
                  </div>
                );
              })}
            </div>

            {/* Matrix Rows: All 20 Properties */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
              {properties.map(p => {
                return (
                  <div 
                    key={p.id} 
                    style={{ 
                      display: 'grid', 
                      gridTemplateColumns: '160px repeat(7, 1fr)', 
                      gap: '4px', 
                      alignItems: 'center',
                      padding: '4px 0',
                      borderBottom: '1px solid #F8FAFC'
                    }}
                  >
                    <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {p.name}
                      <span style={{ fontSize: '10px', color: '#64748B', display: 'block', fontWeight: 600 }}>{p.code}</span>
                    </div>

                    {Array.from({ length: 7 }).map((_, i) => {
                      const d = new Date(selectedDateStr);
                      d.setDate(d.getDate() + i);
                      const str = d.toISOString().slice(0, 10);
                      const b = filteredBookings.find(bk => {
                        const match = bk.property.includes(p.name) || (p.code && bk.property.includes(p.code));
                        return match && str >= bk.checkIn && str <= bk.checkOut;
                      });

                      const isOnline = b && ((b.source || '').toLowerCase().includes('airbnb') || (b.source || '').toLowerCase().includes('online'));
                      const isBlocked = b && ((b.guestName || '').includes('Blocked') || (b.status || '').includes('Blocked'));

                      let tBg = '#F0FDF4';
                      let tBorder = '1px solid #BBF7D0';
                      let tColor = '#15803D';
                      let tText = 'Free';

                      if (isBlocked) {
                        tBg = '#F1F5F9';
                        tBorder = '1px dashed #94A3B8';
                        tColor = '#475569';
                        tText = '🔒 Block';
                      } else if (isOnline) {
                        tBg = '#FFE4E6';
                        tBorder = '1.5px solid #FF385C';
                        tColor = '#BE123C';
                        tText = b.guestName ? b.guestName.split(' ')[0] : 'Airbnb';
                      } else if (b) {
                        tBg = '#E0F2FE';
                        tBorder = '1.5px solid #0284C7';
                        tColor = '#0369A1';
                        tText = b.guestName ? b.guestName.split(' ')[0] : 'Direct';
                      }

                      return (
                        <div
                          key={str}
                          onClick={() => {
                            if (b) onSelectBooking(b);
                            else if (onNewBooking) onNewBooking();
                          }}
                          className="tactile-btn"
                          style={{
                            height: '32px',
                            borderRadius: '6px',
                            background: tBg,
                            border: tBorder,
                            color: tColor,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '9.5px',
                            fontWeight: 900,
                            cursor: 'pointer',
                            padding: '2px',
                            textAlign: 'center',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                          title={b ? `${isOnline ? '🌐 Airbnb' : '🏠 Direct'}: ${b.guestName} (${b.checkIn} → ${b.checkOut})` : 'Vacant — Click to book'}
                        >
                          {tText}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ─── 4. SELECTED DATE DETAILS & REAL-TIME STAYS FEED ─── */}
      <div style={{
        background: '#FFFFFF',
        borderRadius: '22px',
        border: '1.5px solid #E2E8F0',
        padding: '16px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        {/* Banner */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '14px',
          flexWrap: 'wrap',
          gap: '8px'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={15} color="#E11D48" />
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Schedule & Stay Operations
              </span>
            </div>
            <h3 style={{ fontSize: '16px', fontWeight: 900, color: '#0F172A', margin: '2px 0 0 0' }}>
              {new Date(selectedDateStr).toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' })}
            </h3>
          </div>

          <button
            onClick={() => onNewBooking && onNewBooking()}
            className="tactile-btn"
            style={{
              background: '#E11D48',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '12px',
              padding: '8px 14px',
              fontSize: '12px',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <PlusCircle size={15} />
            <span>New Stay</span>
          </button>
        </div>

        {/* List of Booked Stays on Selected Date */}
        {selectedDateBookings.length === 0 ? (
          <div style={{
            background: '#F8FAFC',
            borderRadius: '16px',
            padding: '28px 16px',
            textAlign: 'center',
            border: '1px dashed #CBD5E1',
            marginBottom: '16px'
          }}>
            <Sparkles size={28} color="#94A3B8" style={{ margin: '0 auto 8px auto' }} />
            <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#334155', margin: 0 }}>
              All Units Vacant & Available
            </h4>
            <p style={{ fontSize: '11.5px', color: '#64748B', margin: '4px 0 12px 0' }}>
              No check-ins or occupancy booked for this date.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
            {selectedDateBookings.map(b => {
              const isOnline = (b.source || '').toLowerCase().includes('airbnb') || (b.source || '').toLowerCase().includes('online');
              const isBlocked = (b.guestName || '').includes('Blocked') || (b.status || '').includes('Blocked');
              const propObj = properties.find(p => b.property.includes(p.name) || (p.code && b.property.includes(p.code)));

              return (
                <div
                  key={b.id}
                  onClick={() => onSelectBooking && onSelectBooking(b)}
                  className="tactile-btn"
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    border: '1.5px solid #F1F5F9',
                    borderLeft: isBlocked ? '5px solid #94A3B8' : (isOnline ? '5px solid #FF385C' : '5px solid #0284C7'),
                    padding: '12px 14px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                >
                  {/* Header Row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {propObj?.image ? (
                        <img 
                          src={propObj.image} 
                          alt={b.property} 
                          style={{ width: '32px', height: '32px', borderRadius: '8px', objectFit: 'cover' }} 
                        />
                      ) : (
                        <span style={{ fontSize: '16px' }}>🏠</span>
                      )}
                      <div>
                        <span style={{ fontSize: '13.5px', fontWeight: 900, color: '#0F172A' }}>
                          {b.property}
                        </span>
                        <div style={{ fontSize: '11px', color: '#64748B' }}>
                          {b.nights}N • {b.checkIn} → {b.checkOut}
                        </div>
                      </div>
                    </div>

                    <span style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      background: isBlocked ? '#F1F5F9' : (isOnline ? '#FFE4E6' : '#E0F2FE'),
                      color: isBlocked ? '#475569' : (isOnline ? '#BE123C' : '#0369A1'),
                      border: isBlocked ? '1px solid #CBD5E1' : (isOnline ? '1.5px solid #FF385C' : '1.5px solid #0284C7'),
                      padding: '3px 8px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <span>{isBlocked ? '🔒' : (isOnline ? '🌐' : '🏠')}</span>
                      <span>{isBlocked ? 'Blocked' : (isOnline ? 'Online — Airbnb' : 'Offline — Direct')}</span>
                    </span>
                  </div>

                  {/* Guest & Phone Row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: '#475569', marginBottom: '10px' }}>
                    <div>
                      <span style={{ fontWeight: 800, color: '#0F172A' }}>{b.guestName}</span>
                      <span style={{ marginLeft: '6px', color: '#64748B' }}>({b.phone || 'No phone'})</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {b.phone && b.phone !== '-' && (
                        <a
                          href={`tel:${b.phone}`}
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            background: '#F1F5F9',
                            color: '#0284C7',
                            padding: '3px 7px',
                            borderRadius: '6px',
                            fontSize: '10.5px',
                            fontWeight: 800,
                            textDecoration: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '3px'
                          }}
                        >
                          <Phone size={10} />
                          <span>Call</span>
                        </a>
                      )}

                      {b.lockPin && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '3px', background: '#FEF3C7', color: '#92400E', padding: '3px 7px', borderRadius: '6px', fontSize: '11px', fontWeight: 800 }}>
                          <Key size={11} />
                          <span>{b.lockPin}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Financial Summary & Tap Prompt */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '8px',
                    borderTop: '1px solid #F1F5F9',
                    fontSize: '11.5px'
                  }}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <span>Total: <b>₹{(b.amount || 0).toLocaleString()}</b></span>
                      <span>Paid: <b style={{ color: '#16A34A' }}>₹{(b.paid || 0).toLocaleString()}</b></span>
                      {b.due > 0 && <span style={{ color: '#E11D48' }}>Due: <b>₹{b.due.toLocaleString()}</b></span>}
                    </div>

                    <span style={{ color: '#E11D48', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '2px', fontSize: '11px' }}>
                      <span>Quick Actions</span>
                      <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Vacant Units Section on Selected Date */}
        {vacantProperties.length > 0 && (
          <div>
            <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', textTransform: 'uppercase', marginBottom: '8px' }}>
              Vacant Ready Units ({vacantProperties.length})
            </div>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
              gap: '6px'
            }}>
              {vacantProperties.slice(0, 6).map(p => (
                <div
                  key={p.id}
                  onClick={() => onNewBooking && onNewBooking()}
                  className="tactile-btn"
                  style={{
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '10px',
                    padding: '8px',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {p.name}
                  </div>
                  <div style={{ fontSize: '10px', color: '#16A34A', fontWeight: 700, marginTop: '2px' }}>
                    ● Available ₹{p.rate}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
