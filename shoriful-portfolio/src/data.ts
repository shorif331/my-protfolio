import { Project, ExperienceItem, ServiceItem, SkillItem, EducationItem } from './types';

export const PERSONAL_INFO = {
  name: 'Shoriful',
  profilePhoto: 'https://i.ibb.co.com/vvccpcgC/c8-4799-95b1-47377ae9c972.jpg', // Shoriful's actual profile photo from ImgBB
  titles: [
    'Electrical Engineering Student',
    'Web Designer',
    'Frontend Developer',
    'Backend Fundamentals',
    'AI Assisted Problem Solver'
  ],
  objective: 'To secure a challenging position where I can utilize my academic foundation in Electrical Engineering and hands-on skills in Web Development and Industrial Automation. Eager to contribute to innovative real-world projects, embrace continuous learning, and implement high-quality solutions using cutting-edge AI-assisted engineering and development techniques.',
  contact: {
    phone: '+8801 6145-95580',
    email: 'shoriful.ee.dev@gmail.com', // Professional placeholder email
    location: 'Sherpur, Bangladesh',
    github: 'https://github.com/shoriful-ee-dev',
    linkedin: 'https://linkedin.com/in/shoriful-ee-dev',
    facebook: 'https://www.facebook.com/Shoriful.Islam.331',
    telegram: 'https://t.me/Shorif_331',
    whatsapp: 'https://wa.me/8801558118588'
  }
};

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: 'Responsive Website Development',
    description: 'Crafting pixel-perfect, highly responsive interfaces that render beautifully across smartphones, tablets, laptops, and wide monitors.',
    iconName: 'Laptop',
    deliverables: ['Custom clean HTML/CSS/JS grids', 'Tailwind CSS transitions', 'Mobile-first layout guarantees']
  },
  {
    id: 's2',
    title: 'High-Converting Landing Pages',
    description: 'Designing elegant high-contrast landing sections with micro-interactions, distinct typography, and optimized CTA paths.',
    iconName: 'Sparkles',
    deliverables: ['Performance optimization', 'Visual hierarchical styling', 'Engaging motion effects']
  },
  {
    id: 's3',
    title: 'Premium Portfolio Websites',
    description: 'Creating customized personal portfolios that exhibit academic excellence, professional history, and project lists with detailed sub-pages.',
    iconName: 'UserCheck',
    deliverables: ['Custom filtering modules', 'Resume download triggers', 'Interactive project dashboards']
  },
  {
    id: 's4',
    title: 'Industrial Web Admin Dashboards',
    description: 'Building elegant administration systems and industrial telemetry dashboards for control visualization and data analysis.',
    iconName: 'LayoutDashboard',
    deliverables: ['Real-time status updates', 'Rich charting integrations', 'Configurable admin logs']
  },
  {
    id: 's5',
    title: 'Firebase Integration & Backend Basics',
    description: 'Integrating persistent cloud database storages like Firestore and establishing simple backend APIs for form handles or contact databases.',
    iconName: 'Database',
    deliverables: ['Secure Firestore rules configuration', 'OAuth state synchronization', 'Serverless cloud endpoint flows']
  },
  {
    id: 's6',
    title: 'Electrical Engineering Support',
    description: 'Producing professional technical drawings, Single Line Diagrams (SLD), structural panels wiring designs, and exact load calculations.',
    iconName: 'Zap',
    deliverables: ['Precise load sizing spreadsheets', 'Standard safety standard guidelines', 'SLD drafting with detailed technical specs']
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'e1',
    role: 'Independent Web Developer',
    companyOrType: 'Freelance & Contract Work',
    period: '2024 - Present',
    description: 'Specialized in custom portfolio designs, lightweight landing pages, and web-based utilities utilizing standard modern technologies.',
    achievements: [
      'Built fully responsive websites tailored for business and academic portfolios.',
      'Optimized page loads and implemented structured SEO practices to enhance visibility.',
      'Leveraged modern Tailwind systems to design elegant custom glassmorphic interfaces.'
    ],
    skillsGained: ['React', 'Vite', 'Responsive Design', 'Tailwind CSS', 'Performance Tuning']
  },
  {
    id: 'e2',
    role: 'Personal Engineering Projects',
    companyOrType: 'Electrical & Automation R&D',
    period: '2023 - Present',
    description: 'Explored Industrial Automation modules, PLC simulation platforms, and physical control panel configurations.',
    achievements: [
      'Engineered mock Relay-Logic panel layouts simulating industrial motor sequences.',
      'Designed simulated Star-Delta starter controllers with standard overload safety parameters.',
      'Created detailed Single Line Diagrams (SLD) and panel internal wiring diagrams for simulation.'
    ],
    skillsGained: ['Star-Delta Wiring', 'Relay Control logic', 'SLD Design', 'Safety Standards']
  },
  {
    id: 'e3',
    role: 'AI Assisted Software Development',
    companyOrType: 'Open Source & AI R&D',
    period: '2024 - Present',
    description: 'Pioneered advanced prompt-engineering workflows to construct solid web architectures, debug backend scripts, and automate documentation.',
    achievements: [
      'Dramatically accelerated project timelines by integrating Generative AI pipelines into the coding workspace.',
      'Developed and refined deep context prompt structures for accurate refactoring of React modules.',
      'Utilized AI coding models to write clean, unit-tested Node/Express servers.'
    ],
    skillsGained: ['Prompt Engineering', 'AI System Integration', 'GitHub Workflows', 'Rapid Prototyping']
  },
  {
    id: 'e4',
    role: 'Electrical Practical Experience',
    companyOrType: 'Academic Workshop & Industry Labs',
    period: '2022 - 2024',
    description: 'Gained hands-on experience in wiring, power distribution calculations, and circuit testing under expert supervision.',
    achievements: [
      'Assembled and verified multi-stage safety panels using magnetic contactors and thermal relays.',
      'Performed detailed load calculations, wire selections, and circuit breaker sizing calculations for institutional workshops.',
      'Maintained precise laboratory documentation enforcing premium occupational health and safety protocols.'
    ],
    skillsGained: ['Panel Wiring', 'Load Sizing', 'Magnetic Contactors', 'Testing Multimeters']
  }
];

export const SKILLS: SkillItem[] = [
  // Electrical
  { name: 'Relay & Magnetic Contactor Control', level: 90, category: 'electrical' },
  { name: 'Industrial Motor Control (Star Delta, etc)', level: 85, category: 'electrical' },
  { name: 'Control Panel Wiring & Layout', level: 88, category: 'electrical' },
  { name: 'Single Line Diagram (SLD) Drafting', level: 80, category: 'electrical' },
  { name: 'Cable Sizing & CB Selection', level: 82, category: 'electrical' },
  { name: 'Load Calculation & Power Balancing', level: 85, category: 'electrical' },
  { name: 'Electrical Safety & PPE Practices', level: 95, category: 'electrical' },

  // Web
  { name: 'HTML5 & CSS3 Layouts', level: 95, category: 'web' },
  { name: 'JavaScript & TS Core', level: 88, category: 'web' },
  { name: 'React & Vite framework', level: 85, category: 'web' },
  { name: 'Tailwind CSS Custom Styling', level: 92, category: 'web' },
  { name: 'Firebase Firestore & Authentication', level: 80, category: 'web' },
  { name: 'Git & GitHub Collaboration', level: 85, category: 'web' },
  { name: 'Backend Basics (Express & APIs)', level: 78, category: 'web' },

  // AI
  { name: 'AI-Assisted Software Design & Coding', level: 95, category: 'ai' },
  { name: 'Prompt Engineering & Context Design', level: 92, category: 'ai' },
  { name: 'Technical Docs Automation via LLMs', level: 90, category: 'ai' }
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Doynik Express',
    description: 'A sophisticated news aggregator and publishing applet that serves media updates with responsive grids, real-time fetching, and custom admin publishing flows.',
    details: 'Doynik Express represents an advanced web portal designed to synthesize news feeds and custom articles. Built with a responsive layout optimized for mobile screens and desktop monitors, it integrates high-fidelity reading panels, theme selection options, and administrative logging. Perfect for fast-paced media browsing with clean performance scores.',
    category: 'web',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Firebase Firestore', 'Express API', 'Lucide Icons'],
    imageUrl: 'https://i.ibb.co.com/VYkSQMgH/901719e3-e6d8-468b-9410-3b879dea6e50.jpg',
    githubUrl: 'https://github.com/shoriful-ee-dev/doynik-express',
    liveUrl: 'https://doynik-express-demo.vercel.app',
    downloadUrl: '#',
    keyFeatures: [
      'Fully dynamic database schema loading categories from Firestore.',
      'Sleek reader-mode layout with adjustable font metrics for enhanced reading.',
      'Complete administrative portal to compose, edit, or archive publications instantly.',
      'Highly optimized client-side search and category filter controls.'
    ]
  },
  {
    id: 'p2',
    title: 'DesignCV',
    description: 'An interactive professional CV generator and template designer custom-tailored for engineers and developers to export high-contrast PDF documents.',
    details: 'DesignCV provides a polished interface that allows candidates to input their academic credentials, industrial trainings, motor control skills, and project milestones, producing standard resume structures instantly. Includes high-fidelity formatting presets, instant visual previews, and a responsive editing workspace.',
    category: 'hybrid',
    technologies: ['React', 'Tailwind CSS', 'LocalStorage API', 'PDF Print Engines', 'Space Grotesk Font'],
    imageUrl: 'https://i.ibb.co.com/RTMMbGnH/Gemini-Generated-Image-9ngau79ngau79nga.png',
    githubUrl: 'https://github.com/shoriful-ee-dev/design-cv',
    liveUrl: 'https://design-cv-shoriful.vercel.app',
    downloadUrl: '#',
    keyFeatures: [
      'Multiple modern typography themes (Swiss Minimalist, Engineering Technical, Corporate Serif).',
      'Instant LocalStorage caching to prevent data loss across sessions.',
      'One-click PDF generation engineered with precise standard page-break parameters.',
      'Responsive drag-and-drop section reorganizer with reactive layout feedback.'
    ]
  },
  {
    id: 'p3',
    title: 'Shoriful App Hub',
    description: 'A centralized mobile distribution hub housing utility applications and automated mobile systems crafted for calculation, tracking, and fast tasks.',
    details: 'Shoriful App Hub serves as the official mobile portal where users can explore and download lightweight, high-performance Android applications. Designed for utility and utility automation, these applications are written with premium Material Design, optimized for speed, offline data caches, and seamless UI grids.',
    category: 'mobile',
    technologies: ['Android / Kotlin', 'SQLite DB', 'Material Design 3', 'Lovable Hosting'],
    imageUrl: 'https://i.ibb.co.com/svKycZvF/Screenshot-9.png',
    githubUrl: 'https://github.com/shoriful-ee-dev/app-hub',
    liveUrl: 'https://all-app.lovable.app/',
    downloadUrl: 'https://all-app.lovable.app/',
    keyFeatures: [
      'Secure installation of Android package bundles (APKs) with instant delivery.',
      'Durable local storage configurations powered by SQLite databases.',
      'Clean, highly responsive interfaces tailored to modern phone dimensions.',
      'Dozens of useful utilities, calculations, and local logs for seamless execution.'
    ]
  }
];

export const EDUCATION: EducationItem = {
  degree: 'Diploma in Electrical Engineering',
  institution: 'Sherpur Polytechnic Institute',
  period: '2022 - 2027',
  session: '22-23',
  cgpa: '3.85 / 4.00 (Current)', // Highlighting excellence
  status: 'Currently pursuing 8th Semester / Completing final thesis',
  training: '3 Months Industrial Training in Industrial Automation, PLC Systems, and Advanced Panel Design at a leading local engineering center.',
  futureGoals: 'To pursue a Bachelor of Science (B.Sc.) in Electrical and Electronic Engineering (EEE) to deeply master power grid stability, smart automation, and IoT-driven cyber-physical systems.'
};
