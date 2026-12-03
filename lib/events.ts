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
    featured: true,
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
    featured: true,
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
];

// Chanukah Houses — community hubs for menorah kits & drop-in celebration.
// NOTE: addresses/hours are placeholders pending confirmation from the directors.
export type ChanukahHouse = {
  name: string;
  neighborhood: string;
  address?: string;
  hours?: string;
  blurb: string;
  facebook?: string;
};

export const HOUSES: ChanukahHouse[] = [
  {
    name: 'River Hill Chanukah House',
    neighborhood: 'River Hill / Clarksville',
    address: undefined, // TODO: confirm address
    hours: undefined, // TODO: confirm open hours
    blurb:
      'Drop by the River Hill Chanukah House for menorah lightings, latkes, dreidels, and a warm community welcome throughout the eight nights.',
  },
  {
    name: 'Ellicott City Chanukah House',
    neighborhood: 'Ellicott City',
    address: undefined, // TODO: confirm address
    hours: undefined, // TODO: confirm open hours
    blurb:
      'Celebrate at the Ellicott City Chanukah House — nightly lightings, holiday treats, crafts for the kids, and the joy of Chanukah with neighbors.',
  },
];
