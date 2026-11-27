// TUHH WhatsApp Message Formats & Group Dispatch Templates

/**
 * 1. 🛎️ NEW BOOKING CONFIRMED — 📒BOOKING DATA
 * This is the exact alert sent to the Booking Data WhatsApp Group!
 */
export function formatBookingDataGroupAlert(b) {
  const rate = b.perDayRate || b.rate || Math.round((b.amount || 6000) / (b.nights || 1));
  const nights = b.nights || 1;
  const dur = `${nights} Night${nights > 1 ? 's' : ''}`;
  const ciTime = b.checkInTime || '14:00';
  const coTime = b.checkOutTime || '11:00';
  const source = b.source || b.booking_mode || 'Offline';
  const guestName = b.guestName || b.guest_name || 'Guest';
  const phone = b.phone || '-';
  const property = b.property || b.propertyName || 'The Brown (FLAT202)';
  const total = (b.amount || b.total_amount || 0).toLocaleString('en-IN');
  const paid = (b.paid || 0).toLocaleString('en-IN');
  const due = (b.due !== undefined ? b.due : ((b.amount || 0) - (b.paid || 0))).toLocaleString('en-IN');

  return `🛎️ *NEW BOOKING CONFIRMED — 📒BOOKING DATA*
━━━━━━━━━━━━━━━━━━
🏠 *Property:* ${property} (₹${rate}/night)
👤 *Guest:* ${guestName}
📞 *Phone:* ${phone}
📅 *Check-in:* ${b.checkIn || b.check_in} (${ciTime})
📅 *Check-out:* ${b.checkOut || b.check_out} (${coTime})
🌙 *Duration:* ${dur}
💰 *Total:* ₹${total} | Paid: ₹${paid} | Due: ₹${due}
🌐 *Source:* ${source}
━━━━━━━━━━━━━━━━━━
Caretaker: Please prepare property.`;
}

/**
 * 2. 🔑 GUEST CHECK-IN PASS & ARRIVAL DETAILS
 * Sent directly to Guest's WhatsApp
 */
export function formatGuestWelcomePass(b) {
  const pin = b.lockPin || b.lock_pin || '1088';
  return `🛎️ *THE UNIQUE HAVEN HOMES — GUEST PASS*
━━━━━━━━━━━━━━━━━━
Dear *${b.guestName}*, your luxury stay is confirmed!

🏠 *Property:* ${b.property}
📅 *Dates:* ${b.checkIn} to ${b.checkOut} (${b.nights} Nights)
🔑 *Smart Door Lock PIN:* ${pin}#
📶 *Wi-Fi:* TUHH_HighSpeed (Pass: tuhh@2026)
📍 *Address:* Blossom Skyline / Vikalp Khand, Gomti Nagar, Lucknow
Caretaker Contact: Arman (8467080284)
━━━━━━━━━━━━━━━━━━
We wish you a pleasant and royal stay!`;
}
