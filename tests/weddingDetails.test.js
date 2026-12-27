import test from 'node:test';
import assert from 'node:assert/strict';
import { weddingDetails } from '../src/data/weddingDetails.js';

test('विवाह निमंत्रण में वर-वधू और विवाह की तिथि सही हैं', () => {
  assert.equal(weddingDetails.couple.brideName, 'मुस्कान गुप्ता');
  assert.equal(weddingDetails.couple.groomName, 'स्वास्तिक गुप्ता');
  assert.equal(weddingDetails.couple.dateLabel, '२९ जनवरी २०२७');
  assert.equal(weddingDetails.date.countdownTarget, '2027-01-29T00:00:00+05:30');
  assert.equal(weddingDetails.calendar.timeZone, 'Asia/Kolkata');
});

test('आमंत्रण-पत्र के तीनों मांगलिक कार्यक्रम सही क्रम में हैं', () => {
  assert.deepEqual(
    weddingDetails.events.map(({ title, date }) => ({ title, date })),
    [
      { title: 'मातृ पूजन', date: 'बुधवार, २७ जनवरी २०२७' },
      { title: 'शुभ विवाह', date: 'शुक्रवार, २९ जनवरी २०२७' },
      { title: 'छलके नयन', date: 'शनिवार, ३० जनवरी २०२७' },
    ],
  );
  assert.equal(weddingDetails.events[0].time, '');
  assert.equal(weddingDetails.events[1].time, 'शुभ लग्नानुसार');
  assert.equal(weddingDetails.events[2].time, '');
  assert.equal(weddingDetails.events[1].venue, 'रॉयल ऑर्किड मोटल');
  assert.equal(weddingDetails.events[1].mapLink, weddingDetails.venue.mapLink);
});

test('परिवार, वैवाहिक स्थल और बारात प्रस्थान का विवरण सही है', () => {
  assert.equal(weddingDetails.family.brideParents, 'श्री अजय गुप्ता एवं श्रीमती अनीता गुप्ता');
  assert.equal(weddingDetails.family.groomParents, 'श्री राकेश कुमार गुप्ता एवं श्रीमती अमिता गुप्ता');
  assert.equal(weddingDetails.venue.name, 'रॉयल ऑर्किड मोटल');
  assert.equal(weddingDetails.venue.address, 'एन.एच.-२७, छदवारा, बाराबंकी, उत्तर प्रदेश');
  assert.equal(weddingDetails.baraat.time, 'प्रातः ८:०० बजे');
  assert.match(weddingDetails.baraat.departure, /शास्त्री नगर, कानपुर/);
  assert.match(weddingDetails.baraat.destination, /छदवारा, बाराबंकी/);
  assert.deepEqual(weddingDetails.contact.phoneNumbers, ['9336687772', '9839691059']);
});

test('निमंत्रण का मूल हिन्दी संदेश और मांगलिक मंत्र मौजूद हैं', () => {
  assert.match(weddingDetails.invitation.openingMantra, /गौरी पुत्र गणेश/);
  assert.match(weddingDetails.invitation.sanskritMantra, /नारायणी नमोस्तुते/);
  assert.match(weddingDetails.invitation.request, /अग्नि के सात फेरों/);
  assert.match(weddingDetails.invitation.marriageRitual, /शुभ लग्नानुसार/);
});

test('आरएसवीपी विकल्प कार्यक्रमों और परिवार के नामों से मेल खाते हैं', () => {
  const eventTitles = weddingDetails.events.map((event) => event.title);
  assert.deepEqual(weddingDetails.rsvp.defaultAttendingEvents, eventTitles);
  assert.deepEqual(
    weddingDetails.rsvp.teamOptions,
    ['मुस्कान पक्ष', 'स्वास्तिक पक्ष', 'दोनों परिवार'],
  );
  assert.ok(weddingDetails.rsvp.countryCodes.includes(weddingDetails.rsvp.defaultCountryCode));
  assert.ok(weddingDetails.rsvp.phonePlaceholder);
  assert.deepEqual(weddingDetails.welcome.phoneNumbers, weddingDetails.contact.phoneNumbers);
  assert.ok(weddingDetails.welcome.hosts.length > 0);
  assert.ok(weddingDetails.welcome.viewers.length > 0);
});

test('वैवाहिक स्थल का मानचित्र और आवश्यक मीडिया पते उपलब्ध हैं', () => {
  assert.ok(weddingDetails.venue.mapLink.startsWith('https://maps.app.goo.gl/'));
  assert.ok(weddingDetails.assets.baseUrl.startsWith('https://'));
  assert.ok(weddingDetails.assets.backgroundMusic.startsWith('https://'));
});
