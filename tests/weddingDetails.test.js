import test from 'node:test';
import assert from 'node:assert/strict';
import { weddingDetails } from '../src/data/weddingDetails.js';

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
  assert.equal(weddingDetails.contact.phone, undefined);
  assert.equal(weddingDetails.contact.whatsapp, undefined);
});

test('family, venue, and asset configuration is complete', () => {
  assert.ok(weddingDetails.family.brideParents);
  assert.ok(weddingDetails.family.groomParents);
  assert.ok(weddingDetails.venue.mapLink.startsWith('https://'));
  assert.ok(weddingDetails.assets.baseUrl.startsWith('https://'));
  assert.ok(weddingDetails.assets.backgroundMusic.startsWith('https://'));
});
