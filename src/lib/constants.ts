// ─── Parted Salon — Brand Constants ────────────────────────────────────────
// All business data, links, assets, and content in one place.
// Update this file to go live — no other file changes needed for links.

export const BRAND = {
  name: 'Parted',
  tagline: 'Hair that feels like you, only better.',
  address: 'Sipres Street 10, Suiderhof, Windhoek, Namibia',
  phone: '+264 81 280 4247',
  whatsapp: '264812804247', // digits only, no + for wa.me
  email: 'salonparted@gmail.com',
}

// ─── Map Coordinates ────────────────────────────────────────────────────────
// Sipres Street 10, Suiderhof, Windhoek (~approximate centroid)
export const MAP_COORDS = {
  lat: -22.5969,
  lng: 17.0606,
  zoom: 16,
}

// ─── External Links ──────────────────────────────────────────────────────────
export const LINKS = {
  // WhatsApp
  whatsapp:        'https://wa.me/264812804247',
  whatsappInquiry: 'https://wa.me/264812804247?text=Hi%20Parted!%20I%20have%20a%20question%20about%20your%20services.',
  whatsappBridal:  'https://wa.me/264812804247?text=Hi%20Parted!%20I%27d%20like%20to%20enquire%20about%20bridal%20hair.',

  // Fresha — separate Ladies and Men booking pages
  fresha:       'https://www.fresha.com/a/parted-hair-salon-windhoek-sipres-street-10-bys33s1s/booking?menu=true',
  freshaBook:   'https://www.fresha.com/a/parted-hair-salon-windhoek-sipres-street-10-bys33s1s/booking?menu=true',
  freshaLadies: 'https://www.fresha.com/a/parted-hair-salon-windhoek-sipres-street-10-bys33s1s/booking?menu=true',
  freshaMen:    'https://www.fresha.com/a/parted-barbershop-windhoek-10-sipres-street-tst8vyly/booking',

  // Social
  facebook:       'https://www.facebook.com/parted.whk/',
  facebookPhotos: 'https://www.facebook.com/parted.whk/photos/',
  facebookReels:  'https://www.facebook.com/parted.whk/reels/',
  instagram:      'https://www.instagram.com/parted.whk/',

  // Maps
  mapsLink: 'https://maps.google.com/?q=Sipres+Street+10+Suiderhof+Windhoek+Namibia',
  osmLink:  'https://www.openstreetmap.org/?mlat=-22.5969&mlon=17.0606#map=16/-22.5969/17.0606',
}

// ─── Business Hours ──────────────────────────────────────────────────────────
export const HOURS = [
  { day: 'Monday',    hours: '08:00 – 17:00', open: true },
  { day: 'Tuesday',   hours: '08:00 – 17:00', open: true },
  { day: 'Wednesday', hours: '08:00 – 17:00', open: true },
  { day: 'Thursday',  hours: '08:00 – 17:00', open: true },
  { day: 'Friday',    hours: '08:00 – 17:00', open: true },
  { day: 'Saturday',  hours: '08:00 – 13:00', open: true },
  { day: 'Sunday',    hours: 'Closed',         open: false },
]

// ─── Unsplash Demo Images ────────────────────────────────────────────────────
// Real royalty-free images for visual demo. Swap src values for actual Parted photos.
const UNS = 'https://images.unsplash.com/photo'
const Q = '?auto=format&fit=crop&q=80'

export const IMAGES = {
  hero1:    `${UNS}-1560066984-138dadb4c035${Q}&w=1800`,
  hero2:    `${UNS}-1771919336237-4b11b12e0793${Q}&w=1800`,
  about:    `${UNS}-1521590832167-7bcbfaa6381f${Q}&w=900`,
  stylist:  `${UNS}-1537368910025-700350fe46c7${Q}&w=900`,

  // Service category hero images
  svcColor:     `${UNS}-1605497788044-5a32c7078486${Q}&w=700`,
  svcCut:       `${UNS}-1771919336237-4b11b12e0793${Q}&w=700`,
  svcTreatment: `${UNS}-1773240306707-2a07fc569fde${Q}&w=700`,
  svcSpecial:   `${UNS}-1773556663208-a03e86597258${Q}&w=700`,

  // Gallery grid — 12 distinct salon/hair images
  gallery: [
    { src: `${UNS}-1560066984-138dadb4c035${Q}&w=800`, caption: 'Salon atmosphere', category: 'Styling' },
    { src: `${UNS}-1771919336237-4b11b12e0793${Q}&w=800`, caption: 'Professional styling', category: 'Styling' },
    { src: `${UNS}-1605497788044-5a32c7078486${Q}&w=800`, caption: 'Balayage colour work', category: 'Colour' },
    { src: `${UNS}-1773240306707-2a07fc569fde${Q}&w=800`, caption: 'Bright highlights', category: 'Colour' },
    { src: `${UNS}-1773556663208-a03e86597258${Q}&w=800`, caption: 'Finished look', category: 'Cuts' },
    { src: `${UNS}-1521590832167-7bcbfaa6381f${Q}&w=800`, caption: 'Our studio', category: 'Styling' },
    { src: `${UNS}-1537368910025-700350fe46c7${Q}&w=800`, caption: 'Colour transformation', category: 'Colour' },
    { src: `${UNS}-1560066984-138dadb4c035${Q}&w=800`, caption: 'Bridal upstyle', category: 'Special Occasions' },
    { src: `${UNS}-1771919336237-4b11b12e0793${Q}&w=800`, caption: 'Salon interior', category: 'Styling' },
    { src: `${UNS}-1605497788044-5a32c7078486${Q}&w=800`, caption: 'Precision cut', category: 'Cuts' },
    { src: `${UNS}-1773240306707-2a07fc569fde${Q}&w=800`, caption: 'Behind the chair', category: 'Cuts' },
    { src: `${UNS}-1773556663208-a03e86597258${Q}&w=800`, caption: 'Tinted colour', category: 'Colour' },
  ],

  // Tall vs wide flag for masonry layout variety
  galleryMeta: [
    { tall: true  },
    { tall: false },
    { tall: true  },
    { tall: false },
    { tall: false },
    { tall: true  },
    { tall: false },
    { tall: true  },
    { tall: false },
    { tall: true  },
    { tall: false },
    { tall: true  },
  ],
}

// ─── Services ─────────────────────────────────────────────────────────────────
export const SERVICES = [
  {
    category: 'Hair Colour',
    icon: '🎨',
    image: IMAGES.svcColor,
    description: 'Expertly blended colour work from lived-in balayage to vibrant full tints.',
    services: [
      { name: 'Balayage',          description: 'Hand-painted, sun-kissed colour that grows out beautifully.', duration: '2–3 hrs', highlight: true  },
      { name: 'Highlights',        description: 'Classic or foil highlights to brighten and add dimension.',   duration: '1.5–2.5 hrs', highlight: false },
      { name: 'Tint / Full Colour',description: 'Rich, even colour from root to tip. Single or multi-process.', duration: '1–2 hrs', highlight: false },
    ],
  },
  {
    category: 'Cutting & Styling',
    icon: '✂️',
    image: IMAGES.svcCut,
    description: 'Precision cuts and polished styling for every hair type and occasion.',
    services: [
      { name: 'Ladies Cut & Style', description: 'Consultation-led cut with a professional blow-dry finish.', duration: '45–75 min', highlight: true  },
      { name: 'Ladies Styling',     description: 'Blow-dry, set, or style without a cut. Perfect for events.', duration: '30–45 min', highlight: false },
      { name: 'Upstyles',           description: 'Elegant updos for weddings, formals, and special occasions.',  duration: '45–90 min', highlight: false },
    ],
  },
  {
    category: 'Treatments',
    icon: '✨',
    image: IMAGES.svcTreatment,
    description: 'Restorative treatments that transform the health and texture of your hair.',
    services: [
      { name: 'MK Treatment', description: 'Intensive moisture and keratin conditioning treatment.', duration: '60–90 min', highlight: true  },
      { name: 'Botox (Hair)', description: 'Deep-filler for smooth, frizz-free, shiny hair.',       duration: '60–90 min', highlight: false },
      { name: 'Perms',        description: 'From soft waves to defined curls, tailored to you.',     duration: '2–3 hrs',   highlight: false },
    ],
  },
  {
    category: 'Beauty & Extras',
    icon: '💅',
    image: IMAGES.svcSpecial,
    description: 'Finishing touches and beauty add-ons to complete your look.',
    services: [
      { name: 'Parted Beauty', description: "Our signature beauty extras — ask us what's on the menu.", duration: 'Varies',    highlight: true  },
      { name: 'Brow Shaping',  description: 'Defined, sculpted brows to frame your face perfectly.',   duration: '20–30 min', highlight: false },
    ],
  },
  {
    category: 'Junior Menu',
    icon: '🌟',
    image: IMAGES.stylist,
    description: 'Gentle, patient care for our youngest clients.',
    services: [
      { name: 'Kids Cut & Style', description: 'A relaxed, friendly experience for children of all ages.', duration: '30–45 min', highlight: false },
    ],
  },
]

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    name: 'Annika V.',
    rating: 5,
    text: "I've been coming to Parted for over a year and the consistency is incredible. My balayage always looks exactly how I envision it — the team just gets it.",
    service: 'Balayage',
    initials: 'AV',
  },
  {
    name: 'Melissa T.',
    rating: 5,
    text: 'Finally found a salon in Windhoek that does colour the way I like it. The atmosphere is so calm and welcoming. Absolute 5 stars.',
    service: 'Full Colour',
    initials: 'MT',
  },
  {
    name: 'Sandra K.',
    rating: 5,
    text: "Had my hair done for my wedding at Parted and I cannot recommend them enough. The upstyle was flawless from ceremony to midnight.",
    service: 'Bridal Upstyle',
    initials: 'SK',
  },
  {
    name: 'Charmaine N.',
    rating: 5,
    text: "The MK treatment completely changed my hair. It's softer and healthier than it's been in years. I'll never skip it again.",
    service: 'MK Treatment',
    initials: 'CN',
  },
  {
    name: 'Leandi H.',
    rating: 5,
    text: 'Booked via Fresha, was seen on time, and left feeling like a million Namibian dollars. What more could you want?',
    service: 'Cut & Style',
    initials: 'LH',
  },
]

// ─── FAQs ─────────────────────────────────────────────────────────────────────
export const FAQS = [
  {
    question: 'Do I need an appointment, or do you accept walk-ins?',
    answer: 'We strongly recommend booking in advance via Fresha or WhatsApp — our schedule fills up quickly, especially on Fridays and Saturdays. That said, we sometimes have last-minute slots, so feel free to WhatsApp us on the day.',
  },
  {
    question: 'How do I book an appointment?',
    answer: "The easiest way is to book online through Fresha — you can see live availability and confirm your spot instantly. Alternatively, send us a WhatsApp message and we'll get you sorted.",
  },
  {
    question: 'How far in advance should I book for colour services?',
    answer: 'For colour (especially balayage, full tints, or highlights) we recommend booking at least 3–5 days ahead. Colour services require more time, so peak slots go fast.',
  },
  {
    question: 'Do you offer bridal or wedding-day hair?',
    answer: 'Yes! We love doing bridal looks. We recommend booking a trial consultation first so we can perfect the style before the big day. WhatsApp us early to discuss your vision and date.',
  },
  {
    question: "I've never had a colour consultation. What should I expect?",
    answer: "A colour consultation is a relaxed chat about your hair history, lifestyle, and the look you want to achieve. We'll assess your hair's condition and recommend the best approach. Consultations are welcomed — just message us.",
  },
  {
    question: 'What are your opening hours?',
    answer: 'We are open Monday to Friday 08:00 to 17:00, and Saturday 08:00 to 13:00. We are closed on Sundays.',
  },
  {
    question: 'Where are you located?',
    answer: "We are at Sipres Street 10, Suiderhof, Windhoek. You can find us on Google Maps — just search 'Parted Salon Windhoek'.",
  },
  {
    question: 'Do you cater for children?',
    answer: 'Absolutely. We have a Junior Menu designed to make young clients feel comfortable and confident. Friendly cuts and gentle care, always.',
  },
]
