/** Clinic facts used across the site. Edit here once. */
export const site = {
  name: 'Green Dental Care',
  phone: '416-222-1666',
  phone2: '416-222-1511',
  fax: '416-222-2796',
  email: 'info@greendentalcare.ca',
  street: '280 Sheppard Ave East, Suite 213',
  city: 'North York, ON M2N 3B1',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=280+Sheppard+Ave+E+North+York+ON+M2N+3B1',
};

export const tel = (n: string) => `tel:+1${n.replace(/\D/g, '')}`;

/** 24h hours, Sunday first to match Date.getDay(). null = closed. */
export const hours: { day: string; open: number | null; close: number | null }[] = [
  { day: 'Sunday', open: null, close: null },
  { day: 'Monday', open: 10, close: 18 },
  // CONFIRM: the old site says "12:00 AM - 8:00 PM"; read here as noon.
  { day: 'Tuesday', open: 12, close: 20 },
  { day: 'Wednesday', open: null, close: null },
  { day: 'Thursday', open: 10, close: 18 },
  { day: 'Friday', open: 10, close: 18 },
  { day: 'Saturday', open: 10, close: 16 },
];

export const formatHour = (h: number) =>
  h === 12 ? 'noon' : h > 12 ? `${h - 12} PM` : `${h} AM`;

/** Every "Request an appointment" button goes here. */
export const bookPath = '/contact/#book';
