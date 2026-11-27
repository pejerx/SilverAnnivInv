export const defaultContent = {
  theme: { bg: '#f7f3ed', ink: '#34332f', accent: '#b87967', card: '#fffdf9', headingFont: 'Cormorant Garamond', bodyFont: 'DM Sans' },
  show: { schedule: true, party: true, travel: true, faq: true, ticket: true, story: true },
  hero: { eyebrow: 'A celebration of love', name1: 'Sherry', name2: 'Rexie', subtitle: '25 Years of Love · A Vow Renewal', dateText: 'December 21, 2026', intro: 'Together is a beautiful place to be.' },
  images: ['1', '2', '3', '4', '5', '6'].map(
  (id) => `${import.meta.env.BASE_URL}img/${id}.png`
),
  schedule: [
    { time: '11:00 AM', title: 'Guest Arrival', detail: 'Welcome, find your seats and enjoy the celebration.' },
    { time: '11:30 AM', title: 'Vow Renewal Ceremony', detail: 'A special moment as Sherry and Rexie renew their vows.' },
    { time: '12:00 PM', title: 'Lunch Reception', detail: 'A meal shared with family and friends.' },
    { time: '1:30 PM', title: 'Celebration & Memories', detail: 'Cake cutting, games, messages and photographs.' },
  ],
  venue: { name: 'Garden of Envy', address: 'Cebu City, Philippines', mapUrl: '' },
  party: [{ role: 'Maid of Honor', name: 'Add name' }, { role: 'Bridesmaid', name: 'Add name' }],
  travel: { parking: 'Please coordinate with the venue for parking assistance.', attire: 'Semi-formal attire' },
  faq: [{ question: 'What time should I arrive?', answer: 'Please arrive by 11:00 AM.' }, { question: 'Can I bring a guest?', answer: 'Please follow the guest count confirmed in your invitation.' }],
  ticket: { title: 'You are invited', description: 'Join us as we celebrate 25 years of love and commitment.' },
  story: { title: 'Our Story', body: 'Twenty-five years of memories, laughter, challenges and love have brought us here. We would be honored to celebrate this milestone with the people who have been part of our journey.' },
  footer: 'With love, Sherry & Rexie',
};
export const defaultRsvp = {
  open: true, title: 'Kindly RSVP', intro: 'Please let us know if you can celebrate with us.', deadlineText: 'Kindly respond before December 10, 2026.',
  attendingLabel: 'Joyfully accepts', declineLabel: 'Regretfully declines', submitText: 'Send RSVP',
  successTitle: 'Thank you!', successMessage: 'Your response has been received. We look forward to celebrating with you.',
  closedMessage: 'The RSVP period has closed. Thank you for your understanding.',
  askEmail: true, requireEmail: false, askPhone: false, requirePhone: false, askPartySize: true, maxPartySize: 4,
  askMeal: false, mealOptions: ['Regular', 'Vegetarian'], askDietary: true, askMessage: true,
};
