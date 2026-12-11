// Single place for personal details and links.
export const site = {
  name: 'Anbumani P',
  title: 'Software Developer',
  roles: ['Software Developer', 'AI Enthusiast', 'UI/UX Designer'],
  location: 'Perambalur, Tamil Nadu, India',
  email: 'anbumani6936@gmail.com',
  phone: '+91 9789288223',
  github: 'https://github.com/nbumani',
  linkedin: 'https://linkedin.com/in/anbumani-p-861287265',
  // Put your resume PDF at public/resume/Anbumani_P_Resume.pdf (or change this path).
  resume: '/resume/Anbumani_P_Resume.pdf',
  // Optional Formspree endpoint, set in .env as VITE_FORM_ENDPOINT
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
  summary:
    'Entry-level Software Developer with a B.E. in Computer Science and Engineering (2026) and hands-on experience in Python, Java, web development, and Generative AI. Built AI-powered applications during an internship and developed responsive web applications such as SmartPark and Academic-Hub. Passionate about building reliable, user-focused digital solutions.',
}

export const education = {
  degree: 'B.E. Computer Science and Engineering',
  school: 'Kalaignarkarunanidhi Institute of Technology (KIT)',
  years: '2022 – 2026',
  cgpa: '7.39 / 10',
}

export const experience = [
  {
    role: 'Intern Trainee',
    company: 'Ingage Technology Pvt. Ltd.',
    period: 'February 2026 – June 2026',
    points: [
      'Developed AI-powered applications using Python and Generative AI.',
      'Optimized LLM prompts to improve response accuracy and performance.',
    ],
  },
]

export const certifications = [
  { title: 'Python', issuer: 'Infosys Springboard' },
  { title: 'Java', issuer: 'Infosys Springboard' },
]
