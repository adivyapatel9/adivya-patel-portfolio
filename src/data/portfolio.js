export const PROFILE = {
  name: 'Adivya Patel',
  shortName: 'AP',
  headline: 'CSE-AIML Student | AI Enthusiast | Content & Creative Technology',
  heroHeading: 'Exploring Technology. Building Skills. Creating Impact.',
  heroIntro:
    'I am a first-year Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy exploring AI-powered technologies, building applications with AI assistance, researching ideas, creating digital content, and developing creative solutions.',
  email: 'adivyapatel9@gmail.com',
  linkedin: 'https://www.linkedin.com/in/adivya-patel-45a1703a0',
  github: 'https://github.com/adivyapatel9',
  assets: {
    resumePdf: {
      url: '/assets/Adivya_Patel_Updated_CV.pdf',
      filename: 'Adivya_Patel_Updated_CV.pdf',
      label: 'Resume / CV',
      placePath: 'public/assets/Adivya_Patel_Updated_CV.pdf',
      contentTypePrefix: 'application/pdf',
    },
    certificatePdf: {
      url: '/assets/InAmigos_Certificate.pdf',
      filename: 'InAmigos_Certificate.pdf',
      label: 'Certificate of Appreciation',
      placePath: 'public/assets/InAmigos_Certificate.pdf',
      contentTypePrefix: 'application/pdf',
    },
    profilePhoto: {
      url: '/assets/profile-photo.jpg',
      placePath: 'public/assets/profile-photo.jpg',
      contentTypePrefix: 'image/',
    },
    projectScreenshot: {
      url: '/assets/promptshield-preview.png',
      fallbackUrl: '/assets/promptshield-concept.jpg',
      placePath: 'public/assets/promptshield-preview.png',
      contentTypePrefix: 'image/',
    },
    heroArtwork: '/assets/hero-tech-artwork.jpg',
  },
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT = {
  paragraphs: [
    'I am a first-year B.Tech student in Computer Science and Engineering (Artificial Intelligence & Machine Learning) at Rustamji Institute of Technology.',
    'My interests include AI tools, prompt engineering, AI-assisted development, content writing, research, data entry, and video editing.',
    'I enjoy exploring emerging technologies, experimenting with AI-powered workflows, and developing practical projects that combine technology and creativity.',
    'I am continuously improving my technical and professional abilities through independent projects, experimentation, and hands-on learning.',
    'I am currently seeking internship and entry-level opportunities where I can contribute, gain practical experience, and grow professionally.',
  ],
  facts: [
    { label: 'Program', value: 'B.Tech. in CSE (AI & ML)' },
    { label: 'Institution', value: 'Rustamji Institute of Technology, Tekanpur' },
    { label: 'Academic Level', value: 'First Year — Currently Pursuing' },
    { label: 'Opportunities', value: 'Internships & Entry-Level Roles' },
  ],
};

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology (B.Tech.)',
    specialization: 'Computer Science & Engineering – Artificial Intelligence and Machine Learning',
    institution: 'Rustamji Institute of Technology (RJIT), Tekanpur',
    status: 'First Year – Currently Pursuing',
    current: true,
  },
  {
    id: 'class-12',
    degree: 'Class XII',
    specialization: 'Central Board of Secondary Education (CBSE)',
    institution: null,
    status: 'Completed',
    current: false,
  },
  {
    id: 'class-10',
    degree: 'Class X',
    specialization: 'Central Board of Secondary Education (CBSE)',
    institution: null,
    status: 'Completed',
    current: false,
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'ai-prompting',
    code: 'Category A',
    title: 'AI Tools & Prompt Engineering',
    level: 'Practical Experience',
    levelTone: 'cyan',
    icon: 'Sparkles',
    toolsLabel: 'Tools',
    tools: ['ChatGPT', 'Google Gemini', 'Claude'],
    capabilitiesLabel: 'Capabilities',
    capabilities: [
      'Complex prompt creation',
      'AI-assisted research',
      'AI-assisted writing',
      'Structured information generation',
      'Productivity workflows',
    ],
  },
  {
    id: 'ai-dev',
    code: 'Category B',
    title: 'AI-Assisted Development',
    level: 'Practical Experience',
    levelTone: 'cyan',
    icon: 'Layers',
    toolsLabel: 'Tools',
    tools: ['Antigravity', 'Lovable'],
    capabilitiesLabel: 'Capabilities',
    capabilities: [
      'Building functional websites and applications using AI assistance',
      'Prompt-based development workflows',
      'Experimenting with AI-assisted application development',
      'Working on practical project demonstrations',
    ],
  },
  {
    id: 'content-research',
    code: 'Category C',
    title: 'Content & Research',
    level: 'Practical Experience',
    levelTone: 'cyan',
    icon: 'FileText',
    toolsLabel: null,
    tools: [],
    capabilitiesLabel: 'Core Skills',
    capabilities: [
      'Content Writing',
      'Copywriting',
      'Content Research',
      'AI-assisted Research',
      'Data Entry',
      'Structured content development',
    ],
  },
  {
    id: 'video-editing',
    code: 'Category D',
    title: 'Video Editing',
    level: 'Practical Experience',
    levelTone: 'cyan',
    icon: 'Film',
    toolsLabel: 'Software',
    tools: ['VN Video Editor', 'CapCut', 'Adobe Premiere Pro', 'DaVinci Resolve'],
    capabilitiesLabel: 'Capabilities',
    capabilities: [
      'Short-form video editing',
      'Reels editing',
      'Transitions and visual effects',
      'Audio synchronization',
      'Colour correction',
    ],
  },
  {
    id: 'programming-tools',
    code: 'Category E',
    title: 'Programming & Development Tools',
    level: 'Foundational',
    levelTone: 'blue',
    icon: 'Terminal',
    wide: true,
    items: [
      { name: 'Python', level: 'Beginner', tone: 'blue' },
      { name: 'C++', level: 'Beginner', tone: 'blue' },
      { name: 'HTML', level: 'Beginner', tone: 'blue' },
      { name: 'CSS', level: 'Beginner', tone: 'blue' },
      { name: 'Git', level: 'Currently Learning', tone: 'amber' },
      { name: 'GitHub', level: 'Currently Learning', tone: 'amber' },
      { name: 'Visual Studio Code', level: 'Currently Learning', tone: 'amber' },
    ],
  },
];

export const FEATURED_PROJECT = {
  name: 'PromptShield',
  title: 'Intelligent Security Firewall for LLM Applications',
  status: 'Demo / Prototype',
  description:
    'PromptShield is a security-focused demonstration project designed to explore protection mechanisms for Large Language Model applications against common prompt-based threats.',
  prototypeNote:
    'PromptShield is currently an exploratory demo/prototype. Not all security detection features are fully implemented, and the application is not intended as a production-ready firewall.',
  focusAreas: [
    'Prompt Injection Detection',
    'Jailbreak Detection',
    'Sensitive Information Leakage',
    'Malicious Instruction Detection',
    'AI Application Security',
  ],
  technologies: ['Python', 'FastAPI', 'AI-assisted development tools'],
  contributions: [
    'Developed a Python and FastAPI backend.',
    'Implemented and tested backend health and system-information endpoints.',
    'Worked on the concept of identifying prompt-based security threats.',
    'Explored frontend integration and application functionality.',
  ],
  liveDemoUrl: 'https://prompt-sentry-shield.lovable.app/',
  githubUrl: 'https://github.com/adivyapatel9',
};

export const EXPERIENCE = {
  organization: 'InAmigos Foundation',
  role: 'Content Writing & Social Awareness Volunteer',
  projects: ['Project SEVA', 'Project Udaan'],
  description:
    'Participated in volunteer initiatives involving assigned content-writing and social-awareness tasks.',
  contributions: [
    'Completed and submitted writing assignments about protecting nature and environmental conservation.',
    'Researched and wrote about effective waste-recycling practices.',
    'Prepared awareness-oriented content encouraging donations to support underprivileged and orphaned children.',
    'Practised structured writing, topic research, and communicating social-impact initiatives.',
  ],
  skillsDeveloped: [
    'Content Writing',
    'Research',
    'Communication',
    'Social Awareness',
    'Information Organization',
  ],
};

export const CERTIFICATION = {
  title: 'Certificate of Appreciation',
  organization: 'InAmigos Foundation',
  recipient: 'Adivya Patel',
  date: '21 April 2026',
  recognition:
    'For being recognized for dedicated efforts and valuable contributions, reflecting a strong sense of responsibility and commitment.',
};
