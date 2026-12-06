const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../app');
const { dayAfter } = require('../data/reservations');

test('Express serves the frontend, checks availability, confirms, and declines', async () => {
  const server = app.listen(0);
  try {
    const base = `http://127.0.0.1:${server.address().port}`;
    const form = { room:'study-b', date:dayAfter(1), time:'11:00', duration:'60' };
    const url = `${base}/api/availability?${new URLSearchParams(form)}`;
    assert.match(await (await fetch(`${base}/`)).text(), /Student Center/);
    assert.equal((await (await fetch(url)).json()).available,true);
    const invalid = await fetch(`${base}/api/availability?room=invalid`);
    assert.equal(invalid.status,400);
    const submit = (changes = {}) => fetch(`${base}/bookings`, {
      method:'POST', redirect:'manual', headers:{'Content-Type':'application/x-www-form-urlencoded'},
      body:new URLSearchParams({...form,studentName:'Test Student',studentEmail:'test@example.com',purpose:'Group project',...changes})
    });
    const accepted = await submit();
    assert.equal(accepted.status,303);
    assert.match(await (await fetch(base+accepted.headers.get('location'))).text(), /Booking Confirmed/);
    assert.equal((await (await fetch(url)).json()).available,false);
    const conflict = await submit();
    assert.match(await (await fetch(base+conflict.headers.get('location'))).text(), /Booking Declined/);
    const bad = await submit({studentEmail:'invalid'});
    assert.match(await (await fetch(base+bad.headers.get('location'))).text(), /Enter a valid email address/);
    assert.equal((await fetch(`${base}/booking-result?id=missing`)).status,404);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
