import React, { useState, useEffect } from 'react';
import { 
  INITIAL_PROPERTIES, 
  INITIAL_BOOKINGS, 
  INITIAL_STAFF, 
  INITIAL_METRICS, 
  INITIAL_WA_HUB,
  INITIAL_OD_ACCOUNTS,
  INITIAL_OD_TRANSACTIONS,
  INITIAL_EXPENSES,
  INITIAL_GROUPS,
  INITIAL_PENDING_ONLINE_BOOKINGS
} from './data/mockData';

import { HeaderHero } from './components/HeaderHero';
import { OperationsFeed } from './components/OperationsFeed';
import { CalendarView } from './components/CalendarView';
import { BookingsView } from './components/BookingsView';
import { ExpensesView } from './components/ExpensesView';
import { ODAccountsView } from './components/ODAccountsView';
import { InvestorReportsView } from './components/InvestorReportsView';
import { PropertiesView } from './components/PropertiesView';
import { WhatsAppHubView } from './components/WhatsAppHubView';
import { ProfileView } from './components/ProfileView';
import { StaffHRMSView } from './components/StaffHRMSView';
import { LoginPage } from './components/LoginPage';
import { BottomNav } from './components/BottomNav';
import { DesktopSidebar } from './components/DesktopSidebar';

import { ModalNewBooking } from './components/ModalNewBooking';
import { ModalQuickPay } from './components/ModalQuickPay';
import { ModalGuestPass } from './components/ModalGuestPass';
import { ModalBookingDetailActions } from './components/ModalBookingDetailActions';
import { ModalGroupManager } from './components/ModalGroupManager';
import { ModalOnlineBookingApproval } from './components/ModalOnlineBookingApproval';
import { ModalBookingDataStatus } from './components/ModalBookingDataStatus';
import { ModalProfileDP } from './components/ModalProfileDP';

import { 
  fetchLiveBookingsFromSupabase, 
  fetchLiveFlatsStatus,
  fetchLiveTasksFromSupabase,
  fetchLiveRoomsFromSupabase,
  fetchLiveGroupsFromSupabase,
  updateTaskStatusInSupabase,
  insertTaskToSupabase,
  updateTaskDetailsInSupabase,
  deleteTaskFromSupabase,
  saveBookingToSupabase, 
  updateBookingInSupabase, 
  recordPaymentInSupabase,
  deletePaymentFromSupabase 
} from './lib/supabase';

export function App() {
  // Authentication & Active User Profile State
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [currentUser, setCurrentUser] = useState({
    id: 'USR-PRAVEEN',
    name: 'Praveen Singh',
    email: 'praveen@uniquehavenhomestay.com',
    role: 'Owner', // 'Owner' or 'caretaker'
    assignedLocations: ['all'],
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  });

  const [activeTab, setActiveTab] = useState('home');
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [waConfig, setWaConfig] = useState(INITIAL_WA_HUB);
  const [metrics, setMetrics] = useState(INITIAL_METRICS);
  const [odAccounts, setOdAccounts] = useState(INITIAL_OD_ACCOUNTS);
  const [odTransactions, setOdTransactions] = useState(INITIAL_OD_TRANSACTIONS);
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [staffList, setStaffList] = useState(INITIAL_STAFF);
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const [pendingOnlineBookings, setPendingOnlineBookings] = useState(INITIAL_PENDING_ONLINE_BOOKINGS);

  // Modals state
  const [showNewBooking, setShowNewBooking] = useState(false);
  const [quickPayBooking, setQuickPayBooking] = useState(null);
  const [guestPassBooking, setGuestPassBooking] = useState(null);
  const [actionBooking, setActionBooking] = useState(null); // Comprehensive Modal
  const [groupManagerBooking, setGroupManagerBooking] = useState(null);
  const [showOnlineApprovals, setShowOnlineApprovals] = useState(false);
  const [showBookingDataStatus, setShowBookingDataStatus] = useState(false);
  const [showProfileDPModal, setShowProfileDPModal] = useState(false);
  const [dismissDbBanner, setDismissDbBanner] = useState(true);

  // Restore custom avatar if set in localStorage
  useEffect(() => {
    try {
      const savedAvatar = localStorage.getItem(`tuhh_custom_avatar_${currentUser.id}`);
      if (savedAvatar && savedAvatar !== currentUser.avatar) {
        setCurrentUser(prev => ({ ...prev, avatar: savedAvatar }));
      }
    } catch (e) {
      console.warn('Error reading saved avatar:', e);
    }
  }, [currentUser.id]);

  const handleUpdateAvatar = (newAvatar) => {
    setCurrentUser(prev => ({ ...prev, avatar: newAvatar }));
    try {
      localStorage.setItem(`tuhh_custom_avatar_${currentUser.id}`, newAvatar);
    } catch (e) {
      console.warn('Error saving avatar:', e);
    }
  };

  // Supabase Shared Database Live State
  const [isSupabaseLive, setIsSupabaseLive] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [staffTasks, setStaffTasks] = useState([]);

  // Load Live Bookings, Rooms & Staff Tasks from Shared Supabase Database
  const loadLiveBookings = async () => {
    setIsSyncing(true);
    try {
      const [live, liveFlats, liveTasks, liveRooms] = await Promise.all([
        fetchLiveBookingsFromSupabase(),
        fetchLiveFlatsStatus(),
        fetchLiveTasksFromSupabase('2026-11'),
        fetchLiveRoomsFromSupabase()
      ]);

      if (liveRooms && liveRooms.length > 0) {
        setProperties(liveRooms);
      }

      if (live && live.length > 0) {
        setBookings(live);
        setIsSupabaseLive(true);

        // Real Multi-Stay Groups from Supabase Bookings
        const liveGroups = fetchLiveGroupsFromSupabase(live);
        if (liveGroups && liveGroups.length > 0) {
          setGroups(liveGroups);
        }

        // Real MTD Revenue & Check-Ins from Supabase Live Bookings
        const todayStr = new Date().toISOString().slice(0, 10);
        const todayCheckInsCount = live.filter(b => b.checkIn === todayStr).length;
        const totalLiveRev = live.reduce((acc, b) => acc + (Number(b.amount) || 0), 0);
        setMetrics(prev => ({
          ...prev,
          totalRevenueMTD: totalLiveRev > 0 ? totalLiveRev : prev.totalRevenueMTD,
          todayCheckIns: todayCheckInsCount
        }));
      }

      if (liveTasks && liveTasks.length > 0) {
        setStaffTasks(liveTasks);
      }

      if (liveFlats && liveFlats.length > 0 && (!liveRooms || liveRooms.length === 0)) {
        setProperties(prev => prev.map(p => {
          const matched = liveFlats.find(f => f.room_id === p.id || f.room_id === p.code);
          if (matched) {
            return {
              ...p,
              status: matched.status === 'Booked' ? 'Occupied' : (matched.cleaning_status === 'Clean' ? 'Clean & Ready' : 'Dirty (Turnaround Due)'),
              cleaningStatus: matched.cleaning_status || p.cleaningStatus,
              issue: matched.issue || null
            };
          }
          return p;
        }));
      }
    } catch (err) {
      console.warn('Live database sync note:', err);
    } finally {
      setIsSyncing(false);
    }
  };

  // Staff Tasks Live Handlers (Powers Housekeeping & Maid Salary Recalculation!)
  const handleToggleTaskStatus = async (taskId) => {
    const t = staffTasks.find(x => x.id === taskId);
    if (!t) return;
    const nextStatus = t.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED';

    // Optimistic UI update
    setStaffTasks(prev => prev.map(item => 
      item.id === taskId ? { ...item, status: nextStatus } : item
    ));

    if (t.rawId) {
      await updateTaskStatusInSupabase(t.rawId, nextStatus);
    }
  };

  const handleCreateTask = async (taskData) => {
    const saved = await insertTaskToSupabase(taskData);
    if (saved) {
      setStaffTasks(prev => [saved, ...prev]);
    } else {
      const fallback = {
        ...taskData,
        id: `TSK-${Date.now().toString().slice(-4)}`,
        status: taskData.status || 'PENDING'
      };
      setStaffTasks(prev => [fallback, ...prev]);
    }
  };

  const handleUpdateTask = async (taskId, updates) => {
    const t = staffTasks.find(x => x.id === taskId);
    if (!t) return;

    setStaffTasks(prev => prev.map(item => 
      item.id === taskId ? { ...item, ...updates } : item
    ));

    if (t.rawId) {
      await updateTaskDetailsInSupabase(t.rawId, updates);
    }
  };

  const handleDeleteTask = async (taskId) => {
    const t = staffTasks.find(x => x.id === taskId);
    if (!t) return;

    setStaffTasks(prev => prev.filter(x => x.id !== taskId));

    if (t.rawId) {
      await deleteTaskFromSupabase(t.rawId);
    }
  };

  const handleTurnaroundTask = async (booking) => {
    const cleanerName = (booking.property || '').toLowerCase().includes('nawabi') || 
                        (booking.property || '').toLowerCase().includes('penthouse') || 
                        (booking.property || '').toLowerCase().includes('unique') 
                        ? 'Sunaina (Chinhat)' 
                        : 'Kanchan (Chinhat)';
    await handleCreateTask({
      staffName: cleanerName,
      property: booking.property,
      type: 'CLEANING',
      priority: 'NORMAL',
      date: new Date().toISOString().slice(0, 10),
      status: 'COMPLETED',
      notes: `Room Turnaround completed for ${booking.guestName || 'Guest'}`
    });
  };

  useEffect(() => {
    loadLiveBookings();
  }, []);

  // Desktop detection
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Caretaker Property Scoping
  const isCaretaker = currentUser.role === 'caretaker';
  const assignedCodes = isCaretaker 
    ? (currentUser.assignedLocations.includes('vikalpkhand')
        ? ['FLAT110', 'FLAT202', 'FLAT402', 'FLAT117', 'FLAT116', 'FLAT113', 'FLAT106']
        : ['FLAT108', 'FLAT104'])
    : null;

  const scopedProperties = assignedCodes 
    ? properties.filter(p => assignedCodes.includes(p.code))
    : properties;

  const scopedBookings = assignedCodes
    ? bookings.filter(b => scopedProperties.some(p => b.property.includes(p.code) || b.property.includes(p.name)))
    : bookings;

  // Protect restricted routes for Caretakers: ONLY 'home', 'calendar', 'profile' are allowed!
  useEffect(() => {
    if (isCaretaker) {
      const allowedTabs = ['home', 'calendar', 'profile'];
      if (!allowedTabs.includes(activeTab)) {
        setActiveTab('home');
      }
    }
  }, [activeTab, isCaretaker]);

  // Login handler
  const handleLoginSuccess = (userProfile) => {
    setCurrentUser(userProfile);
    setIsLoggedIn(true);
    setActiveTab('home');
  };

  // Logout handler
  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  // Quick Action Handler from Header Hero
  const handleQuickAction = (id) => {
    if (id === 'new-booking') {
      setShowNewBooking(true);
    } else if (id === 'multi-booking') {
      const b = scopedBookings[0] || bookings[0];
      setGroupManagerBooking(b);
    } else if (id === 'calendar') {
      setActiveTab('calendar');
    } else if (id === 'task' || id === 'hrms') {
      if (!isCaretaker) setActiveTab('staff-hrms');
    } else if (id === 'expenses') {
      if (!isCaretaker) setActiveTab('expenses');
    } else if (id === 'od-accounts' || id === 'finances') {
      if (!isCaretaker) setActiveTab('od-accounts');
    } else if (id === 'investors') {
      if (!isCaretaker) setActiveTab('investors');
    } else if (id === 'properties') {
      if (!isCaretaker) setActiveTab('properties');
    } else if (id === 'guest-pass') {
      const b = scopedBookings.find(x => x.status === 'Checked In') || scopedBookings[0];
      setGuestPassBooking(b);
    } else if (id === 'whatsapp') {
      if (!isCaretaker) setActiveTab('whatsapp-hub');
    } else if (id === 'payment') {
      const dueBooking = scopedBookings.find(x => x.due > 0) || scopedBookings[0];
      setActionBooking(dueBooking);
    }
  };

  // Add New Booking (Live syncs to Supabase so old app sees it!)
  const handleAddNewBooking = async (newB) => {
    setBookings([newB, ...bookings]);
    setMetrics(prev => ({
      ...prev,
      totalRevenueMTD: prev.totalRevenueMTD + (newB.amount || 0),
      todayCheckIns: prev.todayCheckIns + 1
    }));

    // Save directly to shared Supabase guest_register table!
    await saveBookingToSupabase(newB);

    if (newB.paid > 0) {
      const accName = newB.account || 'Firoz-OD';
      setOdAccounts(prev => prev.map(a => {
        if (a.name === accName) {
          return {
            ...a,
            currentBalance: a.currentBalance + newB.paid,
            totalInflow: a.totalInflow + newB.paid
          };
        }
        return a;
      }));

      setOdTransactions(prev => [
        {
          id: `TXN-${Math.floor(100 + Math.random() * 900)}`,
          date: new Date().toISOString().slice(0, 10),
          account: accName,
          type: 'Booking Inflow',
          amount: newB.paid,
          note: `Stay Booking: ${newB.guestName} (${newB.property})`,
          by: currentUser.name
        },
        ...prev
      ]);
    }
  };

  // Update Booking (Live syncs to Supabase!)
  const handleUpdateBooking = async (updated) => {
    setBookings(prev => prev.map(b => b.id === updated.id ? updated : b));
    if (actionBooking && actionBooking.id === updated.id) {
      setActionBooking(updated);
    }
    await updateBookingInSupabase(updated);
  };

  // Delete Booking
  const handleDeleteBooking = (bookingId) => {
    setBookings(prev => prev.filter(b => b.id !== bookingId));
    if (actionBooking && actionBooking.id === bookingId) {
      setActionBooking(null);
    }
  };

  // Add / Collect Payment from Modal (Syncs to Supabase payment_history!)
  const handleAddPaymentFromModal = async (b, amount, accName, mode, note) => {
    setBookings(prev => prev.map(item => {
      if (item.id === b.id) {
        const newPaid = item.paid + amount;
        const newDue = Math.max(0, item.due - amount);
        const updated = { ...item, paid: newPaid, due: newDue };
        if (actionBooking && actionBooking.id === item.id) {
          setActionBooking(updated);
        }
        return updated;
      }
      return item;
    }));

    // Record in live Supabase payment_history table
    await recordPaymentInSupabase(b.id, amount, mode, note);

    // Credit OD Account
    setOdAccounts(prev => prev.map(a => {
      if (a.name === accName) {
        return {
          ...a,
          currentBalance: a.currentBalance + amount,
          totalInflow: a.totalInflow + amount
        };
      }
      return a;
    }));

    // Add to OD Transactions Ledger
    setOdTransactions(prev => [
      {
        id: `TXN-${Math.floor(100 + Math.random() * 900)}`,
        date: new Date().toISOString().slice(0, 10),
        account: accName,
        type: `${mode} Settlement`,
        amount,
        note: `${note} for ${b.guestName} (${b.property})`,
        by: currentUser.name
      },
      ...prev
    ]);
  };

  // Delete / Revert Payment from Modal (Syncs to Supabase payment_history & guest_register!)
  const handleDeletePaymentFromModal = async (b, amountToDelete = null) => {
    let updatedBooking = null;

    setBookings(prev => prev.map(item => {
      if (item.id === b.id) {
        const delAmount = amountToDelete !== null ? Number(amountToDelete) : item.paid;
        const newPaid = Math.max(0, item.paid - delAmount);
        const newDue = Math.max(0, item.amount - newPaid);
        const newPaymentStatus = newPaid === 0 ? 'Unpaid' : (newDue === 0 ? 'Paid' : 'Partial');
        updatedBooking = {
          ...item,
          paid: newPaid,
          due: newDue,
          paymentStatus: newPaymentStatus,
          paymentRecords: (item.paymentRecords || []).filter((_, idx) => idx !== 0)
        };
        if (actionBooking && actionBooking.id === item.id) {
          setActionBooking(updatedBooking);
        }
        return updatedBooking;
      }
      return item;
    }));

    if (updatedBooking) {
      await updateBookingInSupabase(updatedBooking);
      await deletePaymentFromSupabase(b.id, null, updatedBooking.paid, updatedBooking.amount);
    }
  };

  // Disburse Staff Cash Advance
  const handleDisburseStaffAdvance = (adv) => {
    setStaffList(prev => prev.map(s => {
      if (s.id === adv.staffId) {
        return {
          ...s,
          advancesTaken: (s.advancesTaken || 0) + adv.amount,
          advanceHistory: [
            {
              id: `ADV-${Math.floor(100 + Math.random() * 900)}`,
              date: new Date().toISOString().slice(0, 10),
              amount: adv.amount,
              reason: adv.reason,
              account: adv.account,
              approvedBy: currentUser.name
            },
            ...(s.advanceHistory || [])
          ]
        };
      }
      return s;
    }));

    // Deduct from Target OD Account
    setOdAccounts(prev => prev.map(a => {
      if (a.name === adv.account) {
        return {
          ...a,
          currentBalance: Math.max(0, a.currentBalance - adv.amount),
          totalOutflow: a.totalOutflow + adv.amount
        };
      }
      return a;
    }));

    // Record in OD Ledger
    setOdTransactions(prev => [
      {
        id: `TXN-${Math.floor(100 + Math.random() * 900)}`,
        date: new Date().toISOString().slice(0, 10),
        account: adv.account,
        type: 'Staff Advance Outflow',
        amount: adv.amount,
        note: `Advance to ${adv.staffName}: ${adv.reason}`,
        by: currentUser.name
      },
      ...prev
    ]);

    // Record in Expenses
    setExpenses(prev => [
      {
        id: `EXP-${Math.floor(100 + Math.random() * 900)}`,
        date: new Date().toISOString().slice(0, 10),
        property: 'General Staff',
        account: adv.account,
        category: 'Staff Advance',
        amount: adv.amount,
        note: `Advance: ${adv.reason}`,
        paidTo: adv.staffName
      },
      ...prev
    ]);
  };

  // Approve Online Website Booking
  const handleApproveOnlineBooking = (reqId, confirmedBooking) => {
    setBookings([confirmedBooking, ...bookings]);
    setPendingOnlineBookings(prev => prev.filter(r => r.id !== reqId));

    setOdAccounts(prev => prev.map(a => {
      if (a.name === confirmedBooking.account) {
        return {
          ...a,
          currentBalance: a.currentBalance + confirmedBooking.paid,
          totalInflow: a.totalInflow + confirmedBooking.paid
        };
      }
      return a;
    }));

    setOdTransactions(prev => [
      {
        id: `TXN-${Math.floor(100 + Math.random() * 900)}`,
        date: new Date().toISOString().slice(0, 10),
        account: confirmedBooking.account,
        type: 'Online Inflow',
        amount: confirmedBooking.paid,
        note: `Website Approved: ${confirmedBooking.guestName}`,
        by: 'Owner Approval'
      },
      ...prev
    ]);
  };

  const handleDeclineOnlineBooking = (reqId) => {
    setPendingOnlineBookings(prev => prev.filter(r => r.id !== reqId));
  };

  const handleAddExpense = (newExp) => {
    setExpenses([newExp, ...expenses]);

    setOdAccounts(prev => prev.map(a => {
      if (a.name === newExp.account) {
        return {
          ...a,
          currentBalance: Math.max(0, a.currentBalance - newExp.amount),
          totalOutflow: a.totalOutflow + newExp.amount
        };
      }
      return a;
    }));

    setOdTransactions(prev => [
      {
        id: `TXN-${Math.floor(100 + Math.random() * 900)}`,
        date: newExp.date,
        account: newExp.account,
        type: 'Expense Outflow',
        amount: newExp.amount,
        note: `${newExp.category}: ${newExp.note} (${newExp.property})`,
        by: currentUser.name
      },
      ...prev
    ]);
  };

  const handleAddManualTransaction = (txn) => {
    setOdTransactions([txn, ...odTransactions]);

    setOdAccounts(prev => prev.map(a => {
      if (a.name === txn.account) {
        const isCredit = txn.type.includes('Deposit');
        return {
          ...a,
          currentBalance: isCredit ? (a.currentBalance + txn.amount) : Math.max(0, a.currentBalance - txn.amount),
          totalInflow: isCredit ? (a.totalInflow + txn.amount) : a.totalInflow,
          totalOutflow: !isCredit ? (a.totalOutflow + txn.amount) : a.totalOutflow
        };
      }
      return a;
    }));
  };

  const handleLinkBookingToGroup = (bookingId, groupId) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, groupId } : b));
  };

  const handleCreateGroup = (newG) => {
    setGroups([newG, ...groups]);
  };

  // If not logged in, render the clean luxury Login Page
  if (!isLoggedIn) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F8FAFC' }}>
      {/* Desktop Sidebar (visible on larger screens) */}
      {isDesktop && (
        <DesktopSidebar 
          activeTab={activeTab} 
          onSelectTab={setActiveTab} 
          pendingApprovalsCount={isCaretaker ? 0 : pendingOnlineBookings.length}
          currentUser={currentUser}
          onLogout={handleLogout}
        />
      )}

      {/* Main Content Area */}
      <main style={{
        flex: 1,
        minWidth: 0,
        maxWidth: isDesktop ? '940px' : '100%',
        margin: isDesktop ? '0 auto' : '0',
        paddingBottom: isDesktop ? '40px' : '88px',
        width: '100%'
      }}>
        {/* Shared Supabase Live Database Sync Indicator (Strictly for Owner/SuperAdmin only, and dismissable) */}
        {!isCaretaker && !dismissDbBanner && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '5px 16px',
            background: isSupabaseLive ? '#F0FDF4' : '#F8FAFC',
            borderBottom: '1px solid #DCFCE7',
            fontSize: '11px',
            fontWeight: 700
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: isSupabaseLive ? '#15803D' : '#64748B' }}>
              <span style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: isSupabaseLive ? '#16A34A' : '#94A3B8'
              }} />
              <span>
                {isSupabaseLive 
                  ? `Supabase Live Active (${bookings.length} Bookings in Sync)` 
                  : 'Connecting to Supabase Database...'}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                onClick={loadLiveBookings}
                disabled={isSyncing}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#0284C7',
                  fontSize: '11px',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                {isSyncing ? 'Syncing...' : '↻ Sync'}
              </button>
              <button
                onClick={() => setDismissDbBanner(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#94A3B8',
                  fontSize: '12px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  padding: '0 2px'
                }}
                title="Hide notification"
              >
                ✕
              </button>
            </div>
          </div>
        )}
        {/* Render Views based on activeTab */}
        {activeTab === 'home' && (
          <div>
            {/* bBash Signature Hero Top Banner with Rose Gradient */}
            <HeaderHero 
              onQuickAction={handleQuickAction}
              revenue={metrics.totalRevenueMTD}
              activeStays={scopedBookings.length}
              pendingApprovalsCount={isCaretaker ? 0 : pendingOnlineBookings.length}
              currentUser={currentUser}
              onOpenApprovals={() => setShowOnlineApprovals(true)}
              onOpenSearch={() => setActiveTab('bookings')}
              onOpenBookingDataStatus={() => setShowBookingDataStatus(true)}
              onOpenProfileDP={() => setShowProfileDPModal(true)}
              onLogout={handleLogout}
            />

            {/* Live Operations & Check-in Feed (Directly below Header with zero duplicate clutter!) */}
            <OperationsFeed 
              bookings={scopedBookings}
              properties={scopedProperties}
              onSendPass={(b) => setGuestPassBooking(b)}
              onCollectPayment={(b) => setActionBooking(b)}
              onViewBooking={(b) => setActionBooking(b)}
              onUpdateBooking={handleUpdateBooking}
              onTurnaroundCleaning={handleTurnaroundTask}
            />
          </div>
        )}

        {activeTab === 'calendar' && (
          <CalendarView 
            bookings={scopedBookings}
            properties={scopedProperties}
            onSelectBooking={(b) => setActionBooking(b)}
            onNewBooking={() => setShowNewBooking(true)}
          />
        )}

        {activeTab === 'bookings' && (
          <BookingsView 
            bookings={scopedBookings}
            onAddNew={() => setShowNewBooking(true)}
            onSelectBooking={(b) => setActionBooking(b)}
            onSendPass={(b) => setGuestPassBooking(b)}
            onCollectPayment={(b) => setActionBooking(b)}
          />
        )}

        {activeTab === 'staff-hrms' && (
          <StaffHRMSView 
            tasks={staffTasks}
            onToggleTaskStatus={handleToggleTaskStatus}
            onAddTask={handleCreateTask}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
            onReloadTasks={loadLiveBookings}
            staffList={isCaretaker ? staffList.filter(s => s.name.toLowerCase().includes(currentUser.name.toLowerCase().split(' ')[0])) : staffList}
            onUpdateStaff={setStaffList}
            onDisburseAdvance={handleDisburseStaffAdvance}
            odAccounts={odAccounts}
          />
        )}

        {/* Financial Views: Strictly for Owner/Admin */}
        {!isCaretaker && activeTab === 'expenses' && (
          <ExpensesView 
            expenses={expenses}
            properties={properties}
            onAddExpense={handleAddExpense}
          />
        )}

        {!isCaretaker && activeTab === 'od-accounts' && (
          <ODAccountsView 
            odAccounts={odAccounts}
            transactions={odTransactions}
            onAddManualTransaction={handleAddManualTransaction}
          />
        )}

        {!isCaretaker && activeTab === 'investors' && (
          <InvestorReportsView 
            properties={properties}
            bookings={bookings}
            expenses={expenses}
          />
        )}

        {activeTab === 'properties' && (
          <PropertiesView 
            properties={scopedProperties} 
            onUpdateProperty={(updated) => {
              setProperties(prev => prev.map(p => p.id === updated.id ? updated : p));
            }}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView 
            currentUser={currentUser}
            onOpenAdminSettings={() => setActiveTab('whatsapp-hub')}
            onLogout={handleLogout}
            onUpdateAvatar={handleUpdateAvatar}
          />
        )}

        {!isCaretaker && activeTab === 'whatsapp-hub' && (
          <WhatsAppHubView 
            waConfig={waConfig}
            onUpdateConfig={setWaConfig}
          />
        )}
      </main>

      {/* Mobile Floating Bottom Navigation Dock */}
      {!isDesktop && (
        <BottomNav 
          activeTab={activeTab} 
          onSelectTab={setActiveTab} 
          currentUser={currentUser}
        />
      )}

      {/* ======================================================== */}
      {/* MODALS */}
      {/* ======================================================== */}
      
      {/* 1. Comprehensive Booking Quick Actions & Khata Modal */}
      {actionBooking && (
        <ModalBookingDetailActions 
          booking={actionBooking}
          properties={scopedProperties}
          odAccounts={odAccounts}
          onClose={() => setActionBooking(null)}
          onUpdateBooking={handleUpdateBooking}
          onAddPayment={handleAddPaymentFromModal}
          onDeletePayment={handleDeletePaymentFromModal}
          onDeleteBooking={handleDeleteBooking}
          onOpenGroupManager={(b) => setGroupManagerBooking(b)}
        />
      )}

      {/* 2. 1-Click WhatsApp Booking Data Status Formatter */}
      {showBookingDataStatus && (
        <ModalBookingDataStatus 
          bookings={bookings}
          properties={properties}
          onClose={() => setShowBookingDataStatus(false)}
        />
      )}

      {/* 3. Multi-Booking Group Manager */}
      {groupManagerBooking && (
        <ModalGroupManager 
          currentBooking={groupManagerBooking}
          allBookings={bookings}
          groups={groups}
          onClose={() => setGroupManagerBooking(null)}
          onLinkBookingToGroup={handleLinkBookingToGroup}
          onCreateGroup={handleCreateGroup}
        />
      )}

      {/* 4. Online Website Bookings Approval Modal (Owner/Admin) */}
      {showOnlineApprovals && (
        <ModalOnlineBookingApproval 
          pendingBookings={pendingOnlineBookings}
          onClose={() => setShowOnlineApprovals(false)}
          onApproveBooking={handleApproveOnlineBooking}
          onDeclineBooking={handleDeclineOnlineBooking}
          currentUserRole={currentUser.role}
        />
      )}

      {/* 5. New Booking Modal */}
      {showNewBooking && (
        <ModalNewBooking 
          properties={scopedProperties}
          onClose={() => setShowNewBooking(false)}
          onSave={handleAddNewBooking}
        />
      )}

      {/* 6. Guest Pass Modal */}
      {guestPassBooking && (
        <ModalGuestPass 
          booking={guestPassBooking}
          onClose={() => setGuestPassBooking(null)}
        />
      )}

      {/* 7. Profile & DP Upload Modal */}
      {showProfileDPModal && (
        <ModalProfileDP 
          currentUser={currentUser}
          onClose={() => setShowProfileDPModal(false)}
          onUpdateAvatar={handleUpdateAvatar}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}
