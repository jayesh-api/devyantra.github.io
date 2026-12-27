// DevYantra — Authentic Community, Team & Contact Data

export const LINKS = {
  whatsapp: 'https://chat.whatsapp.com/EwNy5se7O1zAIIlXBib98a?s=cl&p=i&mlu=4&ilr=4&iam=2',
  instagram: 'https://www.instagram.com/devyantra.co?knvt=NHZzdDN3end6M2Zj&utm_source=qr',
  email: 'hello@devyantra.co'
};

// Scheduled events. Set `registrationOpen: false` when you close the event's Google Form;
// registration does not close by itself. Paths are relative to the site root.
export const EVENTS = [
  {
    id: 'cafe-buildathon-dec-2026',
    type: 'Hackathon',
    title: 'Cafe Meetup & Buildathon',
    blurb:
      'Meet fellow developers and students over coffee, team up, and build something together with the DevYantra community.',
    start: '2026-12-27T14:00:00+05:30',
    dateLabel: 'Sunday, 27 December 2026',
    shortDate: { day: '27', month: 'Dec' },
    timeLabel: '2:00 PM IST',
    registrationOpen: true,
    fee: 49,
    paymentQr: 'assets/web/hackathon-payment-qr.jpg',
    // "For any queries" contact shown on the card and in the registration panel
    contactPhone: { tel: '+919112658458', label: '+91 91126 58458' },
    // Google Form "Devyantra Presents Cafe meetup and buildathon".
    // Entry ids come from the form's pre-filled link; all questions are required there.
    form: {
      view: 'https://docs.google.com/forms/d/e/1FAIpQLSeOppG1OldqlWegSSxLtXIonPK20Pq8sTJTUQLtXscx4lTYOw/viewform?usp=header',
      action: 'https://docs.google.com/forms/d/e/1FAIpQLSeOppG1OldqlWegSSxLtXIonPK20Pq8sTJTUQLtXscx4lTYOw/formResponse',
      entries: {
        firstName: 'entry.618323159',
        lastName: 'entry.1027012830',
        email: 'entry.844955118',
        mobile: 'entry.932582834',
        company: 'entry.137061569',
        jobTitle: 'entry.562505534',
        linkedin: 'entry.1687484352',
        transactionId: 'entry.1607859273'
      }
    }
  }
];

export const TEAM = [
  {
    name: 'Yash Sathe',
    role: 'Organiser',
    initials: 'YS',
    ring: 'yellow',
    character: 'quad',
    shapeLabel: 'Community & events',
    bio: 'Leads event operations, community partnerships, and brings developers, students, and event companies together.',
    linkedin: 'https://www.linkedin.com/in/yash-sathe-44474726a'
  },
  {
    name: 'Jayesh Ingle',
    role: 'Creative developer',
    initials: 'JI',
    ring: 'blue',
    character: 'pixel',
    shapeLabel: 'Web & interactive craft',
    bio: 'Builds interactive web experiences, playful interfaces, and creative developer tooling for DevYantra.',
    linkedin: 'https://www.linkedin.com/in/jayesh-ingle-36083832b/'
  }
];
