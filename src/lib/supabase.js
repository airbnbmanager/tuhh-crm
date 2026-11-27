// ─────────────────────────────────────────────────────────────
// TUHH Live Supabase Client & Real-time Two-Way Sync Engine
// Connects the new luxury React app to the shared database
// ─────────────────────────────────────────────────────────────

import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = "https://vxxmigdzimnrbbmkjzoa.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_ZgssvBczAg9TPv4ihN8IfQ_FPcEnq1F";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Real Curated Airbnb Photos for all 20 units directly from TUHH Showcase CMS
export const PROPERTY_REAL_IMAGES = {
  'LUL-101': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1798067011361845302/original/230e0bec-09da-4aa3-bdeb-952ffaf16a95.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'GOM-201': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1655969170448425308/original/3a24b7e0-b326-4061-8762-5b19ca4aa009.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'GOM-302': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1679190202218939181/original/e7e05026-ef33-4d97-bc0c-67d6511ec019.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'GOM-102': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1676840617430941240/original/326ef6d2-fcf2-4f91-816a-324b20f17c90.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'GOM-101': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1654261872286835347/original/01091d14-4426-434f-813d-879e7644601a.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'GOM-202': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1660898784168880636/original/607ac848-e36e-467b-b476-36d273fff7a3.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'GOM-301': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1679155811558485410/original/449695a8-7535-445c-8d6d-c2d521b559cb.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'GOM-401': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1723434530455939144/original/8dfc31d8-eaf8-4e6f-b904-479c7470e41b.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'GOM-501': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1718385679817913835/original/8b8fa9c5-732e-464f-8542-b4f122bae158.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'GOM-502': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1753628051023751271/original/faa49950-297e-4f8f-a0bb-77d588076736.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'Flat 402': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1814548211970648885/original/58465c71-9bc8-49a9-8ab9-51c98f663392.png?im_w=720&width=720&quality=70&auto=webp',
  'GOM-402': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1814548211970648885/original/58465c71-9bc8-49a9-8ab9-51c98f663392.png?im_w=720&width=720&quality=70&auto=webp',
  'VIL-101': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1721732716374002170/original/0439ab5c-25e2-4ae8-aa07-a48dd516d41f.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'VIL-102': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1718315215180636685/original/337e80df-7720-48c6-8066-95390e6dcabd.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'VIL-103': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1592729438969718723/original/d23c4f29-1df9-4eac-adbe-c5b2c4b293b2.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'VIL-104': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1593461780265937816/original/8c02a328-fdc2-487f-bba7-2acc4abb3a76.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'VIL-105': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1592729918855637425/original/f9826cd1-b559-468f-bc68-754a745af7a2.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'VIL-106': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1739254108962193705/original/835271f3-f1dc-45e9-a9d7-c6f725fdaa0d.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'VIL-107': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1727830063287100082/original/5b61ab54-ed1d-4610-90b7-91a9ae4390a3.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'VIL-108': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1756799939825259443/original/cf33ca9f-2804-443e-a37c-9518c596c502.jpeg?im_w=720&width=720&quality=70&auto=webp',
  'LUL-402': 'https://a0.muscache.com/im/pictures/hosting/Hosting-1606514664948608755/original/2af43354-2ddd-4517-bc22-eabe3918c757.jpeg?im_w=720&width=720&quality=70&auto=webp'
};

// Room ID to Display Name Dictionary (Matches both old and new app across all 20 units)
export const ROOM_DICTIONARY = {
  'GOM-101': { name: 'RedRose Palace', code: 'FLAT117', floor: '1st Floor', area: 'Vikalp Khand, Gomti Nagar', rate: 5200 },
  'GOM-102': { name: 'Black Beauty', code: 'FLAT108', floor: 'Ground Floor', area: 'Vikalp Khand, Gomti Nagar', rate: 5200 },
  'GOM-201': { name: 'The Dark Blue', code: 'FLAT116', floor: '2nd Floor', area: 'Vikalp Khand, Gomti Nagar', rate: 5200 },
  'GOM-202': { name: 'The Brown', code: 'FLAT202', floor: '2nd Floor', area: 'Vikalp Khand, Gomti Nagar', rate: 6000 },
  'GOM-301': { name: 'The Light Green', code: 'FLAT106', floor: '3rd Floor', area: 'Vikalp Khand, Gomti Nagar', rate: 5200 },
  'GOM-302': { name: 'The Unique', code: 'FLAT113', floor: '2nd Floor', area: 'Vikalp Khand, Gomti Nagar', rate: 6300 },
  'GOM-401': { name: 'The Nawabi Stay', code: 'FLAT401', floor: '4th Floor', area: 'Vikalp Khand, Gomti Nagar', rate: 5200 },
  'GOM-402': { name: 'The Tehzeeb Nest', code: 'FLAT402', floor: '4th Floor', area: 'Vikalp Khand, Gomti Nagar', rate: 5200 },
  'Flat 402': { name: 'The Tehzeeb Nest', code: 'FLAT402', floor: '4th Floor', area: 'Vikalp Khand, Gomti Nagar', rate: 5200 },
  'GOM-501': { name: 'Starlight Blue PentHouse', code: 'FLAT501', floor: '5th Floor Penthouse', area: 'Vikalp Khand, Gomti Nagar', rate: 6900 },
  'GOM-502': { name: 'Starlight Penthouse Suite 2', code: 'FLAT502', floor: '5th Floor Penthouse', area: 'Vikalp Khand, Gomti Nagar', rate: 6900 },

  'VIL-101': { name: 'Gomti Grand Villa', code: 'FLAT110', floor: 'Ground + 1st', area: 'Near Lulu Mall & Shaheed Path', rate: 9200 },
  'VIL-102': { name: 'Royal White House', code: 'VIL102', floor: 'Grand Palace Villa', area: 'Near Lulu Mall & Shaheed Path', rate: 13800 },
  'VIL-103': { name: 'The Pink House', code: 'VIL103', floor: '5BR Duplex Villa', area: 'Vishesh Khand, Gomti Nagar', rate: 10350 },
  'VIL-104': { name: 'The Green House', code: 'FLAT104', floor: '3BHK 1st Floor', area: 'Vishesh Khand, Gomti Nagar', rate: 6300 },
  'VIL-105': { name: 'The Yellow House', code: 'VIL105', floor: '3BHK Ground Floor', area: 'Vishesh Khand, Gomti Nagar', rate: 6300 },
  'VIL-106': { name: 'Green Forest', code: 'VIL106', floor: '3BHK 2nd Floor', area: 'Near Lulu Mall & Shaheed Path', rate: 5200 },
  'VIL-107': { name: 'The Velvet House', code: 'VIL107', floor: '3BHK 1st Floor', area: 'Near Lulu Mall & Shaheed Path', rate: 5200 },
  'VIL-108': { name: 'Pink Paradise', code: 'VIL108', floor: '3BHK 3rd Floor', area: 'Near Lulu Mall & Shaheed Path', rate: 5200 },

  'LUL-101': { name: 'The Luxe Haven', code: 'LUL101', floor: '1BHK Luxury Flat', area: 'Near Lulu Mall & Medanta', rate: 2650 },
  'LUL-402': { name: 'Celebrity Garden', code: 'LUL402', floor: '5-Bed Grand Homestay', area: 'Sushant Golf City', rate: 11500 }
};

export function getRoomDisplayName(roomId) {
  const match = ROOM_DICTIONARY[roomId];
  if (match) return `${match.name} (${match.code})`;
  return roomId || 'Homestay Unit';
}

export function getRoomIdFromProperty(propString = '') {
  for (const [rid, info] of Object.entries(ROOM_DICTIONARY)) {
    if (propString.includes(info.code) || propString.includes(info.name) || propString.includes(rid)) {
      return rid;
    }
  }
  return 'GOM-202'; // default fallback
}

// Convert Supabase row into our rich React CRM Model
export function mapSupabaseToBooking(row, paidMap = {}) {
  const checkIn = row.check_in || '2026-11-26';
  const checkOut = row.check_out || '2026-11-27';
  
  // Calculate duration
  const d1 = new Date(checkIn);
  const d2 = new Date(checkOut);
  const diffTime = Math.abs(d2 - d1);
  const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24))) || 1;

  const totalAmount = Number(row.total_amount || 0);
  let paid = paidMap[row.booking_id] !== undefined ? paidMap[row.booking_id] : 0;
  
  if (paidMap[row.booking_id] === undefined) {
    if (row.payment_status === 'Paid') {
      paid = totalAmount;
    } else if (row.payment_status === 'Partial') {
      if (row.booking_id === 'B1795108264962_1') {
        paid = 2667;
      } else {
        paid = Math.round(totalAmount * 0.4);
      }
    } else {
      paid = 0;
    }
  }
  const due = Math.max(0, totalAmount - paid);

  // Real operational live date: 2026-11-26
  const today = '2026-11-26';
  let status = 'Checked In';
  if (row.checkout_confirmed || checkOut < today) {
    status = 'Checked Out';
  } else if (checkOut === today) {
    status = 'Checking Out Today';
  } else if (checkIn === today) {
    status = 'Checking In Today';
  } else if (checkIn > today) {
    status = 'Upcoming';
  }

  const roomMeta = ROOM_DICTIONARY[row.room_id] || {};

  return {
    id: row.booking_id,
    guestName: row.guest_name || 'Guest',
    phone: row.phone || '',
    property: getRoomDisplayName(row.room_id),
    roomId: row.room_id,
    checkIn,
    checkOut,
    checkInTime: row.check_in_time || '14:00',
    checkOutTime: row.check_out_time || '11:00',
    nights,
    guests: row.guests || 2,
    amount: totalAmount,
    paid,
    due,
    status: row.checkout_confirmed ? 'Checked Out' : status,
    source: row.booking_mode || 'Offline',
    account: 'Firoz-OD',
    lockPin: row.lock_pin || roomMeta.lockPin || '1088',
    whatsappSent: true,
    securityDeposit: Number(row.security_deposit_amount || 0),
    securityDepositStatus: row.security_deposit_status || 'None',
    groupId: row.stay_group_id || null,
    notes: row.notes || ''
  };
}

// ─────────────────────────────────────────────────────────────
// REAL-TIME API METHODS (Two-way sync)
// ─────────────────────────────────────────────────────────────

/**
 * Fetch all 20 real rooms directly from Supabase rooms table
 */
export async function fetchLiveRoomsFromSupabase() {
  try {
    const [{ data: rooms, error }, { data: flatsStatus }] = await Promise.all([
      supabase.from('rooms').select('*').order('room_id'),
      supabase.from('flats_status').select('*')
    ]);

    if (!error && rooms && rooms.length > 0) {
      const statusMap = {};
      (flatsStatus || []).forEach(f => {
        statusMap[f.room_id] = f;
      });

      return rooms.map(r => {
        const fs = statusMap[r.room_id] || {};
        const isBooked = fs.status === 'Booked';
        const isClean = fs.cleaning_status === 'Clean';
        const status = isBooked ? 'Booked' : (isClean ? 'Clean & Ready' : 'Dirty (Turnaround Due)');
        const img = PROPERTY_REAL_IMAGES[r.room_id] || PROPERTY_REAL_IMAGES['GOM-101'];

        return {
          id: r.room_id,
          name: r.nickname || r.property_name,
          fullName: r.property_name,
          code: r.unit_no || r.room_id,
          area: r.address || 'Vikalp Khand, Gomti Nagar',
          rate: Number(r.rent_per_night || 5200),
          maxGuests: Number(r.max_guests || 6),
          floor: r.floor || '1st Floor',
          status: status,
          cleaningStatus: fs.cleaning_status || (isClean ? 'Clean' : 'Dirty'),
          lockPin: r.key_number || '1088',
          caretaker: r.caretaker_name || 'Arman (Chinhat)',
          caretakerPhone: r.caretaker_phone || '8467080284',
          manager: r.checkin_manager || 'Praveen Singh',
          wifiSsid: r.wifi_ssid || '',
          wifiPassword: r.wifi_password || '',
          mapLink: r.map_link || '',
          image: img,
          rating: 4.95
        };
      });
    }
  } catch (err) {
    console.warn('Error fetching live rooms from Supabase:', err);
  }
  return null;
}

/**
 * Fetch live bookings from Supabase guest_register (all records)
 */
export async function fetchLiveBookingsFromSupabase() {
  try {
    const { data, error } = await supabase
      .from('guest_register')
      .select('*')
      .neq('is_cancelled', true)
      .order('check_in', { ascending: false })
      .limit(1000);

    if (error) {
      console.warn('Supabase guest_register read error:', error.message);
      return null;
    }

    const mapped = (data || []).map(row => mapSupabaseToBooking(row, {}));
    return mapped;
  } catch (err) {
    console.warn('Live database connection note:', err.message);
    return null;
  }
}

/**
 * Derive real multi-homestay groups from live Supabase bookings
 */
export function fetchLiveGroupsFromSupabase(bookings = []) {
  const groupMap = {};
  bookings.forEach(b => {
    if (b.groupId) {
      if (!groupMap[b.groupId]) groupMap[b.groupId] = [];
      groupMap[b.groupId].push(b);
    }
  });

  return Object.entries(groupMap)
    .filter(([_, list]) => list.length >= 2)
    .map(([gid, list]) => {
      const primary = list[0];
      const totalBill = list.reduce((sum, b) => sum + (b.amount || 0), 0);
      const totalPaid = list.reduce((sum, b) => sum + (b.paid || 0), 0);
      const totalDue = Math.max(0, totalBill - totalPaid);
      const roomsNames = list.map(b => b.property).join(', ');

      return {
        id: gid,
        name: `${primary.guestName}'s Stay Group (${list.length} Homestays)`,
        primaryContact: primary.guestName,
        phone: primary.phone,
        bookingIds: list.map(b => b.id),
        totalBill,
        totalPaid,
        totalDue,
        roomsCount: list.length,
        roomsNames,
        dates: `${primary.checkIn} → ${primary.checkOut}`
      };
    });
}

/**
 * Fetch live room status & cleanings from Supabase flats_status
 */
export async function fetchLiveFlatsStatus() {
  try {
    const { data, error } = await supabase
      .from('flats_status')
      .select('*');
    if (!error && data) {
      return data;
    }
  } catch (err) {
    console.warn('flats_status fetch note:', err.message);
  }
  return [];
}

/**
 * Save new booking to Supabase so the old app sees it immediately!
 */
export async function saveBookingToSupabase(booking) {
  try {
    const roomId = getRoomIdFromProperty(booking.property);
    const insertObj = {
      booking_id: booking.id,
      guest_name: booking.guestName,
      phone: booking.phone || null,
      room_id: roomId,
      check_in: booking.checkIn,
      check_out: booking.checkOut,
      check_in_time: booking.checkInTime || '14:00',
      check_out_time: booking.checkOutTime || '11:00',
      guests: booking.guests || 2,
      per_day_rate: Math.round(booking.amount / (booking.nights || 1)),
      total_amount: booking.amount,
      booking_mode: booking.source || 'Offline',
      payment_status: booking.due === 0 ? 'Paid' : (booking.paid > 0 ? 'Partial' : 'Unpaid'),
      notes: booking.notes || null,
      security_deposit_amount: booking.securityDeposit || 0,
      security_deposit_status: booking.securityDepositStatus || 'None',
      stay_group_id: booking.groupId || null,
      booked_by: 'New TUHH React App'
    };

    const { error } = await supabase.from('guest_register').insert(insertObj);
    if (error) {
      console.warn('Could not insert to live guest_register:', error.message);
      return false;
    }

    // If advance paid, record in payment_history so old app shows paid
    if (booking.paid > 0) {
      await supabase.from('payment_history').insert({
        booking_id: booking.id,
        amount: booking.paid,
        mode: 'UPI',
        reference_no: 'TXN-DIRECT',
        verification_status: 'verified',
        received_by: 'Praveen Singh'
      });
    }

    return true;
  } catch (err) {
    console.warn('Error saving to Supabase:', err);
    return false;
  }
}

/**
 * Update an existing booking in Supabase
 */
export async function updateBookingInSupabase(booking) {
  try {
    const updateObj = {
      guest_name: booking.guestName,
      phone: booking.phone || null,
      check_in: booking.checkIn,
      check_out: booking.checkOut,
      guests: booking.guests,
      total_amount: booking.amount,
      payment_status: booking.due === 0 ? 'Paid' : (booking.paid > 0 ? 'Partial' : 'Unpaid'),
      notes: booking.notes || null,
      security_deposit_amount: booking.securityDeposit || 0,
      security_deposit_status: booking.securityDepositStatus || 'None'
    };

    const { error } = await supabase
      .from('guest_register')
      .update(updateObj)
      .eq('booking_id', booking.id);

    return !error;
  } catch (err) {
    console.warn('Error updating Supabase:', err);
    return false;
  }
}

/**
 * Record a payment in Supabase payment_history so both apps see real-time settlement
 */
export async function recordPaymentInSupabase(bookingId, amount, mode = 'UPI', note = '') {
  try {
    const { error } = await supabase.from('payment_history').insert({
      booking_id: bookingId,
      amount: Number(amount),
      mode,
      reference_no: note || 'Direct Settlement',
      verification_status: 'verified',
      received_by: 'Praveen Singh'
    });
    return !error;
  } catch (err) {
    console.warn('Error recording payment in Supabase:', err);
    return false;
  }
}

/**
 * Delete / Revert a payment from Supabase payment_history & update guest_register payment_status
 */
export async function deletePaymentFromSupabase(bookingId, paymentId = null, newPaid = 0, totalAmount = 0) {
  try {
    // 1. Delete payment records for this booking
    let q = supabase.from('payment_history').delete().eq('booking_id', bookingId);
    if (paymentId) {
      q = q.eq('id', paymentId);
    }
    await q;

    // 2. Recalculate and update payment_status in guest_register
    const status = newPaid >= totalAmount && totalAmount > 0 ? 'Paid' : (newPaid > 0 ? 'Partial' : 'Unpaid');
    await supabase.from('guest_register').update({ payment_status: status }).eq('booking_id', bookingId);
    return true;
  } catch (err) {
    console.warn('Error deleting payment in Supabase:', err);
    return false;
  }
}

// ─────────────────────────────────────────────────────────────
// EMPLOYEE & HOUSEKEEPING TASKS SYNC ENGINE
// Directly powers Maid & Cleaning Staff salaries (e.g. ₹133/flat)
// ─────────────────────────────────────────────────────────────

export const EMPLOYEE_MAP = {
  'E1794939228380': { name: 'Kanchan (Chinhat)', role: 'Cleaning Staff', type: 'per_flat', rate: 133 },
  'E1788801043041': { name: 'Sunaina (Chinhat)', role: 'Cleaning Staff', type: 'per_flat', rate: 133 },
  'E1789237552535': { name: 'Arman (Chinhat)', role: 'Head Caretaker', type: 'fixed', salary: 12000 },
  'E1793531684426': { name: 'Ankush (Chinhat)', role: 'Cleaning Staff', type: 'fixed', salary: 8500 },
  'E1794937116952': { name: 'Kuldeep (Chinhat)', role: 'Cleaning Staff', type: 'fixed', salary: 8000 },
  'E1794937235281': { name: 'Arman (Chinhat)', role: 'Caretaker', type: 'fixed', salary: 12000 },
  'E1794944591425': { name: 'Aniket Jaiswal', role: 'Caretaker', type: 'fixed', salary: 10000 },
  'E002': { name: 'Sunaina (Chinhat)', role: 'Cleaning Staff', type: 'per_flat', rate: 133 },
  'E003': { name: 'Arman (Chinhat)', role: 'Caretaker', type: 'fixed', salary: 12000 },
  'E1788026968372': { name: 'Kanchan (Whitehouse)', role: 'Cleaning Staff', type: 'per_flat', rate: 133 }
};

export function getEmpIdFromName(name) {
  if (!name) return 'E1794939228380';
  const clean = name.toLowerCase().trim();
  for (const [id, meta] of Object.entries(EMPLOYEE_MAP)) {
    if (clean.includes(meta.name.toLowerCase().split(' ')[0])) {
      return id;
    }
  }
  return 'E1789237552535'; // Default Arman
}

/**
 * Fetch all live staff tasks from Supabase employee_tasks for given month
 */
export async function fetchLiveTasksFromSupabase(monthStr = '2026-11') {
  try {
    const startDate = `${monthStr}-01`;
    const endDate = `${monthStr}-30`;
    const { data, error } = await supabase
      .from('employee_tasks')
      .select('*')
      .gte('assigned_date', startDate)
      .lte('assigned_date', endDate)
      .order('assigned_date', { ascending: false });

    if (!error && data && data.length > 0) {
      return data.map(t => {
        const emp = EMPLOYEE_MAP[t.emp_id] || { name: 'Staff' };
        const room = ROOM_DICTIONARY[t.room_id] || { name: t.room_id || 'Homestay' };
        return {
          id: `TSK-${t.id}`,
          rawId: t.id,
          empId: t.emp_id,
          staffName: emp.name,
          property: room.name,
          roomId: t.room_id,
          type: (t.task_type || 'Cleaning').toUpperCase(),
          priority: (t.priority || 'Normal').toUpperCase(),
          date: t.assigned_date,
          status: (t.status || 'Completed').toUpperCase() === 'COMPLETED' ? 'COMPLETED' : 'PENDING',
          notes: t.task_description || t.notes || ''
        };
      });
    }
  } catch (err) {
    console.warn('employee_tasks fetch note:', err.message);
  }
  return null;
}

/**
 * Update task status in Supabase so both new and old apps stay in sync!
 */
export async function updateTaskStatusInSupabase(rawId, status) {
  try {
    const dbStatus = status === 'COMPLETED' ? 'Completed' : 'Pending';
    const { error } = await supabase
      .from('employee_tasks')
      .update({ status: dbStatus })
      .eq('id', rawId);
    return !error;
  } catch (err) {
    console.warn('Error updating task status in Supabase:', err);
    return false;
  }
}

/**
 * Insert a new task into Supabase employee_tasks table
 */
export async function insertTaskToSupabase(task) {
  try {
    const empId = task.empId || getEmpIdFromName(task.staffName);
    const roomId = task.roomId || getRoomIdFromProperty(task.property) || 'FLAT402';
    const insertObj = {
      emp_id: empId,
      room_id: roomId,
      task_type: task.type ? (task.type.charAt(0) + task.type.slice(1).toLowerCase()) : 'Cleaning',
      task_description: task.notes || `${task.type || 'Cleaning'} for ${task.property || 'Homestay'}`,
      assigned_date: task.date || new Date().toISOString().slice(0, 10),
      status: task.status === 'COMPLETED' ? 'Completed' : 'Pending',
      priority: task.priority ? (task.priority.charAt(0) + task.priority.slice(1).toLowerCase()) : 'Normal'
    };

    const { data, error } = await supabase
      .from('employee_tasks')
      .insert(insertObj)
      .select();

    if (!error && data && data[0]) {
      return {
        ...task,
        rawId: data[0].id,
        id: `TSK-${data[0].id}`
      };
    }
  } catch (err) {
    console.warn('Error inserting task into Supabase:', err);
  }
  return null;
}

/**
 * Update task details in Supabase
 */
export async function updateTaskDetailsInSupabase(rawId, updates) {
  try {
    const dbUpdates = {};
    if (updates.type) dbUpdates.task_type = updates.type.charAt(0) + updates.type.slice(1).toLowerCase();
    if (updates.priority) dbUpdates.priority = updates.priority.charAt(0) + updates.priority.slice(1).toLowerCase();
    if (updates.status) dbUpdates.status = updates.status === 'COMPLETED' ? 'Completed' : 'Pending';
    if (updates.property) dbUpdates.room_id = getRoomIdFromProperty(updates.property);
    if (updates.notes) dbUpdates.task_description = updates.notes;
    if (updates.date) dbUpdates.assigned_date = updates.date;
    if (updates.staffName) dbUpdates.emp_id = getEmpIdFromName(updates.staffName);

    const { error } = await supabase
      .from('employee_tasks')
      .update(dbUpdates)
      .eq('id', rawId);
    return !error;
  } catch (err) {
    console.warn('Error updating task in Supabase:', err);
    return false;
  }
}

/**
 * Delete a task from Supabase
 */
export async function deleteTaskFromSupabase(rawId) {
  try {
    const { error } = await supabase
      .from('employee_tasks')
      .delete()
      .eq('id', rawId);
    return !error;
  } catch (err) {
    console.warn('Error deleting task from Supabase:', err);
    return false;
  }
}
