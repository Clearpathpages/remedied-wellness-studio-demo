// Booking menu, copied by hand from the studio's GlossGenius page on 2027-01-01.
// Home page prices are written in index.html too: change both together.
const LIVE = 'https://remediedwellnessstudio.glossgenius.com';
// token: the service's public ID in GlossGenius. If a service is recreated there, its token changes: update it here.
// /book?service_token=... opens the live calendar with that service chosen. /services?service_token=... opens the
// menu with it chosen, so extras can be added.

// option: GlossGenius asks the client to confirm one option first, so the link opens its menu panel.
// from: price is a starting price. kind 'pedicure' can take the callus add-on.
const SERVICES = [
  { id: 'consult', token: '1000f-8c219d6e-975b-4f42-9add-732238d3f803', group: 'New here? Start with a consultation', name: 'Service consultation', price: 35, from: true, option: true, mins: '20+ min', deposit: 0,
    text: 'A 20-minute call to go over your concerns and guide you to the right service.' },
  { id: 'stage1', token: '1000f-471303d6-bfa8-4d48-9ded-623cbb2d21da', group: 'Remedied Wellness Pedicure', name: 'Stage 1', full: 'Wellness Pedicure, stage 1', price: 125, from: true, mins: '120 min', deposit: 50, kind: 'pedicure',
    text: 'Minor callus, varied thick or brittle toenails.' },
  { id: 'stage2', token: '1000f-816366b5-e398-4a92-b8de-c4ac8bee4c54', group: 'Remedied Wellness Pedicure', name: 'Stage 2', full: 'Wellness Pedicure, stage 2', price: 150, mins: '120 min', deposit: 50, kind: 'pedicure',
    text: 'Medium callus or dry skin, with thick or brittle toenails.' },
  { id: 'stage3', token: '1000f-560a2763-3be0-4894-a491-2fe3383d3c47', group: 'Remedied Wellness Pedicure', name: 'Stage 3', full: 'Wellness Pedicure, stage 3', price: 180, mins: '120 min', deposit: 50, kind: 'pedicure',
    text: 'Excess callus or dry skin, with most toenails thick or brittle.' },
  { id: 'stage4', token: '1000f-2d7f23e8-7303-450f-870e-5de58443940b', group: 'Remedied Wellness Pedicure', name: 'Stage 4', full: 'Wellness Pedicure, stage 4', price: 200, mins: '120 min', deposit: 50, kind: 'pedicure',
    text: 'Severe callus or dry skin.' },
  { id: 'standard', token: '1000f-0ccece1b-d205-4cf1-8ada-99000e186b3b', group: 'More pedicures', name: 'The Remedied Standard', price: 80, mins: '85 min', deposit: 35, kind: 'pedicure',
    text: 'Healthy toes only. Toenail cutting, cuticle removal, skin exfoliation, light massage and regular polish.' },
  { id: 'restore', token: '1000f-a72083ce-b62a-469d-b387-aaf18c4cc45d', group: 'More pedicures', name: 'Pedicure with toenail restoration', price: 160, from: true, mins: '90+ min', deposit: 50, kind: 'pedicure',
    text: '$160 to $300, based on condition. Dry pedicure, toenail reduction and a non-porous toenail overlay, with regular polish.' },
  { id: 'routine', token: '1000f-f5a2051c-0953-4c05-ab31-5c33fb2f1798', group: 'Foot care', name: 'Routine Foot Care', price: 75, mins: '45 min', deposit: 30,
    text: 'Foot cleanse, nail trimming, debridement if needed, callus and corn reduction, cuticle oil and lotion. No polish.' },
  { id: 'callus', token: '1000f-1033ac82-7b65-4f05-a27d-7f4a3cc1ae85', group: 'Foot care', name: 'Callus reduction treatment', price: 65, mins: '30 min', deposit: 30,
    text: 'Callus treatment, foot cleanse, and lotion or oil. No cuticle work. A stand-alone service.' },
];

const ADDONS = [
  { id: 'addcallus', live: 'ADD ON: Callus Reduction', name: 'Callus reduction add-on', price: 20, mins: '15 min', deposit: 0, needs: 'pedicure',
    text: 'Added to a pedicure appointment. Cannot be booked alone.' },
  { id: 'mobile', live: 'Mobile Service', name: 'Mobile visit', price: 200, from: true, mins: '', deposit: 15, needs: 'visit',
    text: 'On top of your service. Mileage is charged at the standard rate and calculated before the visit. 20 miles or more costs extra.' },
];
