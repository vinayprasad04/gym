// Single source of truth for the gym's public details.
// Fill in the empty fields below: anything left empty is hidden on the site
// instead of showing a made-up value.

// The gym opened on 10 October 2015 (confirmed by the owner).
export const openedOn = new Date(2015, 9, 10);
const yearsOpen = Math.floor((Date.now() - openedOn.getTime()) / (365.25 * 24 * 60 * 60 * 1000));

export const site = {
  name: 'Muscle Build Unisex Gym',
  shortName: 'Muscle Build',
  // The site's public address (no trailing slash). Used for SEO metadata,
  // the sitemap and robots.txt. Update when the gym gets its own domain.
  url: 'https://gym.incomegrow.in',
  tagline: 'Build muscle. Lift heavy. Own it.',
  owner: 'Sahil',
  locality: 'Krishan Vihar',
  city: 'New Delhi',

  // Full street address, e.g. 'Plot 12, Main Road, Krishan Vihar, New Delhi 110086'
  address: 'E-2, TN Public School Rd, near Laxmi Dairy, Krishan Vihar, Delhi 110086',
  // Phone with country code, digits only, e.g. '919812345678' (also used for WhatsApp)
  phone: '918800561957',
  email: '',
  // Social profiles (full URLs). Leave empty to hide a link.
  instagram: 'https://www.instagram.com/sahilsheikh123',
  youtube: 'https://www.youtube.com/@sahil_sheikh123',
  facebook: 'https://www.facebook.com/sahil.sheikh.798',

  // e.g. [{ days: 'Mon – Sat', time: '5:30 AM – 10:30 PM' }, { days: 'Sunday', time: 'Closed' }]
  hours: [
    { days: 'Mon – Sat', time: '5:30 AM – 11:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ] as { days: string; time: string }[],

  monthlyFee: 1000,

  // One-line offer shown in the home hero, on the pricing page and in the
  // CTA band on every page. Leave empty ('') to hide it everywhere.
  trialOffer: 'One day free trial',

  // How long the gym has been running, computed from openedOn above
  // (refreshes whenever the site is rebuilt/deployed).
  yearsRunning: `${yearsOpen}+`,

  // Google Maps "Share → Embed a map" src for the gym's listing (contact page)
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13997.751394739416!2d77.0648171871582!3d28.706458100000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d07b6bd2310e5%3A0x2b46703b1cc4fbf2!2sMuscle%20build%20unisex%20gym!5e0!3m2!1sen!2sin!4v1798031071327!5m2!1sen!2sin',
  // Search text for the "Get directions" link
  mapQuery: 'Muscle build unisex gym, Krishan Vihar, New Delhi',
};

export type Trainer = {
  name: string;
  role: string;
  image: string; // real photo in /public/images
  bio: string;
  specialities: string[];
};

// The coaching team, in display order. Photos are real photos supplied by the gym.
export const trainers: Trainer[] = [
  {
    name: 'Sahil',
    role: 'Owner & certified head coach',
    image: '/images/coach-sahil.jpg',
    bio: 'Sahil owns the gym and leads all personal training, from teaching complete beginners the basics to preparing advanced lifters for the stage.',
    specialities: ['Bodybuilding', 'Weightlifting & strength', 'Muscle gain & fat loss', "Women's training"],
  },
  {
    name: 'Manish',
    role: 'Certified trainer',
    image: '/images/coach-manish.jpg',
    bio: 'Manish trains clients across the same specialities as Sahil: checking your form, guiding you through your program and pushing you when you need it.',
    specialities: ['Bodybuilding', 'Weightlifting & strength', 'Muscle gain & fat loss', "Women's training"],
  },
];

// Developer credit shown in the footer of every page.
// Leave any field empty ('') to hide that link.
export const credit = {
  name: 'Vinay Prasad',
  text: 'Want a website like this for your business?',
  portfolio: 'https://portfolio.incomegrow.in',
  phone: '919910277360', // digits only, with country code; used for WhatsApp
  email: 'vinay.qss@gmail.com',
};

export type SocialLabel = 'Instagram' | 'YouTube' | 'Facebook';

// Non-empty social profiles, in display order (footer and contact page).
export const socialLinks: { label: SocialLabel; href: string }[] = [
  { label: 'Instagram' as const, href: site.instagram },
  { label: 'YouTube' as const, href: site.youtube },
  { label: 'Facebook' as const, href: site.facebook },
].filter((s) => s.href);

export function formatPhone(phone: string) {
  const d = phone.replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) return `+91 ${d.slice(2, 7)} ${d.slice(7)}`;
  return phone;
}

export function whatsappLink(text = `Hi ${site.owner}, I want to know more about ${site.name}.`) {
  if (!site.phone) return '';
  return `https://wa.me/${site.phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
}

export type Program = {
  slug: string;
  title: string;
  kicker: string;
  image: string;
  summary: string;
  forWho: string;
  includes: string[];
};

// Personal-training categories. Edit freely: the Training page, the home page
// and the contact form's "interested in" list all read from this array.
export const programs: Program[] = [
  {
    slug: 'beginner',
    title: 'Beginner Foundations',
    kicker: 'Start right',
    image: '/images/women-row.jpg',
    summary:
      'Never touched a barbell? We teach you how to train safely: form on the basic lifts, a simple weekly split, and habits that make results stick.',
    forWho: 'First-timers, or anyone coming back after a long break',
    includes: ['Form coaching on every key lift', 'Beginner-friendly weekly split', 'Basic diet guidance', 'Progress check-ins'],
  },
  {
    slug: 'muscle-gain',
    title: 'Muscle Gain',
    kicker: 'Hypertrophy',
    image: '/images/bicep-curl.jpg',
    summary:
      'Size and shape. Structured hypertrophy training with progressive overload, volume planning and a diet built to help you gain lean mass.',
    forWho: 'Lifters who want visible size and better proportions',
    includes: ['Custom bodybuilding split', 'Progressive overload tracking', 'Bulking diet plan', 'Monthly body measurements'],
  },
  {
    slug: 'fat-loss',
    title: 'Fat Loss & Shredding',
    kicker: 'Get lean',
    image: '/images/coach-row.jpg',
    summary:
      'Lose fat while keeping the muscle you have built. Weight training, smart conditioning and a cutting diet you can actually follow.',
    forWho: 'Anyone who wants to get lean, toned and defined',
    includes: ['Strength + conditioning plan', 'Cutting diet with Indian meals', 'Weekly weigh-ins', 'Posture and core work'],
  },
  {
    slug: 'strength',
    title: 'Strength & Powerlifting',
    kicker: 'Lift heavy',
    image: '/images/barbell-pull.jpg',
    summary:
      'Squat, bench, deadlift. Technique-first coaching and planned programming to push your numbers up safely, rep after rep.',
    forWho: 'Lifters chasing bigger numbers on the big three',
    includes: ['Squat, bench & deadlift technique', 'Periodised strength program', 'Mobility and injury prevention', 'PR testing days'],
  },
  {
    slug: 'women',
    title: "Women's Strength",
    kicker: 'Strong is the goal',
    image: '/images/women-squat.jpg',
    summary:
      'Weight training designed for women: build strength, tone up and feel confident on a gym floor that welcomes everyone.',
    forWho: 'Women of every level, from first day to advanced',
    includes: ['Glute, leg and upper-body focus', 'Toning and strength plans', 'Nutrition guidance', 'Comfortable, respectful coaching'],
  },
  {
    slug: 'physique',
    title: 'Physique & Contest Prep',
    kicker: 'Stage ready',
    image: '/images/back-flex.jpg',
    summary:
      'For serious lifters. Peak-week planning, posing practice and detailed prep for bodybuilding and physique shows.',
    forWho: 'Advanced athletes preparing for a show or photoshoot',
    includes: ['Detailed prep programming', 'Diet and peak-week planning', 'Posing practice', 'Close, frequent check-ins'],
  },
];

export type Facility = { title: string; text: string };

// What the gym has on the floor. Shown on the About page ("Inside the gym")
// and as a short list on the home page. List only what the gym really has.
export const facilities: Facility[] = [
  {
    title: 'State-of-the-Art Equipment',
    text: 'Modern machines and free weights, so you can train every muscle group properly.',
  },
  {
    title: 'Powerlifting Equipment',
    text: 'The kit you need to squat, bench press and deadlift heavy.',
  },
  {
    title: 'Olympic Lifting Platforms',
    text: 'Dedicated platforms for cleans, snatches and heavy pulls.',
  },
  {
    title: 'Deadlift & Olympic Bars',
    text: 'The right barbell for the lift, from heavy deadlifts to Olympic lifting.',
  },
  {
    title: 'Personal Training Area',
    text: `Space set aside for one-on-one sessions with ${site.owner}.`,
  },
  {
    title: 'Cardio Area',
    text: 'Warm up, build stamina or burn fat alongside your weight training.',
  },
  {
    title: 'Stretching Area',
    text: 'Room to warm up, stretch and cool down before and after you lift.',
  },
];

export type Achievement = {
  name: string; // the member who won
  title: string; // e.g. 'Gold, 75 kg Men's Physique'
  event: string; // e.g. 'Delhi State Bodybuilding Championship'
  level: 'local' | 'national';
  year: number;
  image?: string; // optional photo in /public/images, e.g. '/images/winners/rahul-2025.jpg'
};

// Wall of Fame on the Achievements page. Add REAL results only, newest first.
// The wall stays hidden while this list is empty. Example:
//   { name: 'Rahul Kumar', title: 'Gold, 75 kg', event: 'Delhi State Championship', level: 'local', year: 2025 },
export const achievements: Achievement[] = [];
