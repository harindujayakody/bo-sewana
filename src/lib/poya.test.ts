import assert from 'node:assert/strict';
import { test } from 'node:test';

import { POYA_DAYS } from '../data/poya.ts';

import { daysUntil, formatPoyaDate, reminderTime, upcomingPoya } from './poya.ts';

test('counts calendar days, not hours', () => {
  assert.equal(daysUntil('2027-01-22', new Date(2027, 0, 21, 23, 59)), 1);
  assert.equal(daysUntil('2027-01-22', new Date(2027, 0, 22, 23, 59)), 0);
  assert.equal(daysUntil('2027-01-22', new Date(2026, 11, 29, 8)), 24);
});

test('a Poya day stays first until it is over', () => {
  assert.equal(upcomingPoya(new Date(2027, 0, 22, 23))[0].date, '2027-01-22');
  assert.equal(upcomingPoya(new Date(2027, 0, 23, 0))[0].date, '2027-02-20');
  assert.deepEqual(upcomingPoya(new Date(2027, 11, 14)), []);
});

test('the reminder comes the evening before, across a month end', () => {
  assert.equal(reminderTime('2027-03-01').getTime(), new Date(2027, 1, 28, 18).getTime());
});

test('dates are in order, about a lunar month apart', () => {
  POYA_DAYS.slice(1).forEach((poya, index) => {
    const gap = daysUntil(poya.date, new Date(`${POYA_DAYS[index].date}T12:00`));
    assert.ok(gap >= 28 && gap <= 31, `${poya.date}: ${gap}`);
  });
  assert.equal(formatPoyaDate('2027-05-19'), 'මැයි 19, බදාදා');
});
