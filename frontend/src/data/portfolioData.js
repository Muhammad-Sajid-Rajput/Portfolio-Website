import unirideImage from "../assets/images/Uniride.webp";
import pizzaPalaceImage from "../assets/images/Pizza-Palace.webp";
import profileImage from "../assets/images/Profile-Picture.webp";
import novaMindImage from "../assets/images/NovaMind.webp";
import thermaXImage from "../assets/images/ThermaX.webp";
import prepMateImage from "../assets/images/PrepMate.webp";

export const heroContent = {
  name: "Muhammad Sajid",
  role: "Full-Stack Web Developer",
  tagline:
    "Building scalable web applications with clean architecture and exceptional user experiences.",
  summary:
    "Recent B.E. Software Engineering graduate from MUET Jamshoro building full-stack MERN and AI applications. Team lead on ThermaX, a live urban heat platform combining citizen reports, satellite data, and DBSCAN hotspot detection. Open to entry-level Software Developer roles and relocatable to Karachi, Lahore, and Islamabad.",
  image: profileImage,
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const aboutParagraphs = [
  "I'm a recent B.E. Software Engineering graduate from MUET Jamshoro. I build full-stack MERN and AI applications and I am looking for an entry-level Software Developer role.",
  "My expertise spans React, Node.js, Express, Python with FastAPI, MongoDB, REST APIs, JWT authentication, Socket.IO, Redis, and responsive frontend development with Tailwind CSS.",
  "I've built AI-powered platforms integrating Google Gemini API and RAG pipelines, a real-time civic intelligence system with geospatial clustering, and a chatbot platform with streaming, telemetry, and Docker deployment.",
  "I enjoy designing clean architectures, solving real-world problems, and creating applications that balance performance, maintainability, and great user experience.",
];

export const skills = [
  // Languages
  { name: "JavaScript (ES6+)", icon: "logos:javascript", category: "languages" },
  { name: "Python", icon: "logos:python", category: "languages" },
  { name: "SQL", icon: "mdi:database-outline", category: "languages" },
  { name: "HTML5", icon: "devicon:html5", category: "languages" },
  { name: "CSS3", icon: "devicon:css3", category: "languages" },

  // Frontend
  { name: "React", icon: "logos:react", category: "frontend" },
  { name: "Vite", icon: "logos:vitejs", category: "frontend" },
  { name: "Tailwind CSS", icon: "devicon:tailwindcss", category: "frontend" },
  { name: "Leaflet", icon: "simple-icons:leaflet", category: "frontend" },
  { name: "Recharts", icon: "mdi:chart-line", category: "frontend" },

  // Backend
  { name: "Node.js", icon: "logos:nodejs", category: "backend" },
  { name: "Express", icon: "simple-icons:express", category: "backend" },
  { name: "FastAPI", icon: "simple-icons:fastapi", category: "backend" },
  { name: "REST APIs", icon: "mdi:api", category: "backend" },
  { name: "Socket.IO", icon: "simple-icons:socketdotio", category: "backend" },
  { name: "JWT Authentication", icon: "mdi:key-variant", category: "backend" },
  { name: "Redis", icon: "devicon:redis", category: "backend" },
  { name: "BullMQ", icon: "mdi:layers-triple", category: "backend" },

  // Databases
  { name: "MongoDB", icon: "devicon:mongodb", category: "database" },
  { name: "Mongoose", icon: "mdi:leaf", category: "database" },
  { name: "MySQL", icon: "logos:mysql", category: "database" },
  { name: "Pinecone", icon: "mdi:database-search", category: "database" },

  // AI & Data
  { name: "Google Gemini API", icon: "simple-icons:googlegemini", category: "ai" },
  { name: "Groq SDK", icon: "mdi:lightning-bolt-circle", category: "ai" },
  { name: "RAG", icon: "mdi:graph-outline", category: "ai" },
  { name: "DBSCAN Clustering", icon: "mdi:hexagon-multiple-outline", category: "ai" },
  { name: "Google Earth Engine", icon: "mdi:earth", category: "ai" },

  // Tools & Testing
  { name: "Git", icon: "logos:git-icon", category: "tools" },
  { name: "GitHub", icon: "mdi:github", category: "tools" },
  { name: "Docker", icon: "logos:docker-icon", category: "tools" },
  { name: "Postman", icon: "simple-icons:postman", category: "tools" },
  { name: "Selenium", icon: "simple-icons:selenium", category: "tools" },
];

export const projects = [
  {
    id: "thermax",
    featured: true,
    role: "Final Year Project · Team Lead",
    highlight: "Hard part: detecting hotspots with no preset cluster count, solved with haversine DBSCAN plus a 4-check quality gate on citizen reports.",
    title: "ThermaX: Urban Heat Intelligence System",
    dateRange: "Jan 2026 – Nov 2026",
    description:
      "Final year project, team lead. Live platform combining GPS-tagged citizen heat reports, MODIS satellite data, and weather data to detect Urban Heat Island hotspots in Pakistani cities. Python ML service with haversine DBSCAN hotspot detection, a 4-check quality control gate, and Thermal Vulnerability Index scoring. Leaflet heatmap with role-based access for citizens, authorities, and admins.",
    image: thermaXImage,
    liveUrl: "https://therma-x.vercel.app/",
    githubUrl: "https://github.com/Muhammad-Sajid-Rajput/ThermaX",
    technologies: [
      "React (Vite)",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "FastAPI (Python)",
      "DBSCAN",
      "Leaflet",
      "Google Earth Engine",
    ],
  },
  {
    id: "preparation-mate",
    role: "Solo build · Live product",
    highlight: "Turns a student's own PDFs into summaries, quizzes, and a knowledge-gaps dashboard, with mock interviews and ATS resume review.",
    title: "Preparation Mate: AI Study and Career Platform",
    dateRange: "July 2026 – Present",
    description:
      "Full-stack study platform that converts uploaded PDFs into summaries, quizzes, and a knowledge-gaps dashboard. Includes a Mock Interview Simulator with scorecards, a Study Planner Wizard, and an ATS Resume Reviewer with keyword scoring.",
    image: prepMateImage,
    liveUrl: "https://preparation-mate.vercel.app",
    githubUrl: "https://github.com/Muhammad-Sajid-Rajput/Preparation_Mate",
    technologies: [
      "React (Vite)",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Google Gemini SDK",
      "Groq SDK",
      "Cloudinary",
    ],
  },
  {
    id: "novamind-ai",
    role: "Solo build",
    highlight: "Hard part: grounded answers from user documents, solved with an async RAG pipeline using BullMQ, Redis, and Pinecone.",
    title: "NovaMind AI: AI Chatbot Platform",
    dateRange: "June 2026",
    description:
      "AI chatbot with real-time token streaming via Server-Sent Events, stop generation, message versioning, and automatic model fallback. Asynchronous RAG pipeline with BullMQ and Redis parses PDF, DOCX, XLSX, and PPTX files into Pinecone, so answers are grounded in the user's own documents. Dual-token JWT auth with OTP verification and Prometheus metrics.",
    image: novaMindImage,
    liveUrl: "https://novamind.muhammadsajid.dev",
    githubUrl: "https://github.com/Muhammad-Sajid-Rajput/NovaMind",
    technologies: [
      "React (Vite)",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis (Upstash)",
      "Google Gemini API",
      "Pinecone",
      "BullMQ",
      "Docker",
      "JWT",
    ],
  },
  {
    id: "uniride",
    role: "Hackathon team build",
    highlight: "Result: Public Voting Award at Hack For Humanity 2025, with real-time Socket.IO ride matching.",
    title: "UniRide: Student Ride-Pooling Platform",
    dateRange: "Jan 2025 – Feb 2025",
    description:
      "Real-time ride-pooling platform for university students, co-built during a hackathon. Socket.IO live ride-status updates, driver-rider matching, and instant notifications. Public Voting Award at Hack For Humanity 2025.",
    image: unirideImage,
    liveUrl: "https://uniride.sunjay.xyz/",
    githubUrl: null,
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Tailwind CSS",
      "EJS",
    ],
  },
  {
    id: "pizza-palace",
    role: "Solo build",
    highlight: "Dynamic pizza builder, live order tracking, and automated inventory with low-stock email alerts.",
    title: "Pizza Palace: Pizza Ordering Platform",
    dateRange: "Mar 2026 – Apr 2026",
    description:
      "Full-stack pizza ordering app with JWT auth, a dynamic pizza builder, live order tracking, and a role-based admin dashboard. Includes automated inventory management with low-stock email alerts.",
    image: pizzaPalaceImage,
    liveUrl: null,
    githubUrl: "https://github.com/Muhammad-Sajid-Rajput/Pizza-Palace",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
    ],
  },
];

export const achievements = [
  {
    id: "bachelors-software-engineering",
    range: "Dec 2022 – Nov 2026",
    title: "B.E. Software Engineering",
    organization: "Mehran University of Engineering & Technology (MUET), Jamshoro",
    summary:
      "Completed a Bachelor's degree in Software Engineering with a focus on modern software development and practical full-stack projects. CGPA 3.57 through the 7th semester.",
    keyAchievements: [
      "Core coursework: Data Structures & Algorithms, Web Development, Database Systems, OOP, Software Project Management, Human-Computer Interaction, and Artificial Intelligence.",
      "Built full-stack applications showcasing MERN-stack development, AI integration, real-time systems, and geospatial data intelligence, including ThermaX as final year project team lead.",
      "Developed strong foundations in software architecture, algorithms, system design, and collaborative engineering practices.",
    ],
  },
  {
    id: "hack-for-humanity-2025",
    range: "Feb 2025",
    title: "Public Voting Award, Hack For Humanity 2025",
    organization: "DevPost",
    summary:
      "Won the Public Voting Award in a competitive hackathon sprint.",
    keyAchievements: [
      "Co-built 'UniRide', a real-time student ride-pooling platform solving university inter-city commuting.",
      "Implemented bidirectional WebSocket communication via Socket.IO for live ride-status updates and driver-rider matching.",
      "Contributed across API design, EJS frontend templating, MongoDB data modelling, and deployment.",
      "Designed a responsive UI using Tailwind CSS and EJS templates under a tight hackathon deadline.",
    ],
  },
];

export const contactInfo = [
  {
    label: "Email",
    value: "muhammadsajidrajput20@gmail.com",
    href: "mailto:muhammadsajidrajput20@gmail.com",
    icon: "mdi:email-outline",
    tone: "app-primary",
  },
  {
    label: "Phone",
    value: "+92 345 3696819",
    href: "tel:+923453696819",
    icon: "mdi:phone-outline",
    tone: "app-secondary",
  },
  {
    label: "Location",
    value: "Sindh, Pakistan. Relocatable to Karachi, Lahore, and Islamabad",
    href: null,
    icon: "mdi:map-marker-outline",
    tone: "app-tertiary",
  },
];

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-sajid-066248264/",
    icon: "cib:linkedin",
  },
  {
    label: "GitHub",
    href: "https://github.com/Muhammad-Sajid-Rajput",
    icon: "mdi:github",
  },
];
