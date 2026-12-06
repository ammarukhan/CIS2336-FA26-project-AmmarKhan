const path = require('path');
const fs = require('fs');
const { randomUUID } = require('crypto');
const { roomNames, saveBooking } = require('../data/reservations');

// Temporary result records let the browser GET a result after a POST.
const results = new Map();
const view = name => fs.readFileSync(path.join(__dirname, '../views', name), 'utf8');
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
}
function availability(req, res) {
  res.set('Cache-Control', 'no-store');
  if (req.bookingError) return res.status(400).json({ message: req.bookingError });
  res.json({ available: req.available, message: req.available ? 'The room is available.' : 'The room already has a reservation during this time.' });
}
function submitBooking(req, res) {
  let result;
  if (req.bookingError) result = { confirmed: false, message: req.bookingError };
  else if (!req.available) result = { confirmed: false, message: 'The selected room is already booked during your requested time. Please choose another room or time.' };
  else {
    // No asynchronous work between the availability check and this write.
    saveBooking(req.booking);
    const { room, date, time, duration } = req.booking;
    result = { confirmed: true, message: `${roomNames[room]} on ${date} at ${time} (${duration} minutes, Houston time).` };
  }
  const id = randomUUID();
  results.set(id, result);
  // POST/Redirect/GET: refreshing the result page will not submit twice.
  res.redirect(303, `/booking-result?id=${id}`);
}
function bookingResult(req, res) {
  res.set('Cache-Control', 'no-store');
  const result = results.get(req.query.id);
  if (!result) return res.status(404).send(view('decline.html').replace('{{message}}', 'Booking result not found. Please return to the booking form.'));
  const template = view(result.confirmed ? 'confirmation.html' : 'decline.html');
  res.type('html').send(template.replace('{{message}}', () => escapeHtml(result.message)));
}
module.exports = { availability, submitBooking, bookingResult };
