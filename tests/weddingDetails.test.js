import test from 'node:test';
import assert from 'node:assert/strict';
import { weddingDetails } from '../src/data/weddingDetails.js';

function parseUtc(value) {
  const text = value.slice(0, 4) + '-' + value.slice(4, 6) + '-' + value.slice(6, 8)
    + 'T' + value.slice(9, 11) + ':' + value.slice(11, 13) + ':' + value.slice(13, 15) + 'Z';
  return new Date(text);
}

function timeParts(date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: weddingDetails.calendar.timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).formatToParts(date);
  return Object.fromEntries(parts.map((part) => [part.type, part.value]));
}

test('wedding invitation configuration has the required core details', () => {
  assert.ok(weddingDetails.couple.brideName);
  assert.ok(weddingDetails.couple.groomName);
  assert.ok(weddingDetails.couple.hashtag);
  assert.ok(weddingDetails.date.countdownTarget);
  assert.ok(weddingDetails.venue.name);
  assert.ok(weddingDetails.venue.address);
  assert.equal(weddingDetails.calendar.timeZone, 'Asia/Kolkata');
});

test('the confirmed wedding date and venue are displayed without invented event times', () => {
  assert.equal(weddingDetails.events.length, 1);
  const [event] = weddingDetails.events;
  assert.equal(event.title, 'Wedding');
  assert.equal(event.date, '29th Jan 2027');
  assert.equal(event.time, 'Time to be announced');
  assert.equal(event.venue, 'Royal Orchid Resort');
  assert.equal(event.address, 'Barabanki, Uttar Pradesh');
  assert.equal(event.mapLink, weddingDetails.venue.mapLink);
  assert.equal(event.gcal, undefined);
  assert.equal(event.outlook, undefined);
  assert.equal(event.icsStart, undefined);
  assert.equal(event.icsEnd, undefined);
});

test('RSVP defaults and contact details are internally consistent', () => {
  const eventTitles = weddingDetails.events.map((event) => event.title);
  assert.deepEqual(weddingDetails.rsvp.defaultAttendingEvents, eventTitles);
  assert.ok(weddingDetails.rsvp.countryCodes.includes(weddingDetails.rsvp.defaultCountryCode));
  assert.deepEqual(
    weddingDetails.rsvp.teamOptions,
    [
      'Team ' + weddingDetails.couple.brideName,
      'Team ' + weddingDetails.couple.groomName,
      'Team Both!',
    ],
  );
  assert.ok(weddingDetails.rsvp.phonePlaceholder);
  assert.ok(weddingDetails.contact.name);
  assert.ok(weddingDetails.contact.relationship);
  assert.ok(weddingDetails.contact.phone.startsWith('+'));
  assert.equal(weddingDetails.contact.whatsapp, weddingDetails.contact.phone.slice(1));
});

test('family, venue, and asset configuration is complete', () => {
  assert.ok(weddingDetails.family.brideParents);
  assert.ok(weddingDetails.family.groomParents);
  assert.ok(weddingDetails.venue.mapLink.startsWith('https://'));
  assert.ok(weddingDetails.assets.baseUrl.startsWith('https://'));
  assert.ok(weddingDetails.assets.backgroundMusic.startsWith('https://'));
});
