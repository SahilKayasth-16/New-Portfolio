/**
 * Central portfolio content configuration for Sahil Kayasth.
 * Preserves HERO_MEDIA untouched for GlobalScrollBackground and all verified personal data.
 */

export const HERO_MEDIA = {
  src: '/ezgif.com-video-to-webp-converter.webp',
  type: 'webp',
};

export const PROFILE = {
  brand: 'SAHIL KAYASTH',
  footerBrand: 'SAHIL',
  monogram: 'SK',
  name: 'Sahil Kayasth',
  role: 'Full Stack Developer',
  headline: ['Focus', 'Plan. Work.', 'Repeat.'],
  heroIntro:
    "I'm Sahil Kayasth, a passionate Full Stack Developer dedicated to building premium digital experiences that blend artistic creativity with engineering excellence.",
  closingSummary:
    'Designing and developing premium digital experiences for the next generation of the web.',
  portrait: '/Sahil.jpeg',
  resumePath: '/Sahil%20Bharatkumar%20Kayasth%20Resume.pdf',
  resumeFileName: 'Sahil_Bharatkumar_Kayasth_Resume.pdf',
  email: 'sahilk16.sk@gmail.com',
  phone: '+91 8320727731',
  phoneHref: 'tel:+918320727731',
  location: 'Surat, Gujarat, IND',
  locationHref: 'https://maps.app.goo.gl/Ep8WwghPHj41sKkn8',
  github: 'https://github.com/SahilKayasth-16',
  linkedin: 'https://www.linkedin.com/in/sahil-kayasth-388bb2228/',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_DATA = {
  heading: 'My Story',
  subheading: 'Engineering with Passion',
  description:
    'Computer Science Engineering graduate with hands-on experience in Full-Stack Development using the MERN Stack, FastAPI, and modern backend technologies. Skilled in designing scalable web applications, secure REST APIs, role-based authentication systems, and real-time applications. Passionate about solving real-world problems through clean, efficient, and maintainable software while continuously learning modern technologies and system design.',
  boxes: [
    {
      id: 'cgpa',
      title: '8.23 CGPA',
      lines: ['B.E. Computer Science'],
    },
    {
      id: 'projects',
      title: '4 Projects',
      lines: ['Deployed & Working'],
    },
    {
      id: 'certificates',
      title: 'Certificates',
      lines: [
        'Full Stack Development with MERN Stack | SSM Excellence Learning Centre',
        'Microsoft Power BI | Skill Course',
      ],
    },
    {
      id: 'mindset',
      title: 'Disciplined',
      lines: ['Growth Mindset'],
    },
  ],
};

export const SKILLS_DATA = [
  {
    id: 'languages',
    name: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'PHP', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    items: ['React.js', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    name: 'Backend',
    items: ['Node.js', 'Express.js', 'FastAPI', 'PHP'],
  },
  {
    id: 'database',
    name: 'Database',
    items: ['MongoDB', 'Mongoose', 'PostgreSQL', 'MySQL', 'Redis', 'Prisma ORM'],
  },
  {
    id: 'tools',
    name: 'Tools & Deployment',
    items: ['Git', 'GitHub', 'Postman', 'Vercel', 'Render', 'REST APIs'],
  },
];

export const PROJECTS_DATA = [
  {
    id: 'resto-pro',
    title: 'Resto Pro',
    image: '/Resto%20Pro%20Logo.png',
    desc: 'MERN Stack restaurant management with real-time tracking.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.io'],
    github: 'https://github.com/SahilKayasth-16',
    live: 'https://restopro-frontend.vercel.app/',
  },
  {
    id: 'tp-nutrition',
    title: 'TP Nutrition',
    image: '/TP%20Nutrition%20Logo.png',
    desc: 'A fitness trainer portfolio website showcasing transformations & with consultation form attached to it.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    github: 'https://github.com/SahilKayasth-16',
    live: 'https://www.tpnutrition.in/',
  },
  {
    id: 'ai-code-review',
    title: 'AI Code Review Assistant',
    image: '/AI%20Code%20Review%20Assistant%20Logo.png',
    desc: 'A AI integrated platform for freshers and new learners to review their code & improve with the help of AI driven suggestions.',
    tech: ['PostgreSQL', 'Express.js', 'React.js', 'Node.js', 'Groq'],
    github: 'https://github.com/SahilKayasth-16/AI-Code-Review-Assistant',
    live: 'https://ai-assistant-for-code.vercel.app/',
  },
  {
    id: 'quizora',
    title: 'Quizora - Web based Quiz Management & Online Assessment Platform',
    image: '/Quizora.png',
    desc: 'A full-stack online assessment platform with secure JWT authentication, Admin/Student role-based authorization, quiz and question management, timed assessments, and dedicated dashboards.',
    tech: ['PostgreSQL', 'Express.js', 'React.js', 'Node.js', 'Prisma ORM', 'Tailwind CSS'],
    github: 'https://github.com/SahilKayasth-16/Web-Quiz-Management-Online-Assessment-Platform',
    live: 'https://github.com/SahilKayasth-16/Web-Quiz-Management-Online-Assessment-Platform',
  },
  {
    id: 'marketforge',
    title: 'MarketForge - Templates',
    image: '/Market_Forge_Logo.png',
    desc: 'A modern full-stack digital marketplace for browsing, purchasing, and managing downloadable website templates.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/SahilKayasth-16/Template-Marketplace',
    live: 'https://marketforge-templates.vercel.app/',
  },
];

export const EXPERIENCE_DATA = [
  {
    id: 'gyanmirai',
    role: 'Associate Member of Technical Staff | On Site',
    company: 'GyanMirai Technologies',
    period: 'Oct 2026 – Present',
    desc: 'Contribute to the design, development, and maintenance of software applications as part of the technical team.',
    certificate: null,
    isCurrent: true,
  },
  {
    id: 'infotact',
    role: 'Full Stack Developer Intern | Remote',
    company: 'Infotact Solutions',
    period: 'Jul 2026 – Oct 2026',
    desc: 'Developed FleetDash (fleet management) and LedgerGuard (multi-tenant billing and ledger management), full-stack applications built with React, Node.js, Express.js, TypeScript, and MongoDB.',
    certificate: '/certificates/Infotact_Certificate.jpeg',
    isCurrent: false,
  },
  {
    id: 'syntecxhub',
    role: 'Web Developer Intern | Remote',
    company: 'Syntecxhub',
    period: 'Jun 2026',
    desc: 'Worked on individual projects such as Notes App, User Management System, Employee Management System, and Real-time Chat Application using the MERN stack and Socket.io.',
    certificate: '/certificates/Syntecxhub_Certificate.jpeg',
    isCurrent: false,
  },
  {
    id: 'bisag-n',
    role: 'Full Stack Developer Intern | On Site',
    company: 'Bhaskaracharya National Institute for Space Applications and Geo-informatics (BISAG-N)',
    period: 'Jan 2026 – Apr 2026',
    desc: 'Developed a web-based urban planning platform with utility management and an AI chatbot using React (Vite), Python, FastAPI, PostgreSQL with PostGIS, and the Ollama Phi-3 model.',
    certificate: '/certificates/BISAG_Certificate.jpeg',
    isCurrent: false,
  },
  {
    id: 'future-way',
    role: 'Web Developer Intern | On Site',
    company: 'Future Way Institute of Multimedia',
    period: 'Jul 2025',
    desc: 'Engineered a role-based access control system using Laravel for four distinct user types.',
    certificate: '/certificates/FutureWay_Certificate.jpeg',
    isCurrent: false,
  },
];

export const CONTACT_CARDS = [
  {
    id: 'email',
    label: 'Email',
    value: 'sahilk16.sk@gmail.com',
    href: 'mailto:sahilk16.sk@gmail.com',
    external: false,
  },
  {
    id: 'location',
    label: 'Location',
    value: 'Surat, Gujarat, IND',
    href: 'https://maps.app.goo.gl/Ep8WwghPHj41sKkn8',
    external: true,
  },
  {
    id: 'phone',
    label: 'Contact Number',
    value: '+91 8320727731',
    href: 'tel:+918320727731',
    external: false,
  },
];
