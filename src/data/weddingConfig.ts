export interface CeremonyEvent {
  id: 'mehendi' | 'haldi' | 'sangeet' | 'muhurtham';
  chapterRoman: string;
  title: string;
  cholaSubtitle: string;
  artStyleBadge: string;
  dateDisplay: string;
  timeDisplay: string;
  isoStart: string;
  isoEnd: string;
  venueName: string;
  venueArea: string;
  city: string;
  mapsQuery: string;
  image: string;
  secondaryImage?: string;
  description: string;
  royalNote: string;
  themeGradient: string;
  accentColor: string;
  confettiColors: string[];
  dressCodeTitle: string;
  dressCodeTip: string;
  swatches: { name: string; hex: string }[];
}

export interface MapLandmark {
  id: string;
  number: number;
  title: string;
  cholaTitle: string;
  xPercent: number;
  yPercent: number;
  ceremoniesSummary: string;
  venueFull: string;
  mapsUrl: string;
  travelTip: string;
  badgeColor: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  funReveal: string;
  reactionImage: string;
}

const base = import.meta.env.BASE_URL;

export const assetUrl = (relativePath: string) => `${base}${relativePath.replace(/^\//, '')}`;

export const WEDDING_CONFIG = {
  brideName: 'Shraddha',
  groomName: 'Vinayaka',
  coupleDisplay: 'Shraddha & Vinayaka',
  hashtag: '#ShraddhaVinayakaCholaVaibhavam',
  datesBanner: '19 – 21 February 2027 • Bengaluru',
  muhurthamIso: '2027-02-21T10:00:00+05:30',
  audioTrackTitle: 'Rathinamo (Female Version)',
  audioSrc: assetUrl('audio/rathinamo-female.mp3'),
  assets: {
    templeGateway2D: assetUrl('assets/chola-2d-temple-gateway.webp'),
    coupleVanakkam2D: assetUrl('assets/couple-2d-chola-vanakkam.webp'),
    coupleMuhurthamRoyal: assetUrl('assets/couple-muhurtham-chola.webp'),
    coupleMehendi2D: assetUrl('assets/couple-2d-mehendi.webp'),
    coupleHaldi2D: assetUrl('assets/couple-2d-haldi.webp'),
    coupleSangeet3D: assetUrl('assets/couple-3d-sangeet.webp'),
    mandapamHero: assetUrl('assets/chola-mandapam-hero.webp'),
    kuthuvilakku3D: assetUrl('assets/chola-kuthuvilakku-3d.webp'),
    kingdomMap: assetUrl('assets/chola-kingdom-map.webp'),
  },
  royalProclamation:
    'By the grace of Brihadeeswarar and the blessings of our elders, we invite you to step back into the golden Chola era—where temple bells chime, jasmine perfumes the breeze, and two hearts unite in timeless celebration.',
  sacredWicks: [
    { id: 0, tamilName: 'Anbu', english: 'Boundless Love' },
    { id: 1, tamilName: 'Arul', english: 'Divine Grace' },
    { id: 2, tamilName: 'Inbam', english: 'Radiant Joy' },
    { id: 3, tamilName: 'Amaithi', english: 'Deep Harmony' },
    { id: 4, tamilName: 'Valam', english: 'Eternal Prosperity' },
  ],
};

export const CEREMONIES: CeremonyEvent[] = [
  {
    id: 'mehendi',
    chapterRoman: 'Chapter I',
    title: 'Royal Mehendi',
    cholaSubtitle: 'Marudhani Mandapam — Artistry of Palms & Laughter',
    artStyleBadge: '2D Storybook Cartoon',
    dateDisplay: 'Friday, 19th February 2027',
    timeDisplay: '11:00 AM Onwards',
    isoStart: '20270219T053000Z',
    isoEnd: '20270219T103000Z',
    venueName: 'Freshco Parties & Convention Center',
    venueArea: 'Haralur Main Road',
    city: 'Bengaluru',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=Freshco+Parties+and+Convention+Center+Haralur+Main+Road+Bengaluru',
    image: WEDDING_CONFIG.assets.coupleMehendi2D,
    description:
      'Kick off the royal festivities in an emerald-and-magenta Chola garden court! Watch intricate lotus and peacock henna bloom, hunt for Vinayaka’s hidden initials, and savour festive treats.',
    royalNote: 'Vibrant beats, mehendi artists, chaat & filter kaapi await!',
    themeGradient: 'linear-gradient(135deg, #0b3b2e 0%, #145a43 55%, #3d1628 100%)',
    accentColor: '#34d399',
    confettiColors: ['#10b981', '#f59e0b', '#ec4899', '#fde047'],
    dressCodeTitle: 'Emerald Grove & Festive Florals',
    dressCodeTip: 'Breezy emerald, lime, teal, or jewel-toned lehengas, kurtas & silk Indo-westerns ready for henna!',
    swatches: [
      { name: 'Temple Emerald', hex: '#0f766e' },
      { name: 'Parrot Silk', hex: '#22c55e' },
      { name: 'Rani Magenta', hex: '#db2777' },
      { name: 'Zari Gold', hex: '#eab308' },
    ],
  },
  {
    id: 'haldi',
    chapterRoman: 'Chapter II',
    title: 'Poolside Haldi',
    cholaSubtitle: 'Manjal Neerattu — Golden Turmeric by the Lotus Pool',
    artStyleBadge: '2D Animated Cartoon',
    dateDisplay: 'Saturday, 20th February 2027',
    timeDisplay: '10:00 AM Onwards',
    isoStart: '20270220T043000Z',
    isoEnd: '20270220T083000Z',
    venueName: 'MG Magnus Miraya Greens',
    venueArea: 'Pool-side Area',
    city: 'Bengaluru',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=Miraya+Greens+Bengaluru',
    image: WEDDING_CONFIG.assets.coupleHaldi2D,
    description:
      'Bask in morning sunshine beside sparkling turquoise waters! Shower Shraddha & Vinayaka in clouds of marigold petals, auspicious haldi blessings, and joyful dhol rhythms.',
    royalNote: 'Sunglasses encouraged — expect playful marigold & haldi splashes!',
    themeGradient: 'linear-gradient(135deg, #5c3404 0%, #8a4f08 50%, #0d4a56 100%)',
    accentColor: '#fbbf24',
    confettiColors: ['#facc15', '#fb923c', '#38bdf8', '#fef08a'],
    dressCodeTitle: 'Sunshine Turmeric & Marigold',
    dressCodeTip: 'Shades of mustard, mango yellow, ivory, and sunset orange in light cottons or festive silks.',
    swatches: [
      { name: 'Kasturi Manjal', hex: '#facc15' },
      { name: 'Marigold Saffron', hex: '#f97316' },
      { name: 'Lotus Aqua', hex: '#06b6d4' },
      { name: 'Sandalwood Ivory', hex: '#fef3c7' },
    ],
  },
  {
    id: 'sangeet',
    chapterRoman: 'Chapter III',
    title: 'Starlit Sangeet',
    cholaSubtitle: 'Isai & Natyam — Royal Night on the Bamboo Lawn',
    artStyleBadge: '3D Pixar-Style Render',
    dateDisplay: 'Saturday, 20th February 2027',
    timeDisplay: '5:00 PM Onwards',
    isoStart: '20270220T113000Z',
    isoEnd: '20270220T173000Z',
    venueName: 'MG Magnus Miraya Greens',
    venueArea: 'Bamboo Lawn',
    city: 'Bengaluru',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=Miraya+Greens+Bengaluru',
    image: WEDDING_CONFIG.assets.coupleSangeet3D,
    description:
      'As twilight falls over illuminated bamboo arches and glowing brass kuthuvilakkus, take the royal stage for electrifying family performances, music, and dancing under the stars!',
    royalNote: 'Bring your best dance moves for an unforgettable evening!',
    themeGradient: 'linear-gradient(135deg, #131b3a 0%, #1e3a4c 50%, #4c1224 100%)',
    accentColor: '#38bdf8',
    confettiColors: ['#eab308', '#14b8a6', '#be123c', '#fef08a'],
    dressCodeTitle: 'Royal Twilight Glitz & Jewel Silks',
    dressCodeTip: 'Peacock sapphire, deep burgundy, antique gold sherwanis, bandhgalas, shimmering sarees & lehengas.',
    swatches: [
      { name: 'Peacock Sapphire', hex: '#0e7490' },
      { name: 'Chola Burgundy', hex: '#7f1d1d' },
      { name: '24k Antique Gold', hex: '#d97706' },
      { name: 'Starlight Champagne', hex: '#fde68a' },
    ],
  },
  {
    id: 'muhurtham',
    chapterRoman: 'Chapter IV',
    title: 'Wedding Muhurtham',
    cholaSubtitle: 'Thirumana Vaibhavam — The Sacred Union',
    artStyleBadge: 'Gilded Chola Royal Art',
    dateDisplay: 'Sunday, 21st February 2027',
    timeDisplay: '10:00 AM (Subha Muhurtham)',
    isoStart: '20270221T043000Z',
    isoEnd: '20270221T090000Z',
    venueName: 'MG Magnus Miraya Greens',
    venueArea: 'Bamboo Lawn',
    city: 'Bengaluru',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=Miraya+Greens+Bengaluru',
    image: WEDDING_CONFIG.assets.coupleMuhurthamRoyal,
    secondaryImage: WEDDING_CONFIG.assets.coupleVanakkam2D,
    description:
      'Amidst auspicious Nadaswaram melodies, Vedic chants, and fragrant mallipoo garlands on the Bamboo Lawn, Shraddha & Vinayaka tie the sacred knot followed by a grand South Indian banana-leaf sadhya feast.',
    royalNote: 'Bless the couple with Akshathai at 10:00 AM sharp, followed by the royal Kalyana Virundhu!',
    themeGradient: 'linear-gradient(135deg, #4a0d0d 0%, #7a1818 55%, #5c3a09 100%)',
    accentColor: '#f59e0b',
    confettiColors: ['#dc2626', '#fbbf24', '#ffffff', '#f97316'],
    dressCodeTitle: 'Classic Chola Kanjeevarams & Silk Veshtis',
    dressCodeTip: 'Traditional Kanjeevaram silk sarees, pattu veshtis & angavastrams, temple jewelry, and rich heritage weaves.',
    swatches: [
      { name: 'Kanjeevaram Crimson', hex: '#991b1b' },
      { name: 'Tanjore Gold', hex: '#eab308' },
      { name: 'Pattu Ivory', hex: '#fffbeb' },
      { name: 'Temple Vermilion', hex: '#dc2626' },
    ],
  },
];

export const MAP_LANDMARKS: MapLandmark[] = [
  {
    id: 'haralur-pavilion',
    number: 1,
    title: 'Freshco Parties & Convention Center',
    cholaTitle: 'Emerald Henna Mandapam',
    xPercent: 22,
    yPercent: 52,
    ceremoniesSummary: 'Mehendi • 19th Feb 2027, 11:00 AM',
    venueFull: 'Freshco Parties & Convention Center, Haralur Main Road, Bengaluru',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Freshco+Parties+and+Convention+Center+Haralur+Main+Road+Bengaluru',
    travelTip: 'Located right off Haralur Main Road — easy cab & valet access to kick off Day 1!',
    badgeColor: '#10b981',
  },
  {
    id: 'miraya-pool',
    number: 2,
    title: 'Pool-side Area • MG Magnus Miraya Greens',
    cholaTitle: 'Royal Temple Lotus Pool',
    xPercent: 50,
    yPercent: 56,
    ceremoniesSummary: 'Haldi • 20th Feb 2027, 10:00 AM',
    venueFull: 'Pool-side Area, MG Magnus Miraya Greens, Bengaluru',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Miraya+Greens+Bengaluru',
    travelTip: 'Lush resort oasis in Bengaluru — follow the marigold torans to the sunlit poolside court.',
    badgeColor: '#eab308',
  },
  {
    id: 'miraya-bamboo',
    number: 3,
    title: 'Bamboo Lawn • MG Magnus Miraya Greens',
    cholaTitle: 'Grand Chola Bamboo Palace',
    xPercent: 78,
    yPercent: 48,
    ceremoniesSummary: 'Sangeet (20th Feb, 5 PM) & Muhurtham (21st Feb, 10 AM)',
    venueFull: 'Bamboo Lawn, MG Magnus Miraya Greens, Bengaluru',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Miraya+Greens+Bengaluru',
    travelTip: 'Surrounded by towering bamboo groves — hosts both our starlit Sangeet and sacred Sunday Muhurtham!',
    badgeColor: '#ef4444',
  },
];

export const COUPLE_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'In the Royal Chola Court, who is the master planner with colour-coded timelines?',
    options: [
      'Shraddha — every detail is crowned to perfection!',
      'Vinayaka — spreadsheets & battle-tested schedules!',
      'Both equally — a true Chola co-regency!',
      'Neither — pure last-minute magic!',
    ],
    correctIndex: 2,
    funReveal: 'A true Chola co-regency! Together they turn big dreams into effortless celebrations.',
    reactionImage: WEDDING_CONFIG.assets.coupleVanakkam2D,
  },
  {
    id: 'q2',
    question: 'At Friday’s Mehendi, how fast will Vinayaka spot his initials hidden in Shraddha’s henna?',
    options: [
      'Under 10 seconds — eagle-eyed Chola prince!',
      'Needs 3 hints & a cup of filter kaapi first',
      'Still searching until Sangeet night!',
      'Claims every swirl looks like a "V"!',
    ],
    correctIndex: 0,
    funReveal: 'Watch him live on 19th Feb at Freshco — the royal challenge is officially on!',
    reactionImage: WEDDING_CONFIG.assets.coupleMehendi2D,
  },
  {
    id: 'q3',
    question: 'When the dhol drops at Saturday’s Starlit Sangeet on the Bamboo Lawn, what happens first?',
    options: [
      'Graceful synchronized twirl straight out of an animated movie',
      'Freestyle hype squad energy with cousins rushing the stage',
      'Romantic melody to "Rathinamo" under the fairy lights',
      'All three back-to-back!',
    ],
    correctIndex: 3,
    funReveal: 'Expect romance, cinematic twirls, AND full-throttle Bamboo Lawn dance-floor energy!',
    reactionImage: WEDDING_CONFIG.assets.coupleSangeet3D,
  },
  {
    id: 'q4',
    question: 'What is the ultimate peace offering in the Shraddha–Vinayaka household?',
    options: [
      'Hot South Indian filter kaapi & crispy dosa',
      'Surprise dessert run at midnight',
      'A spontaneous weekend getaway plan',
      'One look and both burst out laughing first!',
    ],
    correctIndex: 3,
    funReveal: 'Laughter always wins first—though hot filter kaapi & dessert never hurt!',
    reactionImage: WEDDING_CONFIG.assets.coupleHaldi2D,
  },
];

export function buildGoogleCalendarUrl(event: CeremonyEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${WEDDING_CONFIG.coupleDisplay} — ${event.title}`,
    dates: `${event.isoStart}/${event.isoEnd}`,
    details: `${event.cholaSubtitle}\n${event.description}\nDress Code: ${event.dressCodeTitle}`,
    location: `${event.venueArea ? event.venueArea + ', ' : ''}${event.venueName}, ${event.city}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(event: CeremonyEvent): void {
  const location = `${event.venueArea ? event.venueArea + ', ' : ''}${event.venueName}, ${event.city}`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Shraddha & Vinayaka Wedding//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}-shraddha-vinayaka-2027@cholawedding`,
    `DTSTAMP:20261219T060000Z`,
    `DTSTART:${event.isoStart}`,
    `DTEND:${event.isoEnd}`,
    `SUMMARY:${WEDDING_CONFIG.coupleDisplay} — ${event.title}`,
    `DESCRIPTION:${event.cholaSubtitle} - ${event.royalNote}`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Shraddha-Vinayaka-${event.title.replace(/\s+/g, '-')}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
