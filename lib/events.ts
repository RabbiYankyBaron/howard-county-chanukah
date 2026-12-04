// Howard County Chanukah 2026 — events for Dec 4–12 (the Chanukah window).
// Sourced from the Chabad of Ellicott City master events calendar.

export type ChanukahEvent = {
  id: string;
  title: string;
  description: string;
  date: string; // MM/DD/YYYY
  time: string;
  location: string;
  mapQuery?: string; // for Google Maps link; omit when address is RSVP-only
  image?: string; // local path under /public
  host: string;
  phone?: string;
  email?: string;
  rsvp?: string;
  tag?: string; // audience / type chip
  featured?: boolean;
};

export const EVENTS: ChanukahEvent[] = [
  {
    id: 'first-light-shabbat',
    title: 'First Friday "First Light" Shabbat Dinner',
    description:
      'Welcome Shabbat and the very first night of Chanukah with CYP Columbia — great food, l’chaims, and warm company. No experience needed, just come as you are.',
    date: '12/4/2026',
    time: '4:15 PM',
    location: 'Address provided upon RSVP',
    image: '/images/events/firstlight.png',
    host: 'Chabad Young Professionals Columbia',
    phone: '(410) 370-2397',
    email: 'rabbi@youngjewishcolumbia.com',
    rsvp: 'https://www.youngjewishcolumbia.com/tools/events/register_cdo/eventid/24351',
    tag: 'Young Professionals',
  },
  {
    id: 'chanuka-pajamaka',
    title: 'Chanuka Pajamaka',
    description:
      'A fun second-night family celebration — food, crafts, games and more. Come dressed in your favorite pajamas!',
    date: '12/5/2026',
    time: '6:00 PM',
    location: 'Lubavitch Center, 770 Howes Ln, Columbia, MD 21044',
    mapQuery: '770 Howes Ln, Columbia, MD 21044',
    image: '/images/events/pajamaka.jpeg',
    host: 'Chabad Lubavitch of Howard County',
    phone: '(410) 370-2397',
    email: 'info@jewishhowardcounty.com',
    rsvp: 'https://www.jewishhowardcounty.com/tools/events/register_cdo/eventid/24424',
    tag: 'Families',
  },
  {
    id: 'chanukah-on-ice',
    title: 'Chanukah on Ice',
    description:
      'Celebrate Chanukah with an evening of ice skating, a public menorah lighting, and a festive party for the whole community.',
    date: '12/6/2026',
    time: '4:30 PM',
    location: 'Color Burst Park, 6100 Merriweather Dr, Columbia, MD 21044',
    mapQuery: '6100 Merriweather Drive, Columbia, MD 21044',
    image: '/images/events/chanukahonice.png',
    host: 'Chabad Lubavitch of Howard County',
    phone: '(410) 370-2397',
    email: 'info@jewishhowardcounty.com',
    rsvp: 'https://www.jewishhowardcounty.com/tools/events/register_cdo/eventid/24352',
    tag: 'Everyone',
    featured: true,
  },
  {
    id: 'foodies-feast',
    title: 'Jewish Foodies & Kibbitzers — Chanukah Feast',
    description:
      'Celebrate the Festival of Lights with a special spread — crispy latkes, sufganiyot, and fried delicacies from Jewish communities around the world. Great food, great stories, great company. No one turned away for lack of funds.',
    date: '12/07/2026',
    time: '11:30 AM',
    location: 'Lubavitch Center, 770 Howes Ln, Columbia, MD 21044',
    mapQuery: '770 Howes Ln, Columbia, MD 21044',
    image: '/images/events/foodies.png',
    host: 'Chabad of Ellicott City',
    phone: '410-936-6065',
    email: 'Info@ChabadEllicottCity.com',
    rsvp: 'https://www.chabadellicottcity.com/tools/events/register_cdo/eventid/23396',
    tag: 'Everyone',
  },
  {
    id: 'gelt-drop',
    title: 'Menorah Lighting & The Great Chanukah Gelt Drop!',
    description:
      'Enjoy a "Gelt Drop" from on high in Laurel, a grand public menorah lighting, and — new this year — Chanukah light-up balloons! Fun for the whole family.',
    date: '12/9/2026',
    time: '5:00 PM',
    location: 'Laurel Branch Library, 507 7th St, Laurel, MD 20707',
    mapQuery: '507 7th Street, Laurel, MD 20707',
    host: 'Chabad of Greater Laurel',
    phone: '240-242-7770',
    email: 'rabbi@chabadlaurel.org',
    rsvp: 'https://www.facebook.com/events/1085140697872674',
    tag: 'Everyone',
    featured: true,
  },
  {
    id: 'rosh-chodesh-society',
    title: 'Rosh Chodesh Society — Lesson 2',
    description:
      'A thought-provoking women’s class exploring Eve and Adam’s story to uncover the psychology of temptation, human nature, and self-perception, with Morah Chanie Baron.',
    date: '12/9/2026',
    time: '7:30 PM',
    location: 'Lubavitch Center, 770 Howes Ln, Columbia, MD 21044',
    mapQuery: '770 Howes Ln, Columbia, MD 21044',
    image: '/images/events/roshchodesh.png',
    host: 'Chabad Lubavitch of Howard County',
    email: 'info@jewishhowardcounty.com',
    rsvp: 'https://www.jewishhowardcounty.com/tools/events/register_cdo/eventid/24100',
    tag: 'Women',
  },
  {
    id: 'house-party-game-night',
    title: 'Chanukah House Party — Game Night Edition',
    description:
      'Join CYP Columbia for a Chanukah house party featuring game night, fresh artisan pizza, cocktails, and donuts!',
    date: '12/10/2026',
    time: '8:00 PM',
    location: 'Address provided upon RSVP',
    image: '/images/events/househparty.png',
    host: 'Chabad Young Professionals Columbia',
    phone: '(410) 370-2397',
    email: 'rabbi@youngjewishcolumbia.com',
    rsvp: 'https://www.youngjewishcolumbia.com/tools/events/register_cdo/eventid/24391',
    tag: 'Young Professionals',
  },
  {
    id: 'hickory-ridge-lighting',
    title: 'Hickory Ridge Village Center Menorah Lighting',
    description:
      'Bring the whole family for a joyful Chanukah celebration with a public menorah lighting, festive music, and delicious doughnuts!',
    date: '12/11/2026',
    time: '12:30 PM',
    location: 'Hickory Ridge Village Center, 6480 Freetown Rd, Columbia, MD 21044',
    mapQuery: '6480 Freetown Rd, Columbia, MD 21044',
    image: '/images/events/hickoryridge.png',
    host: 'Chabad Lubavitch of Howard County',
    phone: '(410) 370-2397',
    email: 'info@jewishhowardcounty.com',
    rsvp: 'https://www.jewishhowardcounty.com/tools/events/register_cdo/eventid/24403',
    tag: 'Everyone',
    featured: true,
  },
  {
    id: 'ec-50plus-party',
    title: 'Ellicott City 50+ Center Pre-Chanukah Party',
    description:
      'Celebrate the magic of the menorah with stories of the Maccabees, music, games, and kosher jelly donuts — with Rabbi Baron, in partnership with the Howard County Office on Aging. Free admission.',
    date: '12/4/2026',
    time: '11:00 AM–12:00 PM',
    location: 'Ellicott City 50+ Center, 9401 Frederick Rd, Ellicott City, MD 21042',
    mapQuery: '9401 Frederick Rd, Ellicott City, MD 21042',
    host: 'Chabad of Ellicott City',
    phone: '443-676-3837',
    email: 'info@chabadellicottcity.com',
    rsvp: 'https://www.chabadellicottcity.com/tools/events/register_cdo/eventid/24194',
    tag: '50+',
  },
  {
    id: 'heartland-senior',
    title: 'Heartland Senior Living Chanukah Celebration',
    description:
      'A fun-filled morning of latkes and doughnuts, giveaways and prizes, and a visit from Judah the Maccabee — music, light, and community spirit. Free and open to all.',
    date: '12/6/2026',
    time: '1:00–2:00 PM',
    location: 'HeartLands Senior Living, 3004 North Ridge Road, Ellicott City, MD 21043',
    mapQuery: '3004 North Ridge Road, Ellicott City, MD 21043',
    host: 'Chabad of Ellicott City',
    phone: '443-676-3837',
    email: 'info@chabadellicottcity.com',
    rsvp: 'https://www.chabadellicottcity.com/tools/events/register_cdo/eventid/23756',
    tag: 'Seniors',
  },
  {
    id: 'main-street',
    title: 'Main Street Chanukah Celebration',
    description:
      'Celebrate in the heart of Historic Main Street with a fire show, live music, crafts, inflatables, traditional Chanukah treats, and Judah the Maccabee. All are welcome — bring the whole family!',
    date: '12/8/2026',
    time: '6:00–7:00 PM',
    location: 'Log Cabin, 8358 Frederick Rd, Ellicott City, MD 21043',
    mapQuery: '8358 Frederick Rd, Ellicott City, MD 21043',
    image: '/images/events/mainstreet.jpg',
    host: 'Chabad of Ellicott City',
    phone: '443-676-3837',
    email: 'info@chabadellicottcity.com',
    rsvp: 'https://www.chabadellicottcity.com/tools/events/register_cdo/eventid/23757',
    tag: 'Everyone',
    featured: true,
  },
  {
    id: 'inclusive-lighting',
    title: '2026 Inclusive Chanukah Candle Lighting',
    description:
      'A sensory-friendly candle lighting where everyone belongs — with accommodations so individuals and families of all abilities can experience the joy of Chanukah. Presented by the Chabad of Ellicott City Kindness Hub.',
    date: '12/9/2026',
    time: '5:30–6:30 PM',
    location: "Dorsey's Search Village Center, 4765 Dorsey Hall Dr, Ellicott City, MD 21042",
    mapQuery: '4765 Dorsey Hall Dr, Ellicott City, MD 21042',
    image: '/images/events/inclusive.png',
    host: 'Chabad of Ellicott City',
    phone: '(240) 426-3404',
    email: 'rabbi@chabadellicottcity.com',
    rsvp: 'https://www.chabadellicottcity.com/tools/events/register_cdo/eventid/24397',
    tag: 'Inclusive',
  },
  {
    id: 'dorsey-search',
    title: 'Dorsey Search Chanukah Celebration',
    description:
      'Light up the night with music, a magic show, crafts, giveaways, inflatables, Judah the Maccabee, and latkes & doughnuts for everyone. A joyful family celebration open to all!',
    date: '12/9/2026',
    time: '6:30–7:30 PM',
    location: "Dorsey's Search Village Center, 4765 Dorsey Hall Dr, Ellicott City, MD 21042",
    mapQuery: '4765 Dorsey Hall Dr, Ellicott City, MD 21042',
    image: '/images/events/dorsey.jpg',
    host: 'Chabad of Ellicott City',
    phone: '443-676-3837',
    email: 'info@chabadellicottcity.com',
    rsvp: 'https://www.chabadellicottcity.com/tools/events/register_cdo/eventid/23752',
    tag: 'Everyone',
  },
  {
    id: 'turf-valley',
    title: 'Turf Valley Chanukah Celebration',
    description:
      'An exciting evening at Turf Valley Towne Square with live music, an acrobatic show, crafts, festive foods, inflatables, and Judah the Maccabee. Fun for all ages — everyone is welcome!',
    date: '12/10/2026',
    time: '6:00–7:00 PM',
    location: 'Turf Valley Towne Square, 11095 Resort Road, Ellicott City, MD 21042',
    mapQuery: '11095 Resort Road, Ellicott City, MD 21042',
    image: '/images/events/turfvalley.jpg',
    host: 'Chabad of Ellicott City',
    phone: '443-676-3837',
    email: 'info@chabadellicottcity.com',
    rsvp: 'https://www.chabadellicottcity.com/tools/events/register_cdo/eventid/23753',
    tag: 'Everyone',
  },
];

// Chanukah Houses — community hubs for menorah kits & drop-in celebration.
// NOTE: addresses/hours are placeholders pending confirmation from the directors.
export type ChanukahHouse = {
  name: string;
  neighborhood: string;
  address?: string;
  mapQuery?: string;
  hours?: string;
  blurb: string;
  facebook?: string;
};

export const HOUSES: ChanukahHouse[] = [
  {
    name: 'Ellicott City Chanukah House',
    neighborhood: 'Chabad of Ellicott City',
    address: '9785 Old Frederick Road, Ellicott City, MD 21042',
    mapQuery: '9785 Old Frederick Road, Ellicott City, MD 21042',
    hours: 'Sat, Dec 5 – Thu, Dec 10 · 5:00–7:30 PM nightly',
    blurb:
      'Celebrate at the Ellicott City Chanukah House — nightly menorah lightings, holiday treats, crafts for the kids, and the warm joy of Chanukah with neighbors.',
  },
  {
    name: 'River Hill Chanukah House',
    neighborhood: 'River Hill, Columbia',
    address: '6424 Empty Song Road, Columbia, MD 21044',
    mapQuery: '6424 Empty Song Road, Columbia, MD 21044',
    hours: 'See their Facebook page for nightly times',
    blurb:
      'Maryland’s largest Chanukah light display — thousands of lights and dozens of inflatables lighting up the neighborhood all eight nights. Drive or walk by and soak in the glow!',
    facebook: 'https://www.facebook.com/p/River-Hill-Chanukah-100071257385944/',
  },
];
