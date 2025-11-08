// mockDatabase.js
export const MOCK_USERS = [
  { id: 1, email: 'participant@eventadventhub.com', password: 'participant123', name: 'Alice', role: 'participant' },
  { id: 2, email: 'organizer@eventadventhub.com', password: 'organizer123', name: 'Bob', role: 'organizer' },
  { id: 3, email: 'admin@eventadventhub.com', password: 'admin123', name: 'Charlie', role: 'admin' },
];

export const MOCK_EVENTS = [
  {
    id: 101,
    title: 'Global Tech Summit 2025',
    description: 'Join leaders from around the world to discuss the future of technology, AI, and sustainable development. A 3-day event filled with keynotes, workshops, and networking opportunities.',
    date: '2025-11-20T09:00:00',
    category: 'Technology',
    organizerId: 2,
    isApproved: true,
    isPaid: false,
    price: null,
  },
  {
    id: 102,
    title: 'University Hackathon: CodeWave',
    description: 'A 24-hour coding competition for students. Build a project, compete for prizes, and meet recruiters from top tech companies. Food and drinks provided.',
    date: '2025-11-15T10:00:00',
    category: 'Hackathon',
    organizerId: 2,
    isApproved: false,
    isPaid: false,
    price: null,
  },
  {
    id: 103,
    title: 'Digital Marketing Workshop',
    description: 'Learn the fundamentals of SEO, SEM, and social media marketing in this intensive 1-day workshop. Perfect for beginners and small business owners.',
    date: '2025-11-25T11:00:00',
    category: 'Workshop',
    organizerId: 2,
    isApproved: true,
    isPaid: false,
    price: null,
  },
  {
    id: 104,
    title: 'Community Art Festival',
    description: 'A weekend-long celebration of local art, music, and food. Featuring live bands, art installations, and workshops. Fun for the whole family!',
    date: '2025-12-05T12:00:00',
    category: 'Cultural Fest',
    organizerId: 2,
    isApproved: true,
    isPaid: false,
    price: null,
  },
  {
    id: 105, // New Paid Event
    title: 'Advanced AI & ML Conference',
    description: 'An exclusive conference for professionals and researchers in AI. Features guest speakers from leading tech companies, advanced workshops, and networking dinners.',
    date: '2025-12-10T09:00:00',
    category: 'Technology',
    organizerId: 2,
    isApproved: true,
    isPaid: true,    // Set to true
    price: 1500,      // Set price in Rupees
  },
];

export const MOCK_REGISTRATIONS = [
  { id: 201, userId: 1, eventId: 101, checkIn: false, qrCode: 'EAH-101-1-ABC' },
  { id: 202, userId: 1, eventId: 103, checkIn: true, qrCode: 'EAH-103-1-DEF' },
];