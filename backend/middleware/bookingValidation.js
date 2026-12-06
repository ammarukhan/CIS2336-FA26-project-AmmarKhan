const { roomNames, campusNow, dayAfter, isAvailable } = require('../data/reservations');
const purposes = ['Individual study', 'Group project', 'Club meeting', 'Other academic use'];

function validateSelection(input) {
  const { room, date, time, duration } = input || {};
  if (typeof room !== 'string' || !Object.hasOwn(roomNames, room)) return 'Select one of the five rooms.';
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return 'Choose a valid booking date.';
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return 'Choose a valid booking date.';
  const now = campusNow();
  if (date < now.date || date > dayAfter(90)) return 'Choose a date between today and 90 days ahead.';
  if (typeof time !== 'string' || !/^(?:[01]\d|2[0-3]):(?:00|30)$/.test(time)) return 'Choose a valid start time on a half-hour boundary.';
  if (typeof duration !== 'string' || !['30', '60', '90', '120'].includes(duration)) return 'Choose a duration of 30, 60, 90 or 120 minutes.';
  const [hours, minutes] = time.split(':').map(Number);
  const start = hours * 60 + minutes;
  const end = start + Number(duration);
  if (start < 480 || end > 1200) return 'Bookings must be between 8:00 AM and 8:00 PM.';
  if (date === now.date && time <= now.time) return 'Choose a future start time.';
  return { room, date, time, duration: Number(duration), start, end };
}

function validateStudent(input) {
  const { studentName, studentEmail, purpose } = input || {};
  if (typeof studentName !== 'string' || studentName.trim().length < 2 || studentName.length > 80) return 'Enter a name between 2 and 80 characters.';
  if (typeof studentEmail !== 'string' || studentEmail.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentEmail.trim())) return 'Enter a valid email address.';
  if (typeof purpose !== 'string' || !purposes.includes(purpose)) return 'Select a valid booking purpose.';
  return { studentName: studentName.trim(), studentEmail: studentEmail.trim(), purpose };
}

// Both GET availability and POST booking use the same server-side rules.
function validateBooking(req, res, next) {
  const input = req.method === 'GET' ? req.query : req.body;
  const selection = validateSelection(input);
  if (typeof selection === 'string') req.bookingError = selection;
  else {
    req.booking = selection;
    if (req.method === 'POST') {
      const student = validateStudent(input);
      if (typeof student === 'string') req.bookingError = student;
      else Object.assign(req.booking, student);
    }
  }
  next();
}

// Availability is always checked again on submission, not just on GET.
function checkAvailability(req, res, next) {
  if (!req.bookingError) req.available = isAvailable(req.booking);
  next();
}

module.exports = { validateSelection, validateStudent, validateBooking, checkAvailability };
