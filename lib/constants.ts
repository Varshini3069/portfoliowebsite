export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface StatItem {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  detail: string;
}

export interface SkillItem {
  name: string;
  tooltip: string;
  tag?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  accent: "indigo" | "violet" | "cyan";
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  badge: string;
  responsibilities: string[];
  technologies: string[];
  accent: "indigo" | "violet" | "cyan";
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  features: string[];
  technologies: string[];
  variant: "ai" | "dashboard" | "railway" | "future";
  githubUrl?: string;
  liveDemoUrl?: string;
  isReserved?: boolean;
}

export interface AchievementItem {
  title: string;
  subtitle: string;
  category: "academic" | "technical";
  year?: string;
  icon: "trophy" | "book" | "sparkles" | "cloud" | "award";
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  metricLabel: string;
  metricValue: string;
  highlight?: boolean;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: "app" | "coffee" | "code" | "layers" | "server" | "database";
  accent: "indigo" | "violet" | "cyan";
}

export const PROFILE = {
  fullName: "Varshini Sridhar",
  initials: "VS",
  title: "Software Engineer",
  location: "Chennai, Tamil Nadu, India",
  workAvailability: "Remote / Global",
  email: "varshinisridhar06@gmail.com",
  emailHref: "mailto:varshinisridhar06@gmail.com",
  phoneDisplay: "+91 9962160312",
  phoneHref: "tel:+919962160312",
  linkedinUrl: "https://www.linkedin.com/in/varshinisridhar06",
  linkedinHandle: "varshinisridhar06",
  githubUrl: "https://github.com/Varshini3069",
  githubHandle: "Varshini3069",
  leetcodeUrl: "https://leetcode.com/u/Varshini_Sridhar/",
  leetcodeHandle: "Varshini_Sridhar",
  resumePath: "/resume.pdf",
  resumeDownloadName: "Varshini_Sridhar_Resume.pdf",
  profileImage: "/images/profile.jpg",
  profileImageAlt: "Varshini Sridhar – Software Engineer",
  cgpa: "8.89",
  graduation: "September 2025",
  degree: "B.Tech – Computer Science Engineering",
  college: "Hindustan Institute of Technology and Science, Chennai",
  heroIntro: "HELLO, WORLD! I'M",
  heroRoles: [
    "Software Engineer",
    "Java Developer",
    "Python Developer",
    "Full-Stack Developer",
    "Technology Enthusiast",
  ],
  heroDescription:
    "I am a Computer Science Engineering graduate passionate about building efficient software applications, developing scalable solutions, and exploring innovative technologies. I enjoy transforming ideas into functional applications through programming, problem-solving, and continuous learning.",
  aboutHeading: "Building Ideas Into Digital Solutions",
  aboutParagraphs: [
    "I am a Computer Science Engineering graduate from Hindustan Institute of Technology and Science with a strong foundation in programming and software development.",
    "Through internships and academic projects, I have gained practical exposure to Java, Python, React.js, Django, Spring Boot, REST APIs, and database operations.",
    "I enjoy learning new technologies, solving problems, collaborating with teams, and developing applications that deliver meaningful solutions.",
  ],
  skillPills: [
    "Java",
    "Python",
    "React.js",
    "SQL",
    "Django",
    "Spring Boot",
    "REST APIs",
    "Git",
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Achievements", href: "#achievements", id: "achievements" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const ABOUT_STATS: StatItem[] = [
  {
    value: 8.89,
    decimals: 2,
    label: "CGPA",
    detail: "B.Tech Computer Science Engineering",
  },
  {
    value: 4,
    label: "Internship Experiences",
    detail: "Full-stack, Java, React & Python",
  },
  {
    value: 3,
    label: "Featured Projects",
    detail: "AI/NLP, Analytics UI & Java OOP",
  },
  {
    value: 2025,
    label: "Graduate",
    detail: "September 2025 · Chennai, India",
  },
];

export const HERO_FLOATING_TECH = [
  { name: "Java", color: "#F59E0B", position: "top-6 -left-4 md:-left-8", delay: 0 },
  { name: "Python", color: "#38BDF8", position: "top-20 -right-4 md:-right-10", delay: 0.6 },
  { name: "React", color: "#06B6D4", position: "bottom-24 -left-5 md:-left-10", delay: 1.2 },
  { name: "JavaScript", color: "#FACC15", position: "bottom-6 -right-3 md:-right-8", delay: 1.8 },
  { name: "MySQL", color: "#60A5FA", position: "-top-4 right-14", delay: 0.9 },
  { name: "Django", color: "#34D399", position: "bottom-36 -right-5 md:-right-12", delay: 1.5 },
  { name: "Spring Boot", color: "#4ADE80", position: "top-36 -left-5 md:-left-12", delay: 0.3 },
  { name: "GitHub", color: "#C4B5FD", position: "-bottom-4 left-12", delay: 2.1 },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages used across internships, coursework, and projects.",
    accent: "indigo",
    skills: [
      { name: "Java", tooltip: "Object-oriented application & Spring Boot backend development" },
      { name: "Python", tooltip: "Django full-stack web apps, automation logic & NLP/AI workflows" },
      { name: "JavaScript", tooltip: "Interactive frontend logic, dynamic forms & API integration" },
      { name: "SQL", tooltip: "Relational queries, CRUD workflows & database operations" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Building clean, responsive interfaces and component-driven layouts.",
    accent: "cyan",
    skills: [
      { name: "HTML", tooltip: "Semantic, accessible document structure" },
      { name: "CSS", tooltip: "Modern responsive layouts, flexbox, grid & visual polish" },
      { name: "React.js", tooltip: "Reusable UI components, dynamic dashboards & forms" },
      { name: "Bootstrap", tooltip: "Responsive grid systems & UI components for web apps" },
      { name: "Tailwind CSS", tooltip: "Utility-first styling for modern analytics interfaces" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Server-side modules, role-based access, and RESTful API integration.",
    accent: "violet",
    skills: [
      { name: "Django", tooltip: "Full-stack task management app with Kanban workflows & auth" },
      { name: "Spring Boot", tooltip: "Backend modules & REST APIs for task lifecycle management" },
      { name: "REST API Integration", tooltip: "Connecting frontend clients with backend & public REST APIs" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Structured persistence, CRUD operations, and reliable data handling.",
    accent: "indigo",
    skills: [
      { name: "SQL", tooltip: "Structured querying, passenger records & relational data management" },
      { name: "Database Operations", tooltip: "Integrating apps with relational databases & role-based data access" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    description: "Everyday tools for version control, editing, API testing & collaboration.",
    accent: "cyan",
    skills: [
      { name: "Git", tooltip: "Source control, branching & collaborative development" },
      { name: "GitHub", tooltip: "Repository hosting, code sharing & version tracking" },
      { name: "VS Code", tooltip: "Primary editor for web, Python & JavaScript development" },
      { name: "Postman", tooltip: "API request testing, payload validation & debugging" },
    ],
  },
  {
    id: "additional",
    title: "Additional Skills",
    description: "Computer science fundamentals, problem solving, and interface design.",
    accent: "violet",
    skills: [
      { name: "Object-Oriented Programming", tooltip: "Modular design, encapsulation & clean class architecture" },
      { name: "Data Structures", tooltip: "Core structures for efficient data organization" },
      { name: "Analysis and Design of Algorithms", tooltip: "Structured algorithmic thinking & efficiency" },
      { name: "DBMS", tooltip: "Relational database concepts, normalization & queries" },
      { name: "API Integration", tooltip: "Fetch API consumption & backend endpoint wiring" },
      { name: "Problem Solving", tooltip: "Debugging, root-cause analysis & structured logic" },
      { name: "Application Development", tooltip: "End-to-end delivery from UI to backend integration" },
      { name: "Figma", tooltip: "UI layout planning, visual hierarchy & design collaboration" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "d2r-ai-labs",
    company: "D2R AI LABS",
    role: "Software Developer Intern",
    period: "September 2026 – November 2026",
    location: "Chennai, Tamil Nadu",
    badge: "Full-Stack & Backend",
    accent: "indigo",
    responsibilities: [
      "Built a full-stack task management application with Kanban boards, issue tracking, and custom workflows using Python and Django.",
      "Implemented secure authentication and role-based access for admins, managers, and members, with task assignment, priorities, and due dates.",
      "Developed backend modules for a task management application using Java and Spring Boot.",
      "Implemented REST APIs for task creation, assignment, priorities, due dates, and status updates.",
      "Worked with database integration and role-based access for different users.",
    ],
    technologies: [
      "Python",
      "Django",
      "Java",
      "Spring Boot",
      "REST APIs",
      "Database Integration",
    ],
  },
  {
    id: "revature",
    company: "REVATURE",
    role: "Java Developer Intern",
    period: "December 2025 – August 2026",
    location: "Chennai, Tamil Nadu",
    badge: "Java Engineering",
    accent: "violet",
    responsibilities: [
      "Developed a scalable application using Java with a focus on modular design and efficient data handling.",
      "Designed and implemented an application using Java, applying object-oriented programming principles.",
    ],
    technologies: ["Java", "Object-Oriented Programming"],
  },
  {
    id: "star-watch",
    company: "STAR WATCH TECHNOLOGIES",
    role: "App Developer Intern",
    period: "January 2024 – July 2024",
    location: "Chennai, Tamil Nadu",
    badge: "Frontend & APIs",
    accent: "cyan",
    responsibilities: [
      "Developed web application features and integrated REST APIs for internal request tracking.",
      "Built dynamic forms with validation.",
      "Tested API functionality using Postman.",
    ],
    technologies: ["React.js", "JavaScript", "Bootstrap", "REST APIs", "Postman"],
  },
  {
    id: "hdlc",
    company: "HDLC TECHNOLOGIES",
    role: "Python Developer Intern",
    period: "May 2023 – November 2023",
    location: "Chennai, Tamil Nadu",
    badge: "Python & OOP",
    accent: "indigo",
    responsibilities: [
      "Assisted in developing Python-based applications using OOP concepts and automation logic.",
      "Collaborated with the team to debug issues and improve application performance.",
    ],
    technologies: ["Python"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ai-learning-assistant",
    number: "01",
    title: "Revolutionizing Education with AI Learning Assistants for Visually Impaired",
    shortTitle: "AI Learning Assistant",
    category: "AI / NLP · Accessibility",
    description:
      "Developed an AI-powered web application that generates notes, creates quizzes, and answers user queries using Natural Language Processing.",
    features: [
      "AI-powered learning assistance",
      "Text summarization",
      "Automated question generation",
      "Transfer learning using the T5 transformer model",
      "Hugging Face integration",
      "Accessibility features",
      "Braille note printing for visually impaired users",
    ],
    technologies: ["Python", "NLP", "Hugging Face", "T5 Transformer", "Web Application"],
    variant: "ai",
  },
  {
    id: "dynamic-business-dashboard",
    number: "02",
    title: "Dynamic Business Dashboard",
    shortTitle: "Dynamic Business Dashboard",
    category: "Frontend · Analytics UI",
    description:
      "Built a responsive analytics dashboard to display business revenue and user metrics using modern UI design.",
    features: [
      "Dynamic data visualization",
      "Public REST API integration",
      "Fetch API implementation",
      "Reusable components",
      "Filterable tables",
      "Interactive charts",
      "Responsive interface",
    ],
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs"],
    variant: "dashboard",
  },
  {
    id: "railway-reservation-system",
    number: "03",
    title: "Railway Reservation System",
    shortTitle: "Railway Reservation System",
    category: "Java · OOP & SQL",
    description:
      "Developed a console-based railway booking system implementing core object-oriented programming concepts.",
    features: [
      "Ticket booking",
      "Ticket cancellation",
      "Passenger record management",
      "CRUD operations",
      "Structured program logic",
      "Efficient data processing",
    ],
    technologies: ["Java", "OOP", "SQL"],
    variant: "railway",
  },
  {
    id: "future-project-slot",
    number: "04",
    title: "Future Project Slot",
    shortTitle: "Reserved Slot",
    category: "Coming Soon · Open Slot",
    description:
      "This slot is intentionally reserved for an upcoming project. As new software applications are completed, verified details, architecture previews, and repository links will appear here.",
    features: [
      "Reserved for future completed work",
      "Placeholder kept clean — no fabricated claims",
      "Ready for live demo & GitHub links when supplied",
    ],
    technologies: ["Next Release"],
    variant: "future",
    isReserved: true,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Winner – Gyan Disha Final Year Project Expo 2025",
    subtitle: "Awarded first place for the final year engineering project showcase.",
    category: "academic",
    year: "2025",
    icon: "trophy",
  },
  {
    title: "Literary Club Secretary",
    subtitle: "Led club initiatives, communication, and event coordination across campus.",
    category: "academic",
    year: "2023–2024",
    icon: "book",
  },
  {
    title: "Deputy Cultural Secretary",
    subtitle: "Organized student cultural programs and cross-team activities.",
    category: "academic",
    year: "2024–2025",
    icon: "sparkles",
  },
  {
    title: "Recognized Cloud Practitioner (AWS)",
    subtitle: "Certified foundational knowledge of AWS cloud concepts and services.",
    category: "technical",
    icon: "cloud",
  },
  {
    title: "Multiple Tech Fest Winner",
    subtitle: "Recognized across technical competitions and college tech fests.",
    category: "technical",
    icon: "award",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Hindustan Institute of Technology and Science",
    degree: "B.Tech – Computer Science Engineering",
    location: "Chennai, Tamil Nadu",
    period: "Graduation: September 2025",
    metricLabel: "CGPA",
    metricValue: "8.89",
    highlight: true,
  },
  {
    institution: "Jawahar Vidyalaya Higher Secondary School",
    degree: "HSC – Higher Secondary Certificate",
    location: "Chennai, Tamil Nadu",
    period: "2021",
    metricLabel: "Percentage",
    metricValue: "75%",
  },
  {
    institution: "Jawahar Vidyalaya Higher Secondary School",
    degree: "SSLC – Secondary School Leaving Certificate",
    location: "Chennai, Tamil Nadu",
    period: "2019",
    metricLabel: "Percentage",
    metricValue: "70%",
  },
];

export const COURSEWORK = [
  { name: "Data Structures", code: "CS Core" },
  { name: "Object-Oriented Programming", code: "CS Core" },
  { name: "Analysis and Design of Algorithms", code: "CS Core" },
  { name: "Database Management Systems", code: "Systems" },
  { name: "Java Full Stack", code: "Specialization" },
  { name: "Python Full Stack", code: "Specialization" },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    title: "Software Application Development",
    description:
      "Designing and building structured, maintainable applications focused on real-world problem solving and reliability.",
    icon: "app",
    accent: "indigo",
  },
  {
    title: "Java Development",
    description:
      "Developing modular Java applications applying object-oriented principles, clean class design, and efficient data handling.",
    icon: "coffee",
    accent: "violet",
  },
  {
    title: "Python Development",
    description:
      "Creating Python-based solutions spanning automation logic, OOP applications, Django web apps, and NLP experimentation.",
    icon: "code",
    accent: "cyan",
  },
  {
    title: "Full-Stack Development",
    description:
      "Connecting responsive React.js, Tailwind CSS, or Bootstrap interfaces with Django and Spring Boot backend workflows.",
    icon: "layers",
    accent: "indigo",
  },
  {
    title: "Backend & REST API Development",
    description:
      "Implementing REST APIs, authentication, role-based access control, and validating endpoints thoroughly with Postman.",
    icon: "server",
    accent: "violet",
  },
  {
    title: "Database Integration",
    description:
      "Wiring applications with SQL databases for CRUD operations, structured queries, and consistent record management.",
    icon: "database",
    accent: "cyan",
  },
];
