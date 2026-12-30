import test from 'node:test';
import assert from 'node:assert/strict';
import { supportPayload } from '../src/lib/enquiry-model.js';

const form = {
  equipment: 'Server or storage', impact: "I can't work at all",
  preferred: 'whatsapp', email: 'unselected@example.invalid',
  phone: '0770000000', name: 'Test'
};

test('support intake includes equipment and impact without requiring a typed note', () => {
  const payload = supportPayload(form);
  assert.equal(payload.type, 'support');
  assert.equal(payload.device, form.equipment);
  assert.equal(payload.impact, form.impact);
  assert.ok(payload.message.length >= 10);
  assert.deepEqual(payload.items, []);
  assert.equal(payload.email, '');
  assert.equal(payload.phone, form.phone);
});

test('switching reply channel excludes the previously supplied phone number', () => {
  const payload = supportPayload({ ...form, preferred: 'email', note: 'Drive offline' });
  assert.equal(payload.email, form.email);
  assert.equal(payload.phone, '');
  assert.ok(payload.message.endsWith('Drive offline'));
});
