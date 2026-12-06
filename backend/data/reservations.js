const roomNames = {
  'study-a': 'Quiet Study Room A',
  'study-b': 'Group Study Room B',
  collaboration: 'Collaboration Suite',
  meeting: 'Meeting Room',
  multipurpose: 'Multipurpose Room'
};

// Use Houston time so campus booking hours remain consistent.
function campusNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return { date: `${values.year}-${values.month}-${values.day}`, time: `${values.hour}:${values.minute}` };
}
function dayAfter(offset) {
  const date = new Date(`${campusNow().date}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

// The required JavaScript object: keys are rooms, values are arrays of bookings.
// No database or files are used; restarting the server resets these samples.
const reservations = {
  'study-a': [{ date: dayAfter(1), start: 540, end: 570 }],
  'study-b': [{ date: dayAfter(1), start: 600, end: 660 }],
  collaboration: [{ date: dayAfter(2), start: 780, end: 840 }],
  meeting: [{ date: dayAfter(1), start: 840, end: 930 }],
  multipurpose: [{ date: dayAfter(3), start: 960, end: 1020 }]
};

function isAvailable(booking) {
  return !reservations[booking.room].some(existing =>
    existing.date === booking.date && existing.start < booking.end && booking.start < existing.end
  );
}

function saveBooking(booking) {
  reservations[booking.room].push(booking);
}

module.exports = { roomNames, reservations, campusNow, dayAfter, isAvailable, saveBooking };
