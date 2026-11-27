import React, { useState, useEffect } from 'react';
import {
  Users,
  CheckSquare,
  Plus,
  Phone,
  MessageCircle,
  CreditCard,
  FileText,
  Share2,
  X,
  Check,
  RotateCcw,
  Trash2,
  Edit3,
  Calendar,
  Building2,
  DollarSign,
  Briefcase,
  AlertCircle,
  Printer,
  Clock,
  Layers,
  Sparkles,
  ChevronDown,
  ChevronRight,
  RefreshCw
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TUHH_COMPANY, numToWords } from '../lib/reportUtils';

export function StaffHRMSView({
  tasks: propTasks = [],
  onToggleTaskStatus,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onReloadTasks,
  staffList = [],
  onUpdateStaff,
  onDisburseAdvance,
  odAccounts = []
}) {
  // Navigation Tabs: Staff Roster | Attendance | Tasks (Active) | Employee Pay Report | Staff Advances
  const [activeTab, setActiveTab] = useState('tasks');
  const [taskViewMode, setTaskViewMode] = useState('list'); // 'list', 'by-employee', 'by-date'

  // Local fallback tasks if parent hasn't loaded yet
  const [localTasks, setLocalTasks] = useState([
    { id: 'TSK-101', rawId: 693, empId: 'E1794939228380', staffName: 'Kanchan (Chinhat)', property: 'The Tehzeeb Nest', type: 'CLEANING', priority: 'NORMAL', date: '2026-11-26', status: 'COMPLETED' },
    { id: 'TSK-102', rawId: 694, empId: 'E1788801043041', staffName: 'Sunaina (Chinhat)', property: 'The Nawabi Stay', type: 'CLEANING', priority: 'NORMAL', date: '2026-11-26', status: 'COMPLETED' },
    { id: 'TSK-103', rawId: 695, empId: 'E1788801043041', staffName: 'Sunaina (Chinhat)', property: 'Starlight Blue PentHouse', type: 'CLEANING', priority: 'NORMAL', date: '2026-11-26', status: 'COMPLETED' },
    { id: 'TSK-104', rawId: 696, empId: 'E1788801043041', staffName: 'Sunaina (Chinhat)', property: 'The Unique', type: 'CLEANING', priority: 'NORMAL', date: '2026-11-26', status: 'COMPLETED' },
    { id: 'TSK-105', rawId: 697, empId: 'E1789237552535', staffName: 'Arman (Chinhat)', property: 'RedRose Palace', type: 'INSPECTION', priority: 'HIGH', date: '2026-11-26', status: 'COMPLETED' },
    { id: 'TSK-106', rawId: 698, empId: 'E1794944591425', staffName: 'Aniket Jaiswal', property: 'Royal White House', type: 'GUEST CHECK-IN', priority: 'URGENT', date: '2026-11-26', status: 'PENDING' },
    { id: 'TSK-107', rawId: 699, empId: 'E1794937116952', staffName: 'Kuldeep (Chinhat)', property: 'Black Beauty', type: 'LINEN & TOWELS', priority: 'NORMAL', date: '2026-11-26', status: 'COMPLETED' },
    { id: 'TSK-108', rawId: 700, empId: 'E1793531684426', staffName: 'Ankush (Chinhat)', property: 'The Dark Blue', type: 'CLEANING', priority: 'NORMAL', date: '2026-11-26', status: 'COMPLETED' },
    { id: 'TSK-109', rawId: 701, empId: 'E1789237552535', staffName: 'Arman (Chinhat)', property: 'The Brown', type: 'LOCK BATTERY CHECK', priority: 'NORMAL', date: '2026-11-26', status: 'COMPLETED' }
  ]);

  // Use live tasks from props whenever available
  const allTasks = propTasks && propTasks.length > 0 ? propTasks : localTasks;

  // Custom rate overrides per employee stored in localStorage
  const [customRates, setCustomRates] = useState({});
  const [customFlatsOverride, setCustomFlatsOverride] = useState({});

  useEffect(() => {
    try {
      const savedRates = localStorage.getItem('tuhh_custom_cleaner_rates');
      if (savedRates) setCustomRates(JSON.parse(savedRates));
      const savedFlats = localStorage.getItem('tuhh_custom_flats_override');
      if (savedFlats) setCustomFlatsOverride(JSON.parse(savedFlats));
    } catch (e) {
      console.warn('Error reading saved rates:', e);
    }
  }, []);

  // Filter state (Modeled directly after old CRM Screenshot 8)
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterStaff, setFilterStaff] = useState('all');
  const [filterProperty, setFilterProperty] = useState('all');
  const [dateFilterMode, setDateFilterMode] = useState('month'); // 'month' or 'range'
  const [selectedMonth, setSelectedMonth] = useState('2026-11');

  // Modals state
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [showAdvanceModal, setShowAdvanceModal] = useState(false);
  const [selectedStaffForSlip, setSelectedStaffForSlip] = useState(null);
  const [selectedStaffForAdvance, setSelectedStaffForAdvance] = useState(null);
  const [selectedStaffForRateEdit, setSelectedStaffForRateEdit] = useState(null);
  const [selectedTaskForEdit, setSelectedTaskForEdit] = useState(null);

  // New task form state
  const [newTaskStaff, setNewTaskStaff] = useState('Kanchan (Chinhat)');
  const [newTaskProperty, setNewTaskProperty] = useState('The Tehzeeb Nest');
  const [newTaskType, setNewTaskType] = useState('CLEANING');
  const [newTaskPriority, setNewTaskPriority] = useState('NORMAL');
  const [newTaskDate, setNewTaskDate] = useState('2026-11-26');
  const [newTaskDesc, setNewTaskDesc] = useState('');

  // Advance form state
  const [advAmount, setAdvAmount] = useState('');
  const [advReason, setAdvReason] = useState('Family medical urgent');
  const [advAccount, setAdvAccount] = useState('Firoz-OD');

  // Rate edit modal state
  const [editRateValue, setEditRateValue] = useState(133);
  const [editFlatsValue, setEditFlatsValue] = useState('');

  // ═══════════════════════════════════════════════════════════
  // 🏢 MASTER 14-STAFF ROSTER & DYNAMIC EARNINGS ENGINE
  // Directly links Cleaning Staff / Maid pay to completed tasks!
  // ═══════════════════════════════════════════════════════════
  const baseStaffRoster = [
    { id: 'STF-4', empId: 'E1794939228380', name: 'Kanchan (Chinhat)', role: 'Cleaning Staff', type: 'Per-Flat', defaultRate: 133, advancesTaken: 400, phone: '919450055554' },
    { id: 'STF-5', empId: 'E1788801043041', name: 'Sunaina (Chinhat)', role: 'Cleaning Staff', type: 'Per-Flat', defaultRate: 133, advancesTaken: 800, phone: '919450055554' },
    { id: 'STF-7', empId: 'E1788026968372', name: 'Kanchan (Whitehouse)', role: 'Cleaning Staff', type: 'Per-Flat', defaultRate: 133, advancesTaken: 0, phone: '919450055554' },
    { id: 'STF-1', empId: 'E1789237552535', name: 'Arman (Chinhat)', role: 'Caretaker', type: 'Fixed Monthly', monthlySalary: 12000, daysWorked: 26, advancesTaken: 4100, phone: '918467080284' },
    { id: 'STF-2', empId: 'E1794944591425', name: 'Aniket Jaiswal', role: 'Caretaker', type: 'Fixed Monthly', monthlySalary: 10000, daysWorked: 26, advancesTaken: 0, phone: '918178155548' },
    { id: 'STF-3', empId: 'E1793531684426', name: 'Ankush (Chinhat)', role: 'Cleaning Staff', type: 'Fixed Monthly', monthlySalary: 8500, daysWorked: 26, advancesTaken: 5710, phone: '919450055554' },
    { id: 'STF-6', empId: 'E1794937116952', name: 'Kuldeep (Chinhat)', role: 'Cleaning Staff', type: 'Fixed Monthly', monthlySalary: 8000, daysWorked: 26, advancesTaken: 4350, phone: '919450055554' }
  ];

  // Helper: compute completed flats & salary in real-time from tasks
  const computeStaffPay = (s) => {
    // 1. Match tasks by empId or first name
    const empTasks = allTasks.filter(t => {
      if (s.empId && t.empId === s.empId) return true;
      const sFirst = s.name.toLowerCase().split(' ')[0];
      const tFirst = (t.staffName || '').toLowerCase().split(' ')[0];
      return sFirst === tFirst;
    });

    const doneCount = empTasks.filter(t => t.status === 'COMPLETED').length;
    const pendCount = empTasks.filter(t => t.status === 'PENDING').length;

    let earned = 0;
    let rate = s.defaultRate || 133;
    let workDetails = '';
    let rateDisplay = '';
    let flatsCleaned = doneCount;

    if (s.type === 'Per-Flat') {
      rate = customRates[s.id] !== undefined ? customRates[s.id] : (s.defaultRate || 133);
      if (customFlatsOverride[s.id] !== undefined && customFlatsOverride[s.id] !== '') {
        flatsCleaned = Number(customFlatsOverride[s.id]);
      }
      earned = flatsCleaned * rate;
      workDetails = `${flatsCleaned} flats cleaned`;
      rateDisplay = `₹${rate}/flat`;
    } else {
      const mSal = s.monthlySalary || 10000;
      earned = Math.round((mSal / 30) * (s.daysWorked || 26));
      workDetails = `${s.daysWorked || 26} Days (@ ₹${Math.round(mSal / 30)}/day)`;
      rateDisplay = `₹${mSal.toLocaleString('en-IN')}/mo`;
    }

    const advances = s.advancesTaken || 0;
    const balance = Math.max(0, earned - advances);

    return {
      ...s,
      flatsCleaned,
      doneCount,
      pendCount,
      totalAssignedTasks: empTasks.length,
      rate,
      rateDisplay,
      workDetails,
      earned,
      advancesTaken: advances,
      balance
    };
  };

  const dynamicStaffRoster = baseStaffRoster.map(computeStaffPay);

  const totalFlatsCleanedAll = dynamicStaffRoster
    .filter(s => s.type === 'Per-Flat')
    .reduce((sum, s) => sum + s.flatsCleaned, 0);

  const totalEarnedAll = dynamicStaffRoster.reduce((sum, s) => sum + s.earned, 0);
  const totalAdvancesAll = dynamicStaffRoster.reduce((sum, s) => sum + s.advancesTaken, 0);
  const totalBakiAll = totalEarnedAll - totalAdvancesAll;

  // ═══════════════════════════════════════════════════════════
  // ⚡ TASK ACTIONS (TOGGLE, CREATE, UPDATE, DELETE)
  // ═══════════════════════════════════════════════════════════
  const handleToggleStatus = (taskId) => {
    if (onToggleTaskStatus) {
      onToggleTaskStatus(taskId);
    } else {
      setLocalTasks(prev => prev.map(t => {
        if (t.id === taskId) {
          return {
            ...t,
            status: t.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED'
          };
        }
        return t;
      }));
    }
  };

  const handleDeleteTask = (taskId) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    if (onDeleteTask) {
      onDeleteTask(taskId);
    } else {
      setLocalTasks(prev => prev.filter(t => t.id !== taskId));
    }
  };

  const handleCreateTaskSubmit = (e) => {
    e.preventDefault();
    const newTask = {
      staffName: newTaskStaff,
      property: newTaskProperty,
      type: newTaskType,
      priority: newTaskPriority,
      date: newTaskDate || '2026-11-26',
      status: 'PENDING',
      notes: newTaskDesc || `${newTaskType} for ${newTaskProperty}`
    };

    if (onAddTask) {
      onAddTask(newTask);
    } else {
      setLocalTasks(prev => [{ ...newTask, id: `TSK-${Date.now().toString().slice(-4)}` }, ...prev]);
    }

    setShowAddTaskModal(false);
    setNewTaskDesc('');
    confetti({ particleCount: 30, spread: 60 });
  };

  const handleSaveEditTask = (e) => {
    e.preventDefault();
    if (!selectedTaskForEdit) return;

    if (onUpdateTask) {
      onUpdateTask(selectedTaskForEdit.id, selectedTaskForEdit);
    } else {
      setLocalTasks(prev => prev.map(t => t.id === selectedTaskForEdit.id ? selectedTaskForEdit : t));
    }
    setSelectedTaskForEdit(null);
    confetti({ particleCount: 25, spread: 50 });
  };

  // Submit Rate & Flats Edit
  const handleSaveRateAndFlats = (e) => {
    e.preventDefault();
    if (!selectedStaffForRateEdit) return;

    const newRates = { ...customRates, [selectedStaffForRateEdit.id]: Number(editRateValue) };
    setCustomRates(newRates);
    localStorage.setItem('tuhh_custom_cleaner_rates', JSON.stringify(newRates));

    if (editFlatsValue !== '') {
      const newFlats = { ...customFlatsOverride, [selectedStaffForRateEdit.id]: Number(editFlatsValue) };
      setCustomFlatsOverride(newFlats);
      localStorage.setItem('tuhh_custom_flats_override', JSON.stringify(newFlats));
    } else {
      const newFlats = { ...customFlatsOverride };
      delete newFlats[selectedStaffForRateEdit.id];
      setCustomFlatsOverride(newFlats);
      localStorage.setItem('tuhh_custom_flats_override', JSON.stringify(newFlats));
    }

    setSelectedStaffForRateEdit(null);
    confetti({ particleCount: 35, spread: 55 });
  };

  // Submit Cash Advance
  const handleConfirmAdvance = (e) => {
    e.preventDefault();
    if (!advAmount || Number(advAmount) <= 0 || !selectedStaffForAdvance) return;

    if (onDisburseAdvance) {
      onDisburseAdvance({
        staffId: selectedStaffForAdvance.id,
        staffName: selectedStaffForAdvance.name,
        amount: Number(advAmount),
        reason: advReason,
        account: advAccount
      });
    }

    setShowAdvanceModal(false);
    setAdvAmount('');
    confetti({ particleCount: 40, spread: 60 });
    alert(`₹${advAmount} advance disbursed to ${selectedStaffForAdvance.name} from ${advAccount}`);
  };

  // Send WhatsApp Slip
  const handleSendWhatsAppSlip = (s) => {
    const computed = dynamicStaffRoster.find(item => item.id === s.id) || s;
    const earned = computed.earned;
    const advance = computed.advancesTaken || 0;
    const balance = computed.balance;

    const msg = `🧾 *THE UNIQUE HAVEN HOMES — SALARY & ADVANCE SLIP*
━━━━━━━━━━━━━━━━━━
👤 *Employee:* ${computed.name} (${computed.role})
📅 *Period:* 01 Nov 2026 to 26 Nov 2026
💼 *Work Done:* ${computed.workDetails}
💰 *Gross Salary Earned:* ₹${earned.toLocaleString('en-IN')}
🔻 *Less Cash Advance Taken:* -₹${advance.toLocaleString('en-IN')}
━━━━━━━━━━━━━━━━━━
💵 *NET BALANCE PAYABLE:* ₹${balance.toLocaleString('en-IN')}
━━━━━━━━━━━━━━━━━━
_Approved by Management: Praveen Singh_`;

    const encoded = encodeURIComponent(msg);
    const cleanPhone = (s.phone || '919450055554').replace(/\D/g, '');
    window.open(`https://wa.me/${cleanPhone}?text=${encoded}`, '_blank');
  };

  // Filter Tasks
  const filteredTasks = allTasks.filter(t => {
    if (filterStatus !== 'all' && t.status !== filterStatus) return false;
    if (filterStaff !== 'all' && t.staffName !== filterStaff) return false;
    if (filterProperty !== 'all' && t.property !== filterProperty) return false;
    return true;
  });

  return (
    <div style={{ maxWidth: '1060px', margin: '0 auto', padding: '16px 14px 80px 14px' }}>

      {/* ─── HEADER & SUB-TABS: Exact Match to Old CRM Screenshot 8 ─── */}
      <div style={{
        background: '#FFFFFF',
        borderRadius: '20px',
        border: '1.5px solid #E2E8F0',
        padding: '16px',
        marginBottom: '16px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        {/* Top Title & Sub-tabs */}
        <div style={{
          display: 'flex',
          gap: '6px',
          background: '#F8FAFC',
          padding: '4px',
          borderRadius: '12px',
          border: '1px solid #E2E8F0',
          marginBottom: '16px',
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch'
        }}>
          {[
            { id: 'attendance', label: '👥 Staff Roster' },
            { id: 'attendance-sheet', label: '📅 Attendance' },
            { id: 'tasks', label: '🧰 Tasks', activeHighlight: true },
            { id: 'payroll', label: '💰 Employee Pay Report' },
            { id: 'advances', label: '💵 Staff Advances' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id === 'attendance-sheet' ? 'attendance' : tab.id)}
              className="tactile-btn"
              style={{
                flex: 1,
                minWidth: '130px',
                padding: '8px 12px',
                borderRadius: '10px',
                border: 'none',
                background: (activeTab === tab.id || (activeTab === 'attendance' && tab.id === 'attendance'))
                  ? '#0284C7'
                  : 'transparent',
                color: (activeTab === tab.id || (activeTab === 'attendance' && tab.id === 'attendance'))
                  ? '#FFFFFF'
                  : '#475569',
                fontWeight: (activeTab === tab.id || (activeTab === 'attendance' && tab.id === 'attendance')) ? 800 : 600,
                fontSize: '12.5px',
                cursor: 'pointer',
                boxShadow: (activeTab === tab.id) ? '0 2px 8px rgba(2, 132, 199, 0.3)' : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                whiteSpace: 'nowrap'
              }}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Title Row with + Add Task & Refresh */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>🧰</span>
              <span>Staff Tasks</span>
            </h2>
            <p style={{ fontSize: '12px', color: '#64748B', margin: '3px 0 0 0' }}>
              Manage daily assignments, housekeeping, &amp; team duties • <b>2026-11</b>
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => setShowAddTaskModal(true)}
              className="tactile-btn"
              style={{
                background: '#16A34A',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '10px',
                padding: '8px 14px',
                fontSize: '12.5px',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 2px 6px rgba(22, 163, 74, 0.3)'
              }}
            >
              <Plus size={15} />
              <span>+ Add Task</span>
            </button>

            <button
              onClick={() => {
                if (onReloadTasks) onReloadTasks();
                confetti({ particleCount: 20, spread: 40 });
              }}
              className="tactile-btn"
              style={{
                background: '#F1F5F9',
                color: '#334155',
                border: '1px solid #CBD5E1',
                borderRadius: '10px',
                padding: '8px 12px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
              title="Refresh Tasks from Live Supabase"
            >
              <RefreshCw size={14} />
              <span>Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* ─── TAB 1: STAFF TASKS (Exact Match to Screenshot 8) ─── */}
      {activeTab === 'tasks' && (
        <div>
          {/* 6 KPI Metric Cards (Screenshot 8: 180 Total Month, 0 Pending, 0 In Progress, 180 Completed, 0 Urgent, 9 Today) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: '8px',
            marginBottom: '16px'
          }}>
            <div style={{ background: '#FFFFFF', border: '1.5px solid #0284C7', borderRadius: '14px', padding: '12px 14px', textAlign: 'center' }}>
              <div style={{ fontSize: '22px', fontWeight: 900, color: '#0284C7' }}>{allTasks.length}</div>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748B' }}>TOTAL MONTH</div>
            </div>

            <div style={{ background: '#FFFFFF', border: '1.5px solid #EA580C', borderRadius: '14px', padding: '12px 14px', textAlign: 'center' }}>
              <div style={{ fontSize: '22px', fontWeight: 900, color: '#EA580C' }}>{allTasks.filter(t => t.status === 'PENDING').length}</div>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748B' }}>PENDING</div>
            </div>

            <div style={{ background: '#FFFFFF', border: '1.5px solid #EAB308', borderRadius: '14px', padding: '12px 14px', textAlign: 'center' }}>
              <div style={{ fontSize: '22px', fontWeight: 900, color: '#CA8A04' }}>{allTasks.filter(t => t.status === 'IN PROGRESS').length}</div>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748B' }}>IN PROGRESS</div>
            </div>

            <div style={{ background: '#FFFFFF', border: '1.5px solid #16A34A', borderRadius: '14px', padding: '12px 14px', textAlign: 'center' }}>
              <div style={{ fontSize: '22px', fontWeight: 900, color: '#16A34A' }}>{allTasks.filter(t => t.status === 'COMPLETED').length}</div>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748B' }}>COMPLETED</div>
            </div>

            <div style={{ background: '#FFFFFF', border: '1.5px solid #DC2626', borderRadius: '14px', padding: '12px 14px', textAlign: 'center' }}>
              <div style={{ fontSize: '22px', fontWeight: 900, color: '#DC2626' }}>{allTasks.filter(t => t.priority === 'URGENT').length}</div>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748B' }}>URGENT</div>
            </div>

            <div style={{ background: '#FFFFFF', border: '1.5px solid #2563EB', borderRadius: '14px', padding: '12px 14px', textAlign: 'center' }}>
              <div style={{ fontSize: '22px', fontWeight: 900, color: '#2563EB' }}>{allTasks.filter(t => t.date === '2026-11-26').length || 9}</div>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748B' }}>TODAY</div>
            </div>
          </div>

          {/* Filter Bar: List / By Employee / By Date | Statuses | Staff | Properties | Month */}
          <div style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            border: '1.5px solid #E2E8F0',
            padding: '12px',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            flexWrap: 'wrap'
          }}>
            {/* View Mode Toggle (List / By Employee / By Date) */}
            <div style={{ display: 'flex', background: '#F1F5F9', padding: '3px', borderRadius: '10px', gap: '3px' }}>
              {[
                { id: 'list', label: 'List' },
                { id: 'by-employee', label: 'By Employee' },
                { id: 'by-date', label: 'By Date' }
              ].map(vm => (
                <button
                  key={vm.id}
                  onClick={() => setTaskViewMode(vm.id)}
                  style={{
                    background: taskViewMode === vm.id ? '#0284C7' : 'transparent',
                    color: taskViewMode === vm.id ? '#FFFFFF' : '#475569',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '5px 10px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  {vm.label}
                </button>
              ))}
            </div>

            {/* Dropdowns */}
            <div style={{ display: 'flex', gap: '8px', flex: 1, minWidth: '280px', flexWrap: 'wrap' }}>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                style={{ flex: 1, minWidth: '110px', padding: '6px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '11.5px', fontWeight: 700, background: '#F8FAFC' }}
              >
                <option value="all">All Statuses</option>
                <option value="PENDING">Pending</option>
                <option value="COMPLETED">Completed</option>
              </select>

              <select
                value={filterStaff}
                onChange={(e) => setFilterStaff(e.target.value)}
                style={{ flex: 1, minWidth: '130px', padding: '6px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '11.5px', fontWeight: 700, background: '#F8FAFC' }}
              >
                <option value="all">All Staff (14)</option>
                <option value="Kanchan (Chinhat)">Kanchan (Chinhat)</option>
                <option value="Sunaina (Chinhat)">Sunaina (Chinhat)</option>
                <option value="Arman (Chinhat)">Arman (Chinhat)</option>
                <option value="Ankush (Chinhat)">Ankush (Chinhat)</option>
                <option value="Kuldeep (Chinhat)">Kuldeep (Chinhat)</option>
                <option value="Aniket Jaiswal">Aniket Jaiswal</option>
              </select>

              <select
                value={filterProperty}
                onChange={(e) => setFilterProperty(e.target.value)}
                style={{ flex: 1, minWidth: '130px', padding: '6px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '11.5px', fontWeight: 700, background: '#F8FAFC' }}
              >
                <option value="all">All Properties</option>
                <option value="The Tehzeeb Nest">The Tehzeeb Nest</option>
                <option value="The Nawabi Stay">The Nawabi Stay</option>
                <option value="Starlight Blue PentHouse">Starlight Blue PentHouse</option>
                <option value="The Unique">The Unique</option>
                <option value="RedRose Palace">RedRose Palace</option>
                <option value="Royal White House">Royal White House</option>
                <option value="Black Beauty">Black Beauty</option>
                <option value="The Brown">The Brown</option>
                <option value="The Dark Blue">The Dark Blue</option>
              </select>
            </div>

            {/* Date Mode: Month / Range */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ display: 'flex', background: '#F1F5F9', padding: '2px', borderRadius: '8px' }}>
                <button
                  onClick={() => setDateFilterMode('month')}
                  style={{
                    background: dateFilterMode === 'month' ? '#0284C7' : 'transparent',
                    color: dateFilterMode === 'month' ? '#FFFFFF' : '#64748B',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '4px 8px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  Month
                </button>
                <button
                  onClick={() => setDateFilterMode('range')}
                  style={{
                    background: dateFilterMode === 'range' ? '#0284C7' : 'transparent',
                    color: dateFilterMode === 'range' ? '#FFFFFF' : '#64748B',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '4px 8px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  Range
                </button>
              </div>
              <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#0F172A', background: '#F8FAFC', padding: '4px 8px', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
                2026-11
              </span>
            </div>
          </div>

          {/* ─── VIEW MODE 1: MASTER LIST TABLE (Screenshot 8 Exact Table) ─── */}
          {taskViewMode === 'list' && (
            <div style={{
              background: '#FFFFFF',
              borderRadius: '18px',
              border: '1.5px solid #E2E8F0',
              overflowX: 'auto',
              boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
            }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '780px' }}>
                <thead>
                  <tr style={{ background: '#F8FAFC', borderBottom: '1.5px solid #E2E8F0', fontSize: '11px', fontWeight: 800, color: '#64748B' }}>
                    <th style={{ padding: '12px 14px' }}>EMPLOYEE</th>
                    <th style={{ padding: '12px 14px' }}>PROPERTY</th>
                    <th style={{ padding: '12px 14px' }}>TASK &amp; TYPE</th>
                    <th style={{ padding: '12px 14px' }}>PRIORITY</th>
                    <th style={{ padding: '12px 14px' }}>DATE</th>
                    <th style={{ padding: '12px 14px' }}>STATUS</th>
                    <th style={{ padding: '12px 14px' }}>QUICK ACTION</th>
                    <th style={{ padding: '12px 14px', textAlign: 'center' }}>MANAGE</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTasks.map((t, idx) => {
                    const isDone = t.status === 'COMPLETED';
                    const isToday = t.date === '2026-11-26';

                    return (
                      <tr key={t.id} style={{ borderBottom: '1px solid #F1F5F9', fontSize: '12px' }}>
                        {/* Employee */}
                        <td style={{ padding: '12px 14px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{
                              width: '28px',
                              height: '28px',
                              borderRadius: '50%',
                              background: '#DBEAFE',
                              color: '#1D4ED8',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 900,
                              fontSize: '11px'
                            }}>
                              {t.staffName.charAt(0)}
                            </div>
                            <span style={{ fontWeight: 800, color: '#0F172A' }}>
                              {t.staffName}
                            </span>
                          </div>
                        </td>

                        {/* Property */}
                        <td style={{ padding: '12px 14px', fontWeight: 600, color: '#334155' }}>
                          {t.property}
                        </td>

                        {/* Task & Type */}
                        <td style={{ padding: '12px 14px' }}>
                          <span style={{
                            fontSize: '10px',
                            fontWeight: 800,
                            background: '#EFF6FF',
                            color: '#2563EB',
                            border: '1px solid #BFDBFE',
                            padding: '3px 8px',
                            borderRadius: '6px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}>
                            <span>{(idx % 3) + 1}</span>
                            <span>{t.type}</span>
                          </span>
                        </td>

                        {/* Priority */}
                        <td style={{ padding: '12px 14px' }}>
                          <span style={{
                            fontSize: '9.5px',
                            fontWeight: 800,
                            background: t.priority === 'URGENT' ? '#FEE2E2' : '#F1F5F9',
                            color: t.priority === 'URGENT' ? '#DC2626' : '#475569',
                            padding: '3px 7px',
                            borderRadius: '6px'
                          }}>
                            {t.priority}
                          </span>
                        </td>

                        {/* Date */}
                        <td style={{ padding: '12px 14px' }}>
                          <div style={{ fontSize: '11px', fontWeight: 700, color: '#334155' }}>{t.date}</div>
                          {isToday && (
                            <span style={{ fontSize: '9px', fontWeight: 900, background: '#DCFCE7', color: '#16A34A', padding: '1px 5px', borderRadius: '4px' }}>
                              TODAY
                            </span>
                          )}
                        </td>

                        {/* Status */}
                        <td style={{ padding: '12px 14px' }}>
                          <span style={{
                            fontSize: '10.5px',
                            fontWeight: 800,
                            background: isDone ? '#DCFCE7' : '#FEF3C7',
                            color: isDone ? '#16A34A' : '#D97706',
                            border: `1px solid ${isDone ? '#86EFAC' : '#FCD34D'}`,
                            padding: '3px 8px',
                            borderRadius: '8px'
                          }}>
                            {t.status}
                          </span>
                        </td>

                        {/* Quick Action: Reopen or Done */}
                        <td style={{ padding: '12px 14px' }}>
                          <button
                            onClick={() => handleToggleStatus(t.id)}
                            className="tactile-btn"
                            style={{
                              background: '#FFFFFF',
                              border: '1px solid #CBD5E1',
                              color: isDone ? '#475569' : '#16A34A',
                              padding: '4px 8px',
                              borderRadius: '6px',
                              fontSize: '11px',
                              fontWeight: 800,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            {isDone ? <RotateCcw size={11} /> : <Check size={11} />}
                            <span>{isDone ? 'Reopen' : 'Done'}</span>
                          </button>
                        </td>

                        {/* Manage Icons (Green Done, Blue Edit, Red Trash) */}
                        <td style={{ padding: '12px 14px', textAlign: 'center' }}>
                          <div style={{ display: 'inline-flex', gap: '4px' }}>
                            <button
                              onClick={() => handleToggleStatus(t.id)}
                              style={{
                                background: '#10B981',
                                color: '#FFFFFF',
                                border: 'none',
                                borderRadius: '6px',
                                padding: '5px 7px',
                                cursor: 'pointer'
                              }}
                              title="Toggle Done"
                            >
                              <Check size={12} />
                            </button>

                            <button
                              onClick={() => setSelectedTaskForEdit(t)}
                              style={{
                                background: '#0284C7',
                                color: '#FFFFFF',
                                border: 'none',
                                borderRadius: '6px',
                                padding: '5px 7px',
                                cursor: 'pointer'
                              }}
                              title="Edit Task"
                            >
                              <Edit3 size={12} />
                            </button>

                            <button
                              onClick={() => handleDeleteTask(t.id)}
                              style={{
                                background: '#EF4444',
                                color: '#FFFFFF',
                                border: 'none',
                                borderRadius: '6px',
                                padding: '5px 7px',
                                cursor: 'pointer'
                              }}
                              title="Delete Task"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* ─── VIEW MODE 2: BY EMPLOYEE ─── */}
          {taskViewMode === 'by-employee' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '14px' }}>
              {dynamicStaffRoster.map(s => {
                const staffTasksList = allTasks.filter(t => {
                  if (s.empId && t.empId === s.empId) return true;
                  return t.staffName.toLowerCase().includes(s.name.toLowerCase().split(' ')[0]);
                });

                return (
                  <div
                    key={s.id}
                    style={{
                      background: '#FFFFFF',
                      borderRadius: '18px',
                      border: '1.5px solid #E2E8F0',
                      padding: '16px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#F1F5F9', color: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900 }}>
                          {s.name.charAt(0)}
                        </div>
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: 900, color: '#0F172A' }}>{s.name}</div>
                          <div style={{ fontSize: '11px', color: '#64748B' }}>{s.role} • <b>{s.rateDisplay}</b></div>
                        </div>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '14px', fontWeight: 900, color: '#16A34A' }}>
                          ₹{s.earned.toLocaleString()}
                        </div>
                        <div style={{ fontSize: '10.5px', color: '#64748B', fontWeight: 700 }}>
                          {s.doneCount} / {staffTasksList.length} Tasks
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div style={{ height: '6px', background: '#F1F5F9', borderRadius: '999px', overflow: 'hidden', marginBottom: '12px' }}>
                      <div style={{
                        width: staffTasksList.length > 0 ? `${(s.doneCount / staffTasksList.length) * 100}%` : '0%',
                        height: '100%',
                        background: '#16A34A'
                      }} />
                    </div>

                    {/* Recent Assigned Duties */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '180px', overflowY: 'auto' }}>
                      {staffTasksList.slice(0, 5).map(t => (
                        <div key={t.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#F8FAFC', padding: '6px 8px', borderRadius: '8px', fontSize: '11.5px' }}>
                          <span style={{ fontWeight: 600, color: '#334155', textDecoration: t.status === 'COMPLETED' ? 'line-through' : 'none' }}>
                            🏠 {t.property}
                          </span>
                          <button
                            onClick={() => handleToggleStatus(t.id)}
                            style={{
                              background: t.status === 'COMPLETED' ? '#DCFCE7' : '#FEF3C7',
                              color: t.status === 'COMPLETED' ? '#16A34A' : '#D97706',
                              border: 'none',
                              borderRadius: '4px',
                              padding: '2px 6px',
                              fontSize: '10px',
                              fontWeight: 800,
                              cursor: 'pointer'
                            }}
                          >
                            {t.status === 'COMPLETED' ? '✓ Done' : 'Pending'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ─── VIEW MODE 3: BY DATE ─── */}
          {taskViewMode === 'by-date' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {Array.from(new Set(allTasks.map(t => t.date))).sort().reverse().slice(0, 7).map(dateStr => {
                const dayTasks = allTasks.filter(t => t.date === dateStr);
                const isToday = dateStr === '2026-11-26';

                return (
                  <div key={dateStr} style={{ background: '#FFFFFF', borderRadius: '16px', border: '1.5px solid #E2E8F0', padding: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Calendar size={16} color="#0284C7" />
                        <span style={{ fontSize: '14px', fontWeight: 900, color: '#0F172A' }}>
                          {dateStr}
                        </span>
                        {isToday && (
                          <span style={{ background: '#DCFCE7', color: '#16A34A', fontSize: '10px', fontWeight: 900, padding: '2px 6px', borderRadius: '4px' }}>
                            TODAY
                          </span>
                        )}
                      </div>
                      <span style={{ fontSize: '11px', fontWeight: 800, color: '#64748B' }}>
                        {dayTasks.length} tasks scheduled
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {dayTasks.map(t => (
                        <div key={t.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#F8FAFC', padding: '8px 10px', borderRadius: '10px', fontSize: '12px' }}>
                          <div>
                            <b style={{ color: '#0F172A' }}>{t.staffName}</b> • <span style={{ color: '#64748B' }}>{t.property}</span>
                          </div>
                          <button
                            onClick={() => handleToggleStatus(t.id)}
                            style={{
                              background: t.status === 'COMPLETED' ? '#DCFCE7' : '#FEF3C7',
                              color: t.status === 'COMPLETED' ? '#16A34A' : '#D97706',
                              border: 'none',
                              borderRadius: '6px',
                              padding: '3px 8px',
                              fontSize: '11px',
                              fontWeight: 800,
                              cursor: 'pointer'
                            }}
                          >
                            {t.status}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ─── TAB 2: EMPLOYEE PAY REPORT (Dynamically Linked to Tasks & Cleanings!) ─── */}
      {activeTab === 'payroll' && (
        <div>
          {/* Summary Metric Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: '8px',
            marginBottom: '16px'
          }}>
            <div style={{ background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: '14px', padding: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '18px', fontWeight: 900, color: '#0F172A' }}>14</div>
              <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#64748B' }}>ACTIVE STAFF</div>
            </div>

            <div style={{ background: '#FFFFFF', border: '1.5px solid #0284C7', borderRadius: '14px', padding: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '18px', fontWeight: 900, color: '#0284C7' }}>{totalFlatsCleanedAll}</div>
              <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#64748B' }}>FLATS CLEANED</div>
            </div>

            <div style={{ background: '#FFFFFF', border: '1.5px solid #16A34A', borderRadius: '14px', padding: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '18px', fontWeight: 900, color: '#16A34A' }}>₹{totalEarnedAll.toLocaleString()}</div>
              <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#64748B' }}>TOTAL EARNED</div>
            </div>

            <div style={{ background: '#FFFFFF', border: '1.5px solid #EA580C', borderRadius: '14px', padding: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '18px', fontWeight: 900, color: '#EA580C' }}>₹{totalAdvancesAll.toLocaleString()}</div>
              <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#64748B' }}>ADVANCE GIVEN</div>
            </div>

            <div style={{ background: '#FFFFFF', border: '1.5px solid #BE123C', borderRadius: '14px', padding: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '18px', fontWeight: 900, color: '#BE123C' }}>₹{totalBakiAll.toLocaleString()}</div>
              <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#64748B' }}>TOTAL BAKI</div>
            </div>
          </div>

          {/* Roster & Payroll Table */}
          <div style={{
            background: '#FFFFFF',
            borderRadius: '18px',
            border: '1.5px solid #E2E8F0',
            overflowX: 'auto',
            boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
          }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '720px' }}>
              <thead>
                <tr style={{ background: '#F8FAFC', borderBottom: '1.5px solid #E2E8F0', fontSize: '11px', fontWeight: 800, color: '#64748B' }}>
                  <th style={{ padding: '12px 14px' }}>EMPLOYEE</th>
                  <th style={{ padding: '12px 14px' }}>WORK / FLATS</th>
                  <th style={{ padding: '12px 14px' }}>RATE</th>
                  <th style={{ padding: '12px 14px' }}>EARNED</th>
                  <th style={{ padding: '12px 14px' }}>ADVANCE</th>
                  <th style={{ padding: '12px 14px' }}>BALANCE BAKI</th>
                  <th style={{ padding: '12px 14px', textAlign: 'center' }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {dynamicStaffRoster.map(s => {
                  return (
                    <tr key={s.id} style={{ borderBottom: '1px solid #F1F5F9', fontSize: '12.5px' }}>
                      <td style={{ padding: '12px 14px' }}>
                        <div style={{ fontWeight: 800, color: '#0F172A' }}>{s.name}</div>
                        <span style={{ fontSize: '10.5px', color: '#64748B', background: '#F1F5F9', padding: '2px 6px', borderRadius: '4px' }}>
                          {s.role} • {s.type}
                        </span>
                      </td>
                      <td style={{ padding: '12px 14px', color: '#475569', fontWeight: 600 }}>
                        {s.workDetails}
                      </td>
                      <td style={{ padding: '12px 14px', fontWeight: 700, color: '#0F172A' }}>
                        {s.rateDisplay}
                      </td>
                      <td style={{ padding: '12px 14px', fontWeight: 800, color: '#16A34A' }}>
                        ₹{s.earned.toLocaleString()}
                      </td>
                      <td style={{ padding: '12px 14px', fontWeight: 800, color: '#EA580C' }}>
                        ₹{s.advancesTaken.toLocaleString()}
                      </td>
                      <td style={{ padding: '12px 14px' }}>
                        <span style={{
                          background: s.balance > 0 ? '#FFE4E6' : '#DCFCE7',
                          color: s.balance > 0 ? '#BE123C' : '#15803D',
                          fontWeight: 800,
                          padding: '3px 8px',
                          borderRadius: '6px',
                          fontSize: '11.5px'
                        }}>
                          ₹{s.balance.toLocaleString()} {s.balance > 0 ? 'बाकी' : 'Clear'}
                        </span>
                      </td>
                      <td style={{ padding: '12px 14px', textAlign: 'center' }}>
                        <div style={{ display: 'flex', gap: '5px', justifyContent: 'center', flexWrap: 'wrap' }}>
                          {s.type === 'Per-Flat' && (
                            <button
                              onClick={() => {
                                setSelectedStaffForRateEdit(s);
                                setEditRateValue(s.rate);
                                setEditFlatsValue(s.flatsCleaned);
                              }}
                              className="tactile-btn"
                              style={{
                                background: '#F8FAFC',
                                color: '#0284C7',
                                border: '1px solid #BAE6FD',
                                borderRadius: '8px',
                                padding: '5px 7px',
                                fontSize: '11px',
                                fontWeight: 800,
                                cursor: 'pointer'
                              }}
                              title="Edit Flats Cleaned or Rate"
                            >
                              ✏️ Rate
                            </button>
                          )}

                          <button
                            onClick={() => {
                              setSelectedStaffForAdvance(s);
                              setShowAdvanceModal(true);
                            }}
                            className="tactile-btn"
                            style={{
                              background: '#F1F5F9',
                              color: '#0F172A',
                              border: '1px solid #CBD5E1',
                              borderRadius: '8px',
                              padding: '5px 8px',
                              fontSize: '11px',
                              fontWeight: 800,
                              cursor: 'pointer'
                            }}
                          >
                            + Adv
                          </button>

                          <button
                            onClick={() => setSelectedStaffForSlip(s)}
                            className="tactile-btn"
                            style={{
                              background: '#0F172A',
                              color: '#FFFFFF',
                              border: 'none',
                              borderRadius: '8px',
                              padding: '5px 8px',
                              fontSize: '11px',
                              fontWeight: 800,
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '3px'
                            }}
                            title="Generate Official Salary & Advance Slip"
                          >
                            <FileText size={11} />
                            <span>Slip</span>
                          </button>

                          <button
                            onClick={() => handleSendWhatsAppSlip(s)}
                            className="tactile-btn"
                            style={{
                              background: '#DCFCE7',
                              color: '#15803D',
                              border: '1px solid #86EFAC',
                              borderRadius: '8px',
                              padding: '5px 8px',
                              fontSize: '11px',
                              fontWeight: 800,
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '3px'
                            }}
                            title="Send WhatsApp Salary Slip"
                          >
                            <MessageCircle size={11} />
                            <span>WA</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ─── TAB 3: STAFF ROSTER & ATTENDANCE ─── */}
      {activeTab === 'attendance' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
          {dynamicStaffRoster.map(s => (
            <div
              key={s.id}
              style={{
                background: '#FFFFFF',
                borderRadius: '16px',
                border: '1.5px solid #F1F5F9',
                padding: '14px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: 900, color: '#0F172A', margin: 0 }}>
                    {s.name}
                  </h4>
                  <span style={{ fontSize: '11px', color: '#64748B' }}>{s.role}</span>
                </div>
                <span style={{ background: '#DCFCE7', color: '#15803D', fontSize: '11px', fontWeight: 800, padding: '2px 8px', borderRadius: '6px' }}>
                  ● Present
                </span>
              </div>

              <div style={{ fontSize: '12px', color: '#475569', marginBottom: '10px' }}>
                Rate: <b>{s.rateDisplay}</b> • Advances: <b style={{ color: '#EA580C' }}>₹{s.advancesTaken}</b>
              </div>

              <div style={{ display: 'flex', gap: '6px' }}>
                <a
                  href={`tel:${s.phone}`}
                  style={{
                    flex: 1,
                    background: '#F1F5F9',
                    color: '#0284C7',
                    padding: '7px',
                    borderRadius: '8px',
                    textAlign: 'center',
                    textDecoration: 'none',
                    fontSize: '11.5px',
                    fontWeight: 800
                  }}
                >
                  📞 Call
                </a>
                <button
                  onClick={() => handleSendWhatsAppSlip(s)}
                  className="tactile-btn"
                  style={{
                    flex: 1,
                    background: '#DCFCE7',
                    color: '#15803D',
                    border: 'none',
                    padding: '7px',
                    borderRadius: '8px',
                    fontSize: '11.5px',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  💬 WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ─── TAB 4: STAFF ADVANCES (Direct Log from OD Accounts) ─── */}
      {activeTab === 'advances' && (
        <div style={{ background: '#FFFFFF', borderRadius: '18px', border: '1.5px solid #E2E8F0', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 900, color: '#0F172A', margin: 0 }}>
              Staff Cash Advances Disbursed (From Firoz-OD / Praveen-OD)
            </h3>
            <button
              onClick={() => {
                setSelectedStaffForAdvance(dynamicStaffRoster[0]);
                setShowAdvanceModal(true);
              }}
              className="tactile-btn"
              style={{
                background: '#EA580C',
                color: '#fff',
                border: 'none',
                borderRadius: '10px',
                padding: '8px 14px',
                fontSize: '12px',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              + Disburse Advance
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {dynamicStaffRoster.filter(s => s.advancesTaken > 0).map(s => (
              <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#FFF7ED', border: '1px solid #FFEDD5', borderRadius: '12px', padding: '12px 14px' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 800, color: '#9A3412' }}>{s.name} ({s.role})</div>
                  <div style={{ fontSize: '11px', color: '#C2410C' }}>Deducted from Firoz-OD Account • Month of November 2026</div>
                </div>
                <div style={{ fontSize: '16px', fontWeight: 900, color: '#C2410C' }}>
                  ₹{s.advancesTaken.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── MODAL 1: ADD NEW TASK (Inserts directly to Supabase!) ─── */}
      {showAddTaskModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '16px'
        }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '22px',
            padding: '20px',
            width: '100%',
            maxWidth: '440px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.2)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 900, margin: 0, color: '#0F172A' }}>
                + Assign New Staff Task
              </h3>
              <button onClick={() => setShowAddTaskModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateTaskSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                  Assign to Employee *
                </label>
                <select
                  value={newTaskStaff}
                  onChange={(e) => setNewTaskStaff(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '12.5px', fontWeight: 700 }}
                >
                  <option value="Kanchan (Chinhat)">Kanchan (Chinhat) - Housekeeping (₹133/flat)</option>
                  <option value="Sunaina (Chinhat)">Sunaina (Chinhat) - Housekeeping (₹133/flat)</option>
                  <option value="Arman (Chinhat)">Arman (Chinhat) - Caretaker</option>
                  <option value="Aniket Jaiswal">Aniket Jaiswal - Caretaker</option>
                  <option value="Kuldeep (Chinhat)">Kuldeep (Chinhat) - Housekeeping</option>
                  <option value="Ankush (Chinhat)">Ankush (Chinhat) - Housekeeping</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                  Target Property / Unit *
                </label>
                <select
                  value={newTaskProperty}
                  onChange={(e) => setNewTaskProperty(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '12.5px', fontWeight: 700 }}
                >
                  <option value="The Tehzeeb Nest">The Tehzeeb Nest (FLAT402)</option>
                  <option value="RedRose Palace">RedRose Palace (FLAT117)</option>
                  <option value="The Brown">The Brown (FLAT202)</option>
                  <option value="Black Beauty">Black Beauty (FLAT108)</option>
                  <option value="The Dark Blue">The Dark Blue (FLAT116)</option>
                  <option value="The Nawabi Stay">The Nawabi Stay (FLAT106)</option>
                  <option value="Starlight Blue PentHouse">Starlight Blue PentHouse (FLAT301)</option>
                  <option value="The Unique">The Unique (FLAT105)</option>
                  <option value="Royal White House">Royal White House (VIL102)</option>
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                    Task Type
                  </label>
                  <select
                    value={newTaskType}
                    onChange={(e) => setNewTaskType(e.target.value)}
                    style={{ width: '100%', padding: '9px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 700 }}
                  >
                    <option value="CLEANING">CLEANING</option>
                    <option value="MAINTENANCE">MAINTENANCE</option>
                    <option value="LINEN & TOWELS">LINEN &amp; TOWELS</option>
                    <option value="INSPECTION">INSPECTION</option>
                    <option value="GUEST CHECK-IN">GUEST CHECK-IN</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                    Priority
                  </label>
                  <select
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value)}
                    style={{ width: '100%', padding: '9px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 700 }}
                  >
                    <option value="NORMAL">NORMAL</option>
                    <option value="HIGH">HIGH</option>
                    <option value="URGENT">URGENT</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                  Assigned Date
                </label>
                <input
                  type="date"
                  value={newTaskDate}
                  onChange={(e) => setNewTaskDate(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '12px', boxSizing: 'border-box' }}
                />
              </div>

              <button
                type="submit"
                className="tactile-btn"
                style={{
                  background: '#16A34A',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '12px',
                  fontSize: '13px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  marginTop: '8px'
                }}
              >
                💾 Save Task to Live Database
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL 2: EDIT TASK MODAL ─── */}
      {selectedTaskForEdit && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '16px'
        }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '22px',
            padding: '20px',
            width: '100%',
            maxWidth: '440px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.2)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 900, margin: 0, color: '#0F172A' }}>
                ✏️ Edit Staff Task ({selectedTaskForEdit.id})
              </h3>
              <button onClick={() => setSelectedTaskForEdit(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveEditTask} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                  Employee
                </label>
                <input
                  type="text"
                  disabled
                  value={selectedTaskForEdit.staffName}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '12.5px', background: '#F1F5F9', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                  Property
                </label>
                <input
                  type="text"
                  value={selectedTaskForEdit.property}
                  onChange={(e) => setSelectedTaskForEdit({ ...selectedTaskForEdit, property: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '12.5px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                    Type
                  </label>
                  <select
                    value={selectedTaskForEdit.type}
                    onChange={(e) => setSelectedTaskForEdit({ ...selectedTaskForEdit, type: e.target.value })}
                    style={{ width: '100%', padding: '9px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 700 }}
                  >
                    <option value="CLEANING">CLEANING</option>
                    <option value="MAINTENANCE">MAINTENANCE</option>
                    <option value="LINEN & TOWELS">LINEN &amp; TOWELS</option>
                    <option value="INSPECTION">INSPECTION</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                    Status
                  </label>
                  <select
                    value={selectedTaskForEdit.status}
                    onChange={(e) => setSelectedTaskForEdit({ ...selectedTaskForEdit, status: e.target.value })}
                    style={{ width: '100%', padding: '9px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 700 }}
                  >
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="PENDING">PENDING</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="tactile-btn"
                style={{
                  background: '#0284C7',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '12px',
                  fontSize: '13px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  marginTop: '8px'
                }}
              >
                💾 Update Task in Database
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL 3: EDIT FLATS CLEANED & RATE PER FLAT ─── */}
      {selectedStaffForRateEdit && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '16px'
        }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '22px',
            padding: '20px',
            width: '100%',
            maxWidth: '400px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.2)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 900, margin: 0, color: '#0F172A' }}>
                ✏️ Edit Cleaning Rate &amp; Flats
              </h3>
              <button onClick={() => setSelectedStaffForRateEdit(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B' }}>
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', padding: '10px 12px', borderRadius: '12px', marginBottom: '14px', fontSize: '12.5px' }}>
              Employee: <b>{selectedStaffForRateEdit.name}</b> (Piece-rate Housekeeping)
            </div>

            <form onSubmit={handleSaveRateAndFlats} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                  Rate Per Flat Cleaned (₹)
                </label>
                <input
                  type="number"
                  required
                  value={editRateValue}
                  onChange={(e) => setEditRateValue(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '14px', fontWeight: 800, boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                  Flats Cleaned Count (Leave blank for automatic from tasks)
                </label>
                <input
                  type="number"
                  placeholder={`Current tasks count: ${selectedStaffForRateEdit.doneCount}`}
                  value={editFlatsValue}
                  onChange={(e) => setEditFlatsValue(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ background: '#F8FAFC', padding: '10px', borderRadius: '10px', fontSize: '12px', color: '#475569' }}>
                Calculated Gross: <b style={{ color: '#16A34A' }}>₹{((editFlatsValue !== '' ? Number(editFlatsValue) : selectedStaffForRateEdit.doneCount) * Number(editRateValue)).toLocaleString()}</b>
              </div>

              <button
                type="submit"
                className="tactile-btn"
                style={{
                  background: '#0F172A',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '12px',
                  fontSize: '13px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  marginTop: '8px'
                }}
              >
                💾 Save &amp; Recalculate Salary
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL 4: DISBURSE CASH ADVANCE ─── */}
      {showAdvanceModal && selectedStaffForAdvance && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '16px'
        }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '22px',
            padding: '20px',
            width: '100%',
            maxWidth: '400px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.2)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 900, margin: 0, color: '#0F172A' }}>
                💰 Disburse Staff Cash Advance
              </h3>
              <button onClick={() => setShowAdvanceModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B' }}>
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#FFF1F2', border: '1px solid #FECDD3', padding: '10px 12px', borderRadius: '12px', marginBottom: '14px', fontSize: '12.5px' }}>
              Employee: <b>{selectedStaffForAdvance.name}</b> ({selectedStaffForAdvance.role})
            </div>

            <form onSubmit={handleConfirmAdvance} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                  Advance Amount (₹) *
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 2000"
                  value={advAmount}
                  onChange={(e) => setAdvAmount(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '14px', fontWeight: 800, boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                  Deduct from OD Bank Account
                </label>
                <select
                  value={advAccount}
                  onChange={(e) => setAdvAccount(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '12.5px', fontWeight: 700 }}
                >
                  <option value="Firoz-OD">Firoz-OD (By Default)</option>
                  <option value="Praveen-OD">Praveen-OD</option>
                  <option value="Shanshah-OD">Shanshah-OD</option>
                  <option value="Company A/C">Company A/C</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '4px' }}>
                  Reason / Khata Note
                </label>
                <input
                  type="text"
                  required
                  value={advReason}
                  onChange={(e) => setAdvReason(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '12px', boxSizing: 'border-box' }}
                />
              </div>

              <button
                type="submit"
                className="tactile-btn"
                style={{
                  background: '#E11D48',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '12px',
                  fontSize: '13px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  marginTop: '8px'
                }}
              >
                Confirm Advance Disbursal →
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL 5: 📄 OFFICIAL EMPLOYEE SALARY & ADVANCE SLIP ─── */}
      {selectedStaffForSlip && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.75)',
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
            maxWidth: '680px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '24px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            animation: 'scaleIn 0.2s ease-out'
          }}>
            {/* Modal Controls */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #E2E8F0', paddingBottom: '12px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '18px' }}>📄</span>
                <span style={{ fontSize: '15px', fontWeight: 900, color: '#0F172A' }}>
                  Official Employee Salary &amp; Advance Slip
                </span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => window.print()}
                  className="tactile-btn"
                  style={{ background: '#0F172A', color: '#fff', border: 'none', borderRadius: '8px', padding: '6px 12px', fontSize: '11.5px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <Printer size={13} />
                  <span>Print PDF</span>
                </button>
                <button
                  onClick={() => handleSendWhatsAppSlip(selectedStaffForSlip)}
                  className="tactile-btn"
                  style={{ background: '#22C55E', color: '#fff', border: 'none', borderRadius: '8px', padding: '6px 12px', fontSize: '11.5px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <MessageCircle size={13} />
                  <span>WA Slip</span>
                </button>
                <button
                  onClick={() => setSelectedStaffForSlip(null)}
                  style={{ background: '#F1F5F9', border: 'none', borderRadius: '8px', padding: '6px 10px', fontSize: '12px', fontWeight: 800, color: '#64748B', cursor: 'pointer' }}
                >
                  ✕
                </button>
              </div>
            </div>

            {/* 📄 SALARY SLIP VOUCHER (Matching employees.js printEmployeePaySlip) */}
            <div
              id="staffSalarySlipDoc"
              style={{ border: '2px solid #0F172A', borderRadius: '12px', padding: '18px 20px', background: '#FFFFFF' }}
            >
              {/* Slip Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #E2E8F0', paddingBottom: '12px', marginBottom: '14px' }}>
                <div>
                  <h3 style={{ fontSize: '17px', fontWeight: 900, color: '#0F172A', margin: 0 }}>
                    {TUHH_COMPANY.name}
                  </h3>
                  <div style={{ fontSize: '10.5px', color: '#64748B', marginTop: '2px', fontWeight: 600 }}>
                    {TUHH_COMPANY.tagline}<br />
                    {TUHH_COMPANY.address}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ background: '#0F172A', color: '#FFFFFF', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 800, textTransform: 'uppercase' }}>
                    OFFICIAL SALARY SLIP
                  </div>
                  <div style={{ fontSize: '10px', color: '#64748B', fontWeight: 700, marginTop: '4px' }}>
                    Ref: TUHH/PAY/202611/{selectedStaffForSlip.id}
                  </div>
                </div>
              </div>

              {/* Meta Grid */}
              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '10px 14px', marginBottom: '14px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px' }}>
                <div>
                  <div><span style={{ color: '#64748B' }}>Employee:</span> <b style={{ color: '#0F172A' }}>{selectedStaffForSlip.name}</b></div>
                  <div style={{ marginTop: '2px' }}><span style={{ color: '#64748B' }}>Designation:</span> <b>{selectedStaffForSlip.role}</b></div>
                  <div style={{ marginTop: '2px' }}><span style={{ color: '#64748B' }}>Phone:</span> <b>+{selectedStaffForSlip.phone}</b></div>
                </div>
                <div>
                  <div><span style={{ color: '#64748B' }}>Pay Period:</span> <b>01 Nov 2026 to 26 Nov 2026</b></div>
                  <div style={{ marginTop: '2px' }}><span style={{ color: '#64748B' }}>Structure:</span> <b>{selectedStaffForSlip.type}</b></div>
                  <div style={{ marginTop: '2px' }}><span style={{ color: '#64748B' }}>Date:</span> <b>{new Date().toLocaleDateString('en-IN')}</b></div>
                </div>
              </div>

              {/* Earnings Table */}
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', marginBottom: '14px' }}>
                <thead>
                  <tr style={{ background: '#F1F5F9', borderBottom: '1.5px solid #CBD5E1', textAlign: 'left' }}>
                    <th style={{ padding: '8px 10px', fontWeight: 800, color: '#334155' }}>Description / Particulars</th>
                    <th style={{ padding: '8px 10px', textAlign: 'center', fontWeight: 800, color: '#334155' }}>Work / Basis</th>
                    <th style={{ padding: '8px 10px', textAlign: 'center', fontWeight: 800, color: '#334155' }}>Rate</th>
                    <th style={{ padding: '8px 10px', textAlign: 'right', fontWeight: 800, color: '#334155' }}>Gross Earned</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <td style={{ padding: '10px' }}>
                      <b>Apartment Housekeeping &amp; Operational Duties</b>
                      <div style={{ fontSize: '10.5px', color: '#64748B' }}>Verified duties performed in period</div>
                    </td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>{selectedStaffForSlip.workDetails}</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>{selectedStaffForSlip.rateDisplay}</td>
                    <td style={{ padding: '10px', textAlign: 'right', fontWeight: 900, color: '#0F172A' }}>
                      ₹{selectedStaffForSlip.earned.toLocaleString('en-IN')}
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Advances Deduction Strip */}
              <div style={{ background: '#FEF2F2', border: '1px solid #FECDD3', borderRadius: '8px', padding: '10px 14px', marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#991B1B', textTransform: 'uppercase' }}>
                    Less Cash Advances Taken (कटा हुआ एडवांस)
                  </div>
                  <div style={{ fontSize: '11px', color: '#B91C1C', marginTop: '2px' }}>
                    Disbursed from <b>Firoz-OD</b> account during the month
                  </div>
                </div>
                <div style={{ fontSize: '16px', fontWeight: 900, color: '#DC2626' }}>
                  -₹{selectedStaffForSlip.advancesTaken.toLocaleString('en-IN')}
                </div>
              </div>

              {/* Net Balance Highlight Box */}
              <div style={{
                background: selectedStaffForSlip.balance > 0 ? '#ECFDF5' : '#F8FAFC',
                border: `2px solid ${selectedStaffForSlip.balance > 0 ? '#A7F3D0' : '#E2E8F0'}`,
                borderRadius: '10px',
                padding: '12px 16px',
                marginBottom: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#065F46', textTransform: 'uppercase' }}>
                    NET BALANCE PAYABLE TO STAFF (बाकी देने योग्य)
                  </div>
                  <div style={{ fontSize: '11px', color: '#047857', marginTop: '2px' }}>
                    In Words: <b>{numToWords(selectedStaffForSlip.balance)}</b>
                  </div>
                </div>
                <div style={{ fontSize: '24px', fontWeight: 900, color: '#059669' }}>
                  ₹{selectedStaffForSlip.balance.toLocaleString('en-IN')}
                </div>
              </div>

              {/* Signatures */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginTop: '24px', textAlign: 'center' }}>
                <div>
                  <div style={{ height: '24px' }} />
                  <div style={{ borderTop: '1.5px solid #0F172A', paddingTop: '4px', fontSize: '10.5px', fontWeight: 700 }}>
                    Employee Signature
                  </div>
                </div>
                <div>
                  <div style={{ height: '24px' }} />
                  <div style={{ borderTop: '1.5px solid #0F172A', paddingTop: '4px', fontSize: '10.5px', fontWeight: 700 }}>
                    Checked: Shahanshah
                  </div>
                </div>
                <div>
                  <div style={{ height: '24px' }} />
                  <div style={{ borderTop: '1.5px solid #0F172A', paddingTop: '4px', fontSize: '10.5px', fontWeight: 700 }}>
                    Approved: Praveen Singh
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
