// =========================================
// PORTFOLIO DATA — Single source of truth
// Update this file to change portfolio content
// =========================================

export const personalInfo = {
  firstName: 'Mahesh',
  lastName: 'Tawar',
  fullName: 'Mahesh Tawar',
  headline: 'Senior Software Engineer | Java Backend & Full Stack',
  tagline: 'Building secure, scalable, high-performance systems with Java 17, Spring Boot, Microservices, MySQL & Redis.',
  bio: 'Java Software Engineer with 2.5+ years of experience shipping 15+ production features across 7 multi-tenant environments using Java 17, Spring Boot, OOP, and MySQL. Secured 50,000+ user accounts with AES/JWE-encrypted OTP pipelines, slashed API latency by 97% (2s → 65ms), led monolithic-to-microservices migration, and architected zero-deployment config-driven engines.',
  philosophy: 'Security and scale are inseparable. I design systems with zero-trust boundaries, defensive input validation, and clean abstractions that protect enterprise data without sacrificing throughput.',
  currentRole: 'Senior Software Engineer (Senior Project Associate I)',
  currentCompany: 'Maharashtra Knowledge Corporation Limited (MKCL)',
  location: 'Pune, India',
  email: 'mahesh28tawar@gmail.com',
  phone: '+91-9923339221',
  resume: 'https://drive.google.com/file/d/1ePBt7U-koaBEmX8RMuTkgNtGogYRVHkT/view?usp=sharing',
  profileImage: '/mahesh-portrait.jpg',
  engineeringImage: '/mahesh-devsecops.jpg',
  social: {
    github: 'https://github.com/maheshtawar',
    linkedin: 'https://www.linkedin.com/in/maheshtawar/',
    portfolio: 'https://maheshtawar.github.io',
  },
  stats: [
    { label: 'Years Experience', value: '2.5+' },
    { label: 'Production Features', value: '15+' },
    { label: 'Certifications', value: '7+' },
    { label: 'Users Impacted', value: '50K+' },
  ],
  exploring: ['System Design', 'AI/ML Integration', 'Cloud Architecture', 'Performance Optimization'],
};

export const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const skills = [
  {
    category: 'Backend',
    icon: '⚙️',
    items: [
      { name: 'Java 17', description: 'OOP, multithreading, and enterprise backend systems' },
      { name: 'Spring Boot', description: 'Production-grade microservices, config-driven engines, and RESTful APIs' },
      { name: 'RESTful APIs', description: 'Designed and shipped 15+ production APIs with batched lookups & graceful fallback' },
      { name: 'Microservices', description: 'Led monolithic-to-microservices migration across 7 multi-tenant environments' },
      { name: 'Spring Security', description: 'OAuth 2.0, RBAC, JWT/JWE authentication, and OTP verification pipelines' },
      { name: 'JDBC / JdbcTemplate', description: 'Custom RowMappers, SQL join refactoring, N+1 query elimination' },
    ],
  },
  {
    category: 'Security & Systems',
    icon: '🛡️',
    items: [
      { name: 'OAuth 2.0 & RBAC', description: 'Role-based access control, token claim validation, session fixation & CSRF defense' },
      { name: 'AES-256 & JWE Encryption', description: 'End-to-end payload and token encryption for OTP flows securing 50,000+ accounts' },
      { name: 'Multi-Tenant Isolation', description: 'Strict boundary enforcement and single-artifact deployment across 7 environments' },
      { name: 'Transaction & Concurrency', description: 'Atomic DB writes, multithreaded chunking, timeout guards, and trigger-based audit trails' },
      { name: 'Zero-Trust API Security', description: 'Client-server validation parity, ownership checks, parameterized SQL injection immunity' },
    ],
  },
  {
    category: 'Database',
    icon: '🗄️',
    items: [
      { name: 'MySQL', description: 'Multi-column indexing, query refactoring, strict-mode subqueries, complex joins' },
      { name: 'Redis', description: 'TTL caching, eviction tuning, OTP flows, and API response optimization' },
      { name: 'Query Optimization', description: 'Eliminated N+1 lookups, consolidated 8+ queries, cut API latency by 97%' },
      { name: 'SQL', description: 'Advanced joins, schema migrations, stored procedures, trigger-based audit logging' },
    ],
  },
  {
    category: 'Frontend',
    icon: '🖥️',
    items: [
      { name: 'Vue.js 3', description: 'Production frontend framework with Composition API and dynamic form rendering' },
      { name: 'PrimeVue', description: 'Component library for enterprise UI and filterable data views' },
      { name: 'React', description: 'Personal projects and portfolio development' },
      { name: 'JavaScript', description: 'ES6+, async patterns, client-side validation parity' },
      { name: 'HTML5 / CSS3', description: 'Semantic markup, responsive design, animations' },
    ],
  },
  {
    category: 'DevOps & Tools',
    icon: '🔧',
    items: [
      { name: 'Git', description: 'Branch governance, merge conflict resolution, and structured code reviews' },
      { name: 'GitLab CI/CD', description: 'Zero deployment incidents across 7 production environments via single-build releases' },
      { name: 'Docker', description: 'Containerized development and deployment workflows' },
      { name: 'Maven', description: 'Build automation and dependency management' },
      { name: 'Nginx & systemd', description: 'Reverse proxy, externalized service runtime configs, and environment routing' },
      { name: 'SLF4J / Logback', description: 'Structured logging, system traceability, and production root cause analysis (RCA)' },
      { name: 'Postman & JUnit 5', description: 'API testing, parameterized unit/integration tests, and edge-case coverage' },
    ],
  },
  {
    category: 'AI / ML',
    icon: '🤖',
    items: [
      { name: 'Python', description: 'Scripting, automation, and ML model integration' },
      { name: 'OpenCV', description: 'Real-time face detection and image processing' },
      { name: 'TensorFlow', description: 'Model training for recognition systems' },
      { name: 'ONNX Runtime', description: 'Optimized model inference for production' },
      { name: 'Hugging Face', description: 'NLP model exploration and experimentation' },
    ],
  },
];

export const experiences = [
  {
    title: 'Senior Software Engineer',
    role: 'Senior Project Associate I · Java Backend & Full Stack',
    company: 'Maharashtra Knowledge Corporation Limited (MKCL)',
    location: 'Pune, India',
    period: 'Jun 2026 – Present',
    type: 'current',
    technologies: ['Java 17', 'Spring Boot', 'MySQL', 'Redis', 'Vue 3', 'Microservices', 'OAuth 2.0'],
    highlights: [
      'Architected a configuration-driven multi-stage intake platform across microservices with dynamic forms, client-server validation parity, document handling, and audit controls — eliminating code changes for new workflow types',
      'Engineered 2 config-driven engines (Notification + Dynamic Scheduler) enabling runtime DB-template, channel-routing, and cron updates without code deployments across Teams, Email, and SMS',
      'Scaled platform internationalization across 13+ countries by replacing hardcoded regional constraints with dynamic hierarchical schemas, DB-driven regex validation, and backward-compatible bulk imports',
      'Accelerated backend throughput via SQL join refactoring (eliminating N+1 queries), multi-column indexing, method consolidation for atomic writes, redundant API call removal, and Redis/TTL cache tuning',
      'Curbed fraudulent registrations with OTP identity verification (mobile + email), Redis caching, JWE encryption, OAuth 2.0/JWT validation, and JUnit edge-case coverage',
      'Built cross-service validation and transactional bulk-processing modules for 1,000+ user transitions using batched API lookups, graceful downstream fallback, and audit trails',
      'Hardened distributed batch reliability via multithreaded chunking, timeout/transaction safeguards, non-blocking async processing, state-based delete protection, and structured-logging RCA',
      'Consolidated multi-profile builds across 4 applications into a single deployable artifact serving 7 production environments via externalized server configs and Nginx, while mentoring 4+ developers via code reviews and CI/CD releases',
    ],
  },
  {
    title: 'Software Engineer – Backend',
    role: 'Project Associate · Backend Developer',
    company: 'MKCL',
    location: 'Pune, India',
    period: 'Jun 2025 – May 2026',
    type: 'milestone',
    technologies: ['Java 17', 'Spring Boot', 'MySQL', 'Redis', 'JUnit 5', 'GitLab CI/CD'],
    highlights: [
      'Cut API latency by 97% (2s → 65ms) for 500+ daily active centers by implementing server-side pagination, indexed SQL queries, and parallel data fetching',
      'Architected a dynamic tax-compliant receipt service with QR generation and GST calculation engines, enforcing multi-tenant data isolation across 4 organizational units',
      'Enabled 10,000+ legacy users to transition across 5 tenant environments by applying the Strategy design pattern with backward-compatible fallback workflows',
      'Achieved zero deployment incidents across 5 tenant profiles by owning GitLab CI/CD release management, branch management, smoke testing, and post-release health checks',
      'Delivered an RBAC-enforced admin platform with CDN-backed document pipelines, media processing, version history, and JUnit-validated access controls',
    ],
  },
  {
    title: 'Junior Software Engineer',
    role: 'Project Trainee · Software Engineer',
    company: 'MKCL',
    location: 'Pune, India',
    period: 'Mar 2024 – May 2025',
    type: 'start',
    technologies: ['Java', 'Spring Boot', 'MySQL', 'JDBC', 'Microservices'],
    highlights: [
      'Eliminated ~80% of manual operational overhead by engineering an automated multi-cadence job scheduler (biweekly/monthly/yearly) verified with JUnit parameterized tests',
      'Secured authentication for 50,000+ users by implementing OTP-based credential recovery with AES encryption, password-history enforcement, and unit-tested services',
      'Engineered a zero-data-loss cascading cleanup pipeline using transactional deletes, trigger-based audit logging, and point-in-time recovery',
      'Reduced profile page load time by consolidating 8+ backend queries into optimized JDBC/JdbcTemplate calls with custom RowMappers across 7 data tabs',
      'Migrated 10+ schedulers from monolithic architecture to a dedicated microservice with Spring profile-based tenant isolation and post-migration production monitoring',
    ],
  },
];

export const projects = [
  {
    title: 'Face Recognition Attendance System',
    subtitle: 'Python · OpenCV · MySQL',
    description: 'AI-powered attendance system using face recognition. Captures and identifies faces in real-time, logging attendance automatically with a MySQL backend.',
    problem: 'Manual attendance tracking was time-consuming and prone to proxy attendance.',
    solution: 'Built a real-time face recognition system using OpenCV that automatically identifies and logs attendance to a MySQL database.',
    architecture: ['Python App', 'OpenCV', 'Face Recognition Model', 'MySQL Database', 'Tkinter UI'],
    keyFeatures: [
      'Real-time face detection and recognition',
      'Automatic attendance logging',
      'MySQL backend for data persistence',
      'Desktop GUI built with Tkinter',
    ],
    github: 'https://github.com/maheshtawar/face-recognition-attendance-system',
    demo: 'https://youtu.be/XvSJLnrZtmo?si=xwiiu48wmmSY_AeO',
    tags: ['Python', 'OpenCV', 'MySQL', 'AI', 'Tkinter'],
    category: 'AI/ML',
    featured: true,
  },
  {
    title: 'Portfolio Website',
    subtitle: 'React · Vite · GSAP',
    description: 'Premium personal portfolio with cinematic animations, interactive elements, and a responsive design showcasing projects and experience.',
    problem: 'Needed a professional web presence that demonstrates frontend engineering skills beyond just a resume.',
    solution: 'Built a React-based portfolio with scroll-driven animations, interactive sections, and clean architecture.',
    architecture: ['React 19', 'Vite', 'GSAP', 'CSS3', 'GitHub Pages'],
    keyFeatures: [
      'Interactive scroll animations',
      'Dark/light theme system',
      'Responsive design for all devices',
      'Terminal emulator easter egg',
    ],
    github: 'https://github.com/maheshtawar/maheshtawar.github.io',
    demo: 'https://maheshtawar.github.io',
    tags: ['React', 'Vite', 'GSAP', 'CSS3'],
    category: 'Frontend',
    featured: true,
  },
  {
    title: 'Image to PDF Converter',
    subtitle: 'Python · Tkinter Desktop App',
    description: 'Desktop application to batch convert images to PDF with drag-and-drop support, custom ordering, and quality settings.',
    problem: 'Converting multiple images to a single PDF required online tools with size limits and privacy concerns.',
    solution: 'Built an offline desktop tool with drag-and-drop, batch processing, custom ordering, and quality controls.',
    architecture: ['Python App', 'Tkinter UI', 'Pillow', 'ReportLab'],
    keyFeatures: [
      'Batch image to PDF conversion',
      'Drag-and-drop file support',
      'Custom page ordering',
      'Adjustable quality settings',
    ],
    github: 'https://github.com/maheshtawar/Image2PDF_Converter',
    demo: null,
    tags: ['Python', 'Tkinter', 'PDF', 'Desktop'],
    category: 'Utility',
    featured: false,
  },
];

export const certificates = [
  {
    name: 'Redis Associate Developer — Certified Professional',
    issuer: 'Redis',
    color: '#d82c20',
    link: 'https://credentials.redis.io/5d3b6e4e-b321-45d4-a87b-6659345bc05e#acc.y68a1ecu',
    credentialId: '5d3b6e4e-b321-45d4-a87b-6659345bc05e',
    flagship: true,
  },
  {
    name: 'MySQL 8.0 Database Developer — Oracle Certified Professional',
    issuer: 'Oracle',
    color: '#f03e2f',
    link: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=C7A1868F1DE802DDBEA32539DA3D10CB2134500833224F4B5ABD322690FA0154',
    flagship: true,
  },
  {
    name: 'Full Stack Development — DNExT',
    issuer: 'MKCL',
    color: '#10b981',
    link: 'https://drive.google.com/file/d/1QiCmcYk6trNf03jt0kVUbmsRa3nqzx4m/view?usp=drive_link',
  },
  {
    name: 'MTA: Introduction to Programming using JavaScript',
    issuer: 'Microsoft',
    color: '#0078d4',
    link: 'https://www.certiport.com/Portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=396&cvid=4hTlskh/u3Ta8HB/QMQeOw==',
  },
  {
    name: 'Python Object-Oriented Programming',
    issuer: 'LinkedIn Learning',
    color: '#0a66c2',
    link: 'https://www.linkedin.com/learning/certificates/fa77b1274195788b73bb07bb6033a95f84d10ccb6d8ffdc00d1ac5117af2f4b5',
  },
  {
    name: 'Django Web Framework',
    issuer: 'Great Learning',
    color: '#092e20',
    link: 'https://verify.mygreatlearning.com/verify/JVWEYYZR',
  },
  {
    name: 'Android Studio Essential Training',
    issuer: 'LinkedIn Learning',
    color: '#3ddc84',
    link: 'https://www.linkedin.com/learning/certificates/7f154cb2a93e652f78d53120eace9ff8f141e9f78047c067082cf55ef4cd31be',
  },
];

export const education = [
  {
    degree: 'M.Sc. in Computer Science (8.83 CGPA)',
    institution: 'Sinhgad College of Science, Pune',
    period: 'Aug 2021 – Aug 2023',
    grade: '8.83 CGPA',
  },
  {
    degree: 'B.Sc. in Computer Science (89.05% Distinction)',
    institution: 'Sinhgad College of Science, Pune',
    period: 'Jun 2018 – Aug 2021',
    grade: '89.05% Distinction',
  },
];

export const engineeringProcess = [
  { step: 'API Design', description: 'RESTful endpoints with client-server validation parity, versioning, and OAuth 2.0/RBAC', icon: '📡' },
  { step: 'Service Architecture', description: 'Clean OOP service layer using Strategy, Factory, and config-driven patterns', icon: '🧠' },
  { step: 'Caching', description: 'Redis TTL caching & eviction tuning for OTP flows and high-traffic APIs', icon: '⚡' },
  { step: 'Database', description: 'Multi-column indexing, N+1 query elimination, multi-tenant isolation, audit logging', icon: '🗄️' },
  { step: 'Testing & RCA', description: 'JUnit 5 parameterized & edge-case coverage, structured logging, and production RCA', icon: '🧪' },
  { step: 'Deployment', description: 'Single-artifact GitLab CI/CD pipelines across 7 environments with zero incidents', icon: '🚀' },
];

export const terminalCommands = {
  help: `Available commands:
  about      — Who am I
  skills     — Technical skills
  experience — Work history
  projects   — Featured projects
  education  — Academic background
  contact    — Get in touch
  security   — Secure system architecture & practices
  messages   — View logged contact messages
  excel      — Export contact messages to Excel (.csv)
  resume     — Download resume
  clear      — Clear terminal`,
  about: `Mahesh Tawar
━━━━━━━━━━━━━━━━━━━━
Senior Software Engineer (Java Backend & Full Stack)
MKCL, Pune · 2.5+ Years Experience

7 Multi-Tenant Environments
15+ Production Features Shipped
50,000+ Users Impacted`,
  skills: `Technical Skills
━━━━━━━━━━━━━━━━━━━━
Backend:   Java 17 · Spring Boot · RESTful APIs · Microservices · OAuth 2.0 · RBAC
Database:  MySQL · Redis · Query Optimization · Indexing · Caching
Frontend:  Vue.js 3 · React · PrimeVue · JavaScript
DevOps:    Git · GitLab CI/CD · Docker · Nginx · systemd · Maven
Testing:   JUnit 5 · Integration Testing · Postman · SLF4J/Logback
AI/ML:     Python · OpenCV · TensorFlow · ONNX Runtime`,
  experience: `Career Journey
━━━━━━━━━━━━━━━━━━━━
▸ Senior Software Engineer — MKCL (Jun 2026 – Present)
  Senior Project Associate I · Java Backend & Full Stack

▸ Software Engineer – Backend — MKCL (Jun 2025 – May 2026)
  Project Associate · Backend Developer

▸ Junior Software Engineer — MKCL (Mar 2024 – May 2025)
  Project Trainee · Software Engineer`,
  projects: `Featured Projects
━━━━━━━━━━━━━━━━━━━━
▸ Face Recognition Attendance System
  Python · OpenCV · MySQL · AI

▸ Portfolio Website
  React · Vite · GSAP

▸ Image to PDF Converter
  Python · Tkinter · Desktop`,
  education: `Education
━━━━━━━━━━━━━━━━━━━━
▸ M.Sc. Computer Science (8.83 CGPA)
  Sinhgad College of Science, Pune (2021–2023)

▸ B.Sc. Computer Science (89.05% Distinction)
  Sinhgad College of Science, Pune (2018–2021)`,
  contact: `Contact Information
━━━━━━━━━━━━━━━━━━━━
Email:    mahesh28tawar@gmail.com
Phone:    +91-9923339221
GitHub:   github.com/maheshtawar
LinkedIn: linkedin.com/in/maheshtawar
Location: Pune, India

Open to new opportunities!`,
  resume: `Opening resume...
→ /Mahesh_Tawar.pdf`,
  whoami: `Mahesh Tawar — Senior Software Engineer (Java Backend & Full Stack)
Building secure, scalable systems with Java 17, Spring Boot, Microservices, MySQL & Redis.`,
};
