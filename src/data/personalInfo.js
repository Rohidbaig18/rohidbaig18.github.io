// ─────────────────────────────────────────────────────────────
//  PERSONAL INFO — edit everything about you here.
//
//  Any value left as an empty string ('') counts as "not added yet".
//  Buttons that depend on it still render, but show a short notice
//  instead of opening a broken link. Nothing here is invented:
//  fill in your real details.
// ─────────────────────────────────────────────────────────────

export const personalInfo = {
  name: 'Rohid Baig',
  brand: 'ROHID BAIG.',
  role: 'Freelance Web Developer',
  location: 'Based in India',
  country: 'India',
  availability: 'Available for Freelance Projects',

  heading: 'Building Websites That Help Businesses Grow.',
  description:
    "I'm a freelance web developer creating modern, responsive and visually attractive websites for restaurants, cafés, hotels, clinics, coaching centres and growing businesses. I turn business ideas into professional online experiences that help attract customers and build trust.",

  // ── PHOTO ──────────────────────────────────────────────────
  // Put your portrait in /public/images/ (e.g. rohid.jpg, ideally
  // 900×1100 or larger, portrait orientation) and set the path here (relative, e.g. 'images/rohid.jpg').
  // While this is '', a styled placeholder is shown instead.
  photo: 'images/rohid.webp',
  photoAlt: 'Portrait of Rohid Baig, freelance web developer',

  // ── CONTACT ────────────────────────────────────────────────
  email: 'rohidbaiggvl2000@gmail.com',
  // International format, digits only, no + or spaces (91 = India).
  whatsapp: '917416147720',
  // Pre-filled text for the WhatsApp chat.
  whatsappMessage: "Hi Rohid, I saw your portfolio and I'd like to talk about a website for my business.",

  // Optional: a form service endpoint so the contact form can send
  // messages without opening an email app (Formspree, Web3Forms,
  // Getform…). Example: 'https://formspree.io/f/abcdwxyz'
  formEndpoint: '',

  // ── SOCIAL ─────────────────────────────────────────────────
  github: 'https://github.com/Rohidbaig18',
  linkedin: 'https://www.linkedin.com/in/rohid-baig-4b9b87349/',

  // ── ABOUT ──────────────────────────────────────────────────
  about:
    "I'm Rohid Baig, a passionate developer focused on creating attractive, responsive and functional websites for businesses. I enjoy combining modern design with technology to help local businesses establish a strong online presence.",
  education: 'B.Tech Computer Science and Engineering',
  // Newest first. Keep titles and dates the same as your CV.
  experience: [
    {
      title: 'Full Stack Developer Intern',
      company: 'TensorGo, Hyderabad',
      dates: 'Jan 2025 – Jun 2025, part-time',
      work: 'Built backend APIs and React pages, worked with a database, and tested and fixed bugs.',
    },
  ],
  skills: [
    'Frontend Development',
    'Backend Development',
    'JavaScript',
    'React',
    'Java',
    'Node.js',
    'Database Development',
  ],
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

// Helpers used by the components.
export const links = {
  email: () =>
    personalInfo.email
      ? `mailto:${personalInfo.email}?subject=${encodeURIComponent('Website for my business')}`
      : '',
  whatsapp: () =>
    personalInfo.whatsapp
      ? `https://wa.me/${personalInfo.whatsapp}?text=${encodeURIComponent(personalInfo.whatsappMessage)}`
      : '',
}
