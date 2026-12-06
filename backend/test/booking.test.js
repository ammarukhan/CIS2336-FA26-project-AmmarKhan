const test = require('node:test');
const assert = require('node:assert/strict');
const { dayAfter, isAvailable, saveBooking } = require('../data/reservations');
const { validateSelection, validateStudent, validateBooking, checkAvailability } = require('../middleware/bookingValidation');
const controller = require('../controllers/bookingController');
const selection = { room: 'study-b', date: dayAfter(1), time: '11:00', duration: '60' };
const student = { studentName: 'Test Student', studentEmail: 'test@example.com', purpose: 'Group project' };

test('all five sample reservations conflict', () => {
  for (const [room, offset, time, duration] of [['study-a',1,'09:00','30'],['study-b',1,'10:00','60'],['collaboration',2,'13:00','60'],['meeting',1,'14:00','90'],['multipurpose',3,'16:00','60']]) {
    assert.equal(isAvailable(validateSelection({room,date:dayAfter(offset),time,duration})), false);
  }
});
test('adjacent reservations are allowed, overlaps are rejected; rooms and dates are independent', () => {
  assert.equal(isAvailable(validateSelection(selection)), true);
  assert.equal(isAvailable(validateSelection({...selection,time:'09:30'})), false);
  assert.equal(isAvailable(validateSelection({...selection,room:'study-a',time:'10:00'})), true);
  assert.equal(isAvailable(validateSelection({...selection,date:dayAfter(4),time:'10:00'})), true);
});
test('invalid room, date, time, duration, hours, duplicate fields are rejected', () => {
  for (const changes of [{room:'constructor'}, {room:['study-a','study-b']}, {date:'2026-02-30'}, {date:dayAfter(-1)}, {date:dayAfter(91)}, {time:'07:30'}, {time:'12:15'}, {time:'19:30'}, {duration:'45'}, {duration:['30','60']}]) {
    assert.equal(typeof validateSelection({...selection,...changes}), 'string');
  }
});
test('student information must be valid', () => {
  assert.deepEqual(validateStudent(student), student);
  for (const changes of [{studentName:' '},{studentEmail:'invalid'},{purpose:'invalid'}]) assert.equal(typeof validateStudent({...student,...changes}), 'string');
});
test('middleware checks availability and controller confirms, saves, then declines a conflict', () => {
  const request = () => ({ method:'POST', body:{...selection,...student} });
  function submit(req) {
    validateBooking(req, {}, () => {});
    checkAvailability(req, {}, () => {});
    let location;
    controller.submitBooking(req, { redirect(status, url) { assert.equal(status,303); location=url; } });
    let html;
    const res = { set(){}, type(){return this;}, send(value){html=value;} };
    controller.bookingResult({query:{id:new URL(location,'http://localhost').searchParams.get('id')}},res);
    return html;
  }
  assert.match(submit(request()), /Booking Confirmed/);
  assert.equal(isAvailable(validateSelection(selection)), false);
  assert.match(submit(request()), /Booking Declined/);
  assert.match(submit({method:'POST',body:{...selection,...student,studentEmail:'bad'}}), /Enter a valid email address/);
});
