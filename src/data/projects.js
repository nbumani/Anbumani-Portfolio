// Edit project links here. Leave a URL as '' until you have it:
// the card shows a disabled "Link coming soon" button instead of a fake link.
// `image`: optional screenshot path, e.g. '/screenshots/anvi.png' (put files in public/screenshots/).
const PROFILE = 'https://github.com/nbumani'

export const projects = [
  {
    id: 'anvi-creative',
    name: 'Anvi Creative',
    category: 'Company Website',
    tech: ['React', 'Vite'],
    points: [
      'Developed a responsive company website.',
      'Designed About Us, Services, Portfolio, and Contact sections.',
      'Integrated WhatsApp enquiry functionality.',
      'Deployed on Netlify.',
      'Built reusable React components.',
    ],
    live: 'https://anvicreative.netlify.app/',
    github: '', // add repo URL; falls back to your GitHub profile
    image: '',
  },
  {
    id: 'smartpark',
    name: 'SmartPark',
    category: 'Smart Parking Web Application',
    tech: ['React', 'TypeScript', 'Vite'],
    points: [
      'Developed a smart parking application.',
      'Implemented real-time parking slot monitoring.',
      'Added online booking functionality.',
      'Created a responsive interface.',
      'Deployed on Vercel.',
    ],
    live:  'https://parksmart-seven.vercel.app/',
    github: '',
    image: '',
  },
  {
    id: 'academic-hub',
    name: 'Academic-Hub',
    category: 'Academic Management Web Application',
    tech: [],
    points: [
      'Developed a responsive academic management application.',
      'Designed an intuitive user interface.',
      'Implemented academic workflow and student data management.',
      'Organized academic information into easy-to-navigate sections.',
    ],
    live: 'https://academic-hub-01.vercel.app/',
    github: '',
    image: '',
  },
].map((p) => ({ ...p, githubUrl: p.github || PROFILE, githubIsRepo: Boolean(p.github) }))
