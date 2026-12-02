/* ==========================================================================
   PORTFOLIO SCRIPT
   1. Centralized Editable Data (PORTFOLIO_DATA) — Ready for future Admin API
   2. Authentic Language & Social SVG Logo Registry
   3. Section Renderers (Safe DOM construction)
   4. Navigation, Theme Toggle, Hero Choreography, Gallery & Form Validation
   ========================================================================== */

"use strict";

/**
 * Generates clean editorial placeholder artwork (SVG data URI).
 * Replace with real photo/screenshot URLs or Admin Portal API URLs anytime.
 */
function createEditorialArtwork(title, subtitle, accentColor, baseColor) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
      <defs>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${baseColor}"/>
          <stop offset="100%" stop-color="#1E2430"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#bgGrad)"/>
      <circle cx="660" cy="120" r="140" fill="${accentColor}" opacity="0.16"/>
      <circle cx="140" cy="410" r="110" fill="${accentColor}" opacity="0.12"/>
      <rect x="64" y="88" width="96" height="8" rx="4" fill="${accentColor}"/>
      <text x="64" y="275" font-family="sans-serif" font-weight="700" font-size="38" fill="#FFFFFF">${title}</text>
      <text x="64" y="325" font-family="sans-serif" font-size="22" fill="#E6E4DD" opacity="0.88">${subtitle}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* ==========================================================================
   === EDITABLE PORTFOLIO DATA (REPLACE ALL DUMMY CONTENT HERE) ===
   ========================================================================== */
const PORTFOLIO_DATA = {
  brand: "Kevis Mevada",

  hero: {
    greeting: "Hello, I'm",
    name: "Kevis Sunilkumar Mevada",
    role: "Software Engineer ",
    tagline:
      "Passionate about building practical, secure, and maintainable backend and full-stack applications across Java, python, Spring Boot,Django, SQL, and web technologies.",
    statusText: "Ahmedabad, Gujarat · Open to Software Developer Roles",
    portraitSrc: "199579770.jpeg",
    orbitSymbols: [
      { label: "Java", icon: "java" },
      { label: "Python", icon: "python" },
      { label: "C++", icon: "cpp" },
      { label: "Spring", icon: "spring" },
      { label: "Django", icon: "django" },
      { label: "HTML5", icon: "html" },
      { label: "CSS3", icon: "css" },
      { label: "JavaScript", icon: "js" }
    ]
  },

  about: {
    lead: "Software Engineer focused on building practical, secure, and maintainable applications.",
    paragraphs: [
      "I work across Core Java, Spring Boot, Hibernate,django, SQL, and modern web fundamentals (HTML, CSS, and JavaScript), combining strong object-oriented programming and database design with hands-on problem-solving.",
      "Alongside pursuing my Bachelor of Engineering in Computer Engineering, I have taught Java, python, C++ programming to students and completed backend internship training—continuously deepening my craft in RESTful APIs, relational databases, and software engineering best practices."
    ],
    focus: {
      kicker: "Career Objective",
      text: "A fast learner dedicated to reliable, clean backend engineering and databases, and eager to grow into Liferay DXP development."
    },
    skills: [
      {
        category: "Languages",
        items: ["C++", "Java", "Python (Core)", "SQL", "JavaScript"]
      },
      {
        category: "Backend & APIs",
        items: ["Spring Boot", "Hibernate", "django", "RESTful API Design"]
      },
      {
        category: "Web & Core CS",
        items: ["HTML", "CSS", "JS", "OOP", "DBMS"]
      },
      {
        category: "Database & Tools",
        items: ["MySQL", "PostgreSQL", "Git", "GitHub", "Maven", "SDLC"]
      }
    ]
  },

  /* Separate Academic Timeline Section */
  education: [
    {
      period: "07 2023 — 05 2026",
      degree: "Bachelor of Engineering (B.E.) in Computer Engineering",
      institution: "Ahmedabad Institute of Technology",
      location: "Ahmedabad, India",
      highlights: ["Computer Engineering", "OOP & DBMS", "Backend & Web Systems", "SDLC"]
    },
    {
      period: "07 2020 — 05 2023",
      degree: "Diploma in Computer Engineering",
      institution: "Ranchhodlal Chhotalal Technical Institute",
      location: "Ahmedabad, India",
      highlights: ["Core Programming", "C++ & Java Foundations", "Database Concepts"]
    }
  ],

  /* Admin-Portal Ready: Experience Chapters & Verified Certifications (Images ready to swap later) */
  chaptersAndCredentials: [
    {
      id: "exp-qspiders",
      type: "experience",
      badge: "Chapter · Internship",
      period: "Jan 2026 — Mar 2026",
      title: "Java Developer Intern",
      organization: "QSpiders · Ahmedabad, Gujarat",
      summary:
        "Built hands-on Core Java (encapsulation, inheritance, polymorphism, abstraction), practiced SQL CRUD queries, and connected Spring Boot applications to relational databases with thorough debugging.",
      images: [],
      links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/kevismevada/", icon: "linkedin" }
      ]
    },
    {
      id: "exp-cdac",
      type: "experience",
      badge: "Chapter · Teaching",
      period: "Nov 2022 — Feb 2025",
      title: "Lecturer",
      organization: "C-DAC PACE ATC - Icon Academy · Ahmedabad, Gujarat",
      summary:
        "Taught Java programming with a strong focus on OOP, programming fundamentals, and problem-solving—guiding students through hands-on coding exercises and debugging.",
      images: [],
      links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/kevismevada/", icon: "linkedin" }
      ]
    },
    {
      id: "hack-technovation-2026",
      type: "hackathon",
      badge: "Hackathon · 2nd Runner-Up",
      period: "2026",
      title: "TECHNOVATION 2026 — 2nd Runner-Up",
      organization: "Team Lead, Team One Step · GDG on Campus AIT",
      summary:
        "Secured 2nd Runner-Up as Team Lead alongside Rohan Choubey and Kalpesh Prajapati, building an AI/ML & Voice AI solution for real-world problems under strict time constraints.",
      images: [
        {
          src: "assets/technovation-1.jpg",
          alt: "Team One Step winning 2nd Runner-Up at TECHNOVATION 2026",
          caption: "01 · 2nd Runner-Up — TECHNOVATION 2026"
        },
        {
          src: "assets/technovation-2.jpg",
          alt: "TECHNOVATION 2026 award moment with Team One Step",
          caption: "02 · Team One Step at GDG on Campus AIT"
        }
      ],
      links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/kevismevada/", icon: "linkedin" }
      ]
    },
    {
      id: "hack-autonomous-2026",
      type: "hackathon",
      badge: "Hackathon · Grand Finale",
      period: "2026",
      title: "Autonomous Hacks 26 — Grand Finale",
      organization: "Team OneStep · Silver Oak University (GDG Cloud Gandhinagar)",
      summary:
        "Represented Team OneStep at the Grand Finale of the Autonomous Hack 2026 offline hackathon organized by GDG Cloud Gandhinagar and Google Developer Groups Gandhinagar.",
      images: [
        {
          src: "assets/autonomous-hacks-1.jpg",
          alt: "Autonomous Hacks 26 Grand Finale at Silver Oak University",
          caption: "01 · Autonomous Hacks 26 Grand Finale"
        },
        {
          src: "assets/autonomous-hacks-2.jpg",
          alt: "Team OneStep collaborating at Autonomous Hacks 26",
          caption: "02 · Building & mentoring with developers"
        },
        {
          src: "assets/autonomous-hacks-3.jpg",
          alt: "Autonomous Hacks 26 community moment",
          caption: "03 · GDG Cloud Gandhinagar community"
        }
      ],
      links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/kevismevada/", icon: "linkedin" }
      ]
    },
    {
      id: "event-solution-bootcamp",
      type: "hackathon",
      badge: "Bootcamp · Google Developers",
      period: "2025",
      title: "Google Developer Solution Challenge Bootcamp",
      organization: "MIT ADT University, Pune · GDG on Campus AIT",
      summary:
        "Attended hands-on engineering workshops, mentorship, and developer networking at the Google Developer Solution Challenge Bootcamp hosted at MIT ADT University, Pune.",
      images: [
        {
          src: "assets/bootcamp-1.jpg",
          alt: "Google Developer Solution Challenge Bootcamp at MIT ADT University",
          caption: "01 · Solution Challenge Bootcamp, Pune"
        },
        {
          src: "assets/bootcamp-2.jpg",
          alt: "Bootcamp hands-on developer session",
          caption: "02 · Hands-on engineering sessions"
        },
        {
          src: "assets/bootcamp-3.jpg",
          alt: "GDG on Campus AIT participants at Solution Challenge Bootcamp",
          caption: "03 · GDG on Campus AIT delegation"
        }
      ],
      links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/kevismevada/", icon: "linkedin" }
      ]
    },
    {
      id: "cert-oci-genai",
      type: "certification",
      badge: "Certification · Oracle",
      period: "Issued: October 2025",
      title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
      organization: "Oracle Cloud Infrastructure",
      summary:
        "Professional certification validating practical mastery of Oracle Cloud Generative AI services, LLM workflows, and cloud application integration.",
      images: [
        {
          src: "assets/cert-oracle-genai.jpg",
          alt: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional certificate",
          caption: "01 · Official OCI 2025 Generative AI certificate"
        }
      ],
      links: [
        {
          label: "View Certificate",
          url: "https://drive.google.com/file/d/1bnqcL84MaZuRXrRZbX7iTmyXa62B4qGX/view",
          icon: "certificate"
        },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/kevismevada/", icon: "linkedin" }
      ]
    },
    {
      id: "cert-nptel-python",
      type: "certification",
      badge: "Certification · NPTEL",
      period: "Issued: August 2024",
      title: "NPTEL – Python for Data Science",
      organization: "NPTEL Online Certification",
      summary:
        "Verified completion of Python for Data Science covering Python fundamentals, data handling workflows, and analytical problem-solving.",
      images: [
        {
          src: "assets/cert-nptel-python.jpg",
          alt: "NPTEL Python for Data Science certificate",
          caption: "01 · Official NPTEL Python for Data Science certificate"
        }
      ],
      links: [
        {
          label: "View Certificate",
          url: "https://archive.nptel.ac.in/content/noc/NOC24/SEM2/Ecertificates/106/noc24-cs68/Course/NPTEL24CS68S13040018902686808.pdf",
          icon: "certificate"
        },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/kevismevada/", icon: "linkedin" }
      ]
    },
    {
      id: "cert-solution-challenge",
      type: "certification",
      badge: "Certification · Google Developers",
      period: "2025",
      title: "Google Solution Challenge 2025 — Participation",
      organization: "Google Developer Groups",
      summary:
        "Certificate of participation for building and submitting a technology solution in the Google Developer Solution Challenge 2025.",
      images: [
        {
          src: "assets/cert-solution-challenge.jpg",
          alt: "Google Solution Challenge 2025 certificate of participation",
          caption: "01 · Solution Challenge participation certificate"
        }
      ],
      links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/kevismevada/", icon: "linkedin" }
      ]
    }
  ],

  /* Admin-Portal Ready: Empty for now ("Coming soon..."). Add items here or fetch from Admin API later:
     Example item: { id, techIcon, techLabel, title, description, stack: [], image, imageAlt, githubUrl, liveUrl } */
  projects: [],

  services: [
    {
      icon: "backend",
      title: "Java & Spring Boot Backends",
      description:
        "Build structured, database-backed web applications and RESTful APIs using Core Java, Spring Boot, Spring JDBC, Hibernate, and clean MVC/DAO layers.",
      deliverables: [
        "RESTful API design & role-based authentication",
        "MySQL & PostgreSQL schema and JDBC integration",
        "Maintainable, testable backend architecture"
      ]
    },
    {
      icon: "frontend",
      title: "Responsive Full-Stack Web Apps",
      description:
        "Pair reliable server-side logic with responsive, user-friendly interfaces built in HTML5, CSS3, and vanilla JavaScript for all screen sizes.",
      deliverables: [
        "Role-based student, admin & client dashboards",
        "Clean semantic markup & accessible UI states",
        "Smooth mobile, tablet, and desktop layouts"
      ]
    },
    {
      icon: "performance",
      title: "Java Mentoring & Code Debugging",
      description:
        "Drawing from over two years of teaching experience at C-DAC PACE ATC - Icon Academy, I help teams and learners master OOP and debug complex issues.",
      deliverables: [
        "Core Java, OOP & DBMS problem-solving",
        "SQL query & backend bug diagnostics",
        "Structured SDLC & Git/GitHub workflows"
      ]
    }
  ],

  contact: {
    summary:
      "Looking for a dedicated Java, Spring Boot, or aspiring Liferay DXP developer? Connect directly via email, phone, LinkedIn, GitHub, Instagram, or WhatsApp.",
    email: "kevis.mevada@gmail.com",
    phone: "+91-9624357361",
    location: "Ahmedabad, Gujarat, India",
    socials: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/kevismevada/", icon: "linkedin" },
      { label: "GitHub", url: "https://github.com/Kevis-Mevada", icon: "github" },
      { label: "Instagram", url: "https://www.instagram.com/_kevish_29_/", icon: "instagram" },
      { label: "WhatsApp", url: "https://wa.me/919624357361", icon: "whatsapp" }
    ]
  },

  footer: {
    copyright: "© 2026 Kevis Sunilkumar Mevada. "
  }
};

/* ==========================================================================
   AUTHENTIC PROGRAMMING LANGUAGE & SOCIAL SVG LOGOS
   ========================================================================== */
const SVG_LOGOS = {
  java: `
    <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="#5382A1" d="M47.6 98.4s-4.5 2.6 3.2 3.5c9.3 1.1 14 .9 24.3-1 0 0 2.7 1.7 6.4 3.1-22.8 9.8-51.6-.6-33.9-5.6zM44.8 85.6s-5 3.7 2.6 4.5c9.9 1 17.8 1.1 31.3-1.5 0 0 1.9 1.9 4.8 2.9-27.5 8-58.1.6-38.7-5.9z"/>
      <path fill="#E76F00" d="M70.4 63.3c5.7 6.5-1.5 12.4-1.5 12.4s14.4-7.4 7.8-16.7c-6.2-8.7-11-13 14.8-27.9 0 0-40.5 10.1-21.1 32.2z"/>
      <path fill="#5382A1" d="M99.8 107.9s3.3 2.7-3.6 4.8c-13.2 4-55 5.2-66.6.2-4.2-1.8 3.6-4.3 6.1-4.8 2.6-.6 4-.5 4-.5-4.6-3.2-29.8 6.4-12.8 9.1 46.4 7.5 84.6-3.4 72.9-8.8zM49.7 72.4s-21.2 5-7.5 6.8c5.8.8 17.3.6 28-.3 8.8-.7 17.6-2.3 17.6-2.3s-3.1 1.3-5.3 2.8c-21.5 5.6-63 3-51.1-2.8 10.1-4.8 18.3-4.2 18.3-4.2zM87.7 93.7c21.8-11.3 11.7-22.2 4.7-20.7-1.7.4-2.5.7-2.5.7s.6-1 1.9-1.4c13.9-4.9 24.6 14.4-4.5 22.1 0 0 .3-.3.4-.7z"/>
      <path fill="#E76F00" d="M76.5 14s12.1 12.1-11.5 30.7c-18.9 14.9-4.3 23.4 0 33.1-11-9.9-19.1-18.7-13.7-26.8C59.3 39 81.5 33.2 76.5 14z"/>
      <path fill="#5382A1" d="M51.8 121.6c20.9 1.3 53-.7 53.7-10.7 0 0-1.5 3.8-17.3 6.7-17.9 3.4-39.9 3-53 .8 0 0 2.7 2.2 16.6 3.2z"/>
    </svg>
  `,
  python: `
    <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="#3776AB" d="M63.4 12c-26.4 0-24.7 11.4-24.7 11.4l.1 11.9h25.1v3.6H28.8S12 37 12 63.6s14.7 25.6 14.7 25.6h8.8V76.9s-.5-14.7 14.5-14.7h24.9s14 .2 14-13.5V25.9S91 12 63.4 12zM49.5 20.1a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z"/>
      <path fill="#FFD43B" d="M64.6 116c26.4 0 24.7-11.4 24.7-11.4l-.1-11.9H64.1v-3.6h35.1s16.8 1.9 16.8-24.7-14.7-25.6-14.7-25.6h-8.8v12.3s.5 14.7-14.5 14.7H53.1s-14-.2-14 13.5v22.8S37 116 64.6 116zm13.9-8.1a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"/>
    </svg>
  `,
  cpp: `
    <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="#00599C" d="M115 38.4a9.7 9.7 0 0 0-4.4-7.6L68.4 6.4a10.4 10.4 0 0 0-8.8 0L17.4 30.8A9.7 9.7 0 0 0 13 38.4v51.2a9.7 9.7 0 0 0 4.4 7.6l42.2 24.4a10.4 10.4 0 0 0 8.8 0l42.2-24.4a9.7 9.7 0 0 0 4.4-7.6V38.4z"/>
      <path fill="#004482" d="M113.6 93.4 64 64 14.4 93.4c1 1.6 2.1 2.9 3.5 3.7l42.2 24.4a10.4 10.4 0 0 0 8.8 0l42.2-24.4c1.3-.8 2.4-2.1 2.5-3.7z"/>
      <path fill="#659AD2" d="M115 38.4c0-1.4-.4-2.8-1.1-4L64 64l49.9 29.4c.7-1.2 1.1-2.5 1.1-3.8V38.4z"/>
      <path fill="#FFFFFF" d="M64 31.2A32.8 32.8 0 1 0 92.4 80.4l-14.2-8.2A16.4 16.4 0 1 1 78.2 55.8l14.2-8.2A32.8 32.8 0 0 0 64 31.2z"/>
      <path fill="#FFFFFF" d="M90.5 61.8h-4.4v-4.4h-4.4v4.4h-4.4v4.4h4.4v4.4h4.4v-4.4h4.4zM105.5 61.8h-4.4v-4.4h-4.4v4.4h-4.4v4.4h4.4v4.4h4.4v-4.4h4.4z"/>
    </svg>
  `,
  spring: `
    <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="64" cy="64" r="56" fill="#6DB33F"/>
      <path fill="#FFFFFF" d="M97.6 32.3c-1.8 4.4-4.2 8.2-7.3 11.4-14.3-11.2-35.3-9.3-47.4 4.8-10.7 12.5-10.5 30.8-.2 43.1l-4.2 3.6c-.8.7-.3 2 .8 2 16 .2 32.7-1.6 45.9-14.4 14.5-14.1 17-34.8 12.4-50.5zM45.8 86.8c-2 0-3.6-1.6-3.6-3.6s1.6-3.6 3.6-3.6 3.6 1.6 3.6 3.6-1.6 3.6-3.6 3.6zm40-15c-11.3 11-26.6 13.7-35.4 12.7 13.5-8.9 25.1-21 32.6-35.5-8.7 12.5-20.1 22.8-33.5 30.2-5.4-8.8-4.5-20.8 2.8-29 8.7-9.8 23.8-10.9 33.9-2.5 5.6 4.7 8.4 13.7-.4 24.1z"/>
    </svg>
  `,
  django: `
    <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="8" y="8" width="112" height="112" rx="22" fill="#092E20"/>
      <path fill="#FFFFFF" d="M58.3 28h12.6v58.2c-6.5 1.2-11.3 1.7-16.5 1.7-15.5 0-23.6-7-23.6-20.4 0-12.9 8.6-21.3 21.8-21.3 2 0 3.6.2 5.7.7V28zm0 29c-1.5-.5-2.8-.7-4.5-.7-6.7 0-10.6 4.1-10.6 11.4 0 7.1 3.7 11 10.5 11 1.5 0 2.7-.1 4.6-.4V57zM93.7 47.4v29.1c0 10-.7 14.8-2.9 19-2.1 4-4.8 6.5-10.4 9.3l-11.7-5.5c5.6-2.6 8.3-4.9 10-8.4 1.8-3.6 2.4-7.8 2.4-18.8V47.4h12.6zM81.1 28h12.6v12.8H81.1V28z"/>
    </svg>
  `,
  html: `
    <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="#E34F26" d="M19 108 10 8h108l-9 100-45 12z"/>
      <path fill="#EF652A" d="M64 111.5 100.4 101.4 108.1 16.2H64z"/>
      <path fill="#EBEBEB" d="M64 53.7H45.6l-1.3-14.2H64V25.7H29.4l3.5 41.8H64V53.7zm0 35.8-.1.1-15.4-4.2-1-11H33.6l1.9 21.7 28.4 7.9.1-.1V89.5z"/>
      <path fill="#FFFFFF" d="M63.9 53.7v13.8h17l-1.6 17.9-15.4 4.2v14.4l28.4-7.9 3.6-42.4H63.9zm0-28v13.8h33.3l1.2-13.8H63.9z"/>
    </svg>
  `,
  css: `
    <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="#1572B6" d="M19 108 10 8h108l-9 100-45 12z"/>
      <path fill="#33A9DC" d="M64 111.5 100.4 101.4 108.1 16.2H64z"/>
      <path fill="#FFFFFF" d="M64 53.7H45.6l-1.3-14.2H64V25.7H29.4l1.3 13.8h33.3v14.2H31.8l1.2 13.8H64V53.7z"/>
      <path fill="#EBEBEB" d="M64 89.5l-15.4-4.2-1-11H33.7l1.9 21.7 28.4 7.9V89.5z"/>
      <path fill="#FFFFFF" d="M80.9 67.5l-1.6 17.9-15.3 4.1V104l28.4-7.9 3.6-42.4H64v13.8h16.9zM64 25.7v13.8h33.3l1.2-13.8H64z"/>
    </svg>
  `,
  js: `
    <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="8" y="8" width="112" height="112" rx="14" fill="#F7DF1E"/>
      <path fill="#181B22" d="M84.7 95.3c2.3 3.7 5.2 6.5 10.4 6.5 4.4 0 7.2-2.2 7.2-5.2 0-3.6-2.9-4.9-7.7-7l-2.7-1.1c-7.7-3.3-12.8-7.4-12.8-16 0-8 6.1-14.1 15.6-14.1 6.8 0 11.6 2.4 15.2 8.5l-8.3 5.3c-1.8-3.3-3.8-4.6-6.9-4.6-3.1 0-5.1 2-5.1 4.6 0 3.2 2 4.5 6.6 6.5l2.7 1.1c9 3.9 14.1 7.8 14.1 16.7 0 9.6-7.5 14.8-17.6 14.8-9.9 0-16.3-4.7-19.4-10.9l8.7-5.6zm-37.3.9c1.7 3 3.3 5.6 7 5.6 3.6 0 5.8-1.4 5.8-6.9V59.1h10.9v35.9c0 10.9-6.4 15.8-15.7 15.8-8.4 0-13.3-4.4-15.8-9.7l7.8-4.9z"/>
    </svg>
  `,
  linkedin: `
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
    </svg>
  `,
  github: `
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
    </svg>
  `,
  instagram: `
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
    </svg>
  `,
  whatsapp: `
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2m5.75 14.01c-.24.67-1.42 1.29-1.97 1.37-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.14 1.02 2.1 1.34 2.4 1.49.3.15.47.12.64-.08.18-.2.74-.86.94-1.15.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.35.07.12.07.72-.17 1.39z"/>
    </svg>
  `,
  certificate: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="12" cy="8" r="6"/>
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
    </svg>
  `,
  external: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  `,
  backend: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="3" width="20" height="7" rx="2"/>
      <rect x="2" y="14" width="20" height="7" rx="2"/>
      <line x1="6" y1="6.5" x2="6.01" y2="6.5"/>
      <line x1="6" y1="17.5" x2="6.01" y2="17.5"/>
    </svg>
  `,
  frontend: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3"/>
      <line x1="3" y1="9" x2="21" y2="9"/>
      <line x1="9" y1="21" x2="9" y2="9"/>
    </svg>
  `,
  performance: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 14l4-4"/>
      <path d="M3.34 19a10 10 0 1 1 17.32 0"/>
    </svg>
  `
};

function createSvgElement(name, extraClass) {
  const markup = SVG_LOGOS[name] || SVG_LOGOS.external;
  const doc = new DOMParser().parseFromString(markup.trim(), "image/svg+xml");
  const svg = doc.documentElement;
  if (extraClass) {
    svg.classList.add(extraClass);
  }
  return document.importNode(svg, true);
}

function buildSymbolicAnchor(label, url, iconName) {
  const link = document.createElement("a");
  link.className = "symbolic-link d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill";
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.appendChild(createSvgElement(iconName, "symbolic-icon"));

  const span = document.createElement("span");
  span.textContent = label;
  link.appendChild(span);
  return link;
}

/* ==========================================================================
   SECTION RENDERERS
   ========================================================================== */

function renderHero() {
  const { hero, brand } = PORTFOLIO_DATA;
  document.getElementById("nav-brand-text").textContent = brand;
  document.getElementById("hero-greeting").textContent = hero.greeting;
  document.getElementById("hero-name").textContent = hero.name;
  document.getElementById("hero-role").textContent = hero.role;
  document.getElementById("hero-tagline").textContent = hero.tagline;
  document.getElementById("hero-status-text").textContent = hero.statusText;

  document.getElementById("hero-portrait-img").setAttribute("href", hero.portraitSrc);

  const symbolsList = document.getElementById("hero-symbols-list");
  symbolsList.textContent = "";
  const total = hero.orbitSymbols.length;

  hero.orbitSymbols.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "orbit-symbol";
    const angle = (360 / total) * index;
    li.style.setProperty("--angle", `${angle}deg`);
    li.style.setProperty("--index", String(index));
    li.setAttribute("title", item.label);
    li.setAttribute("aria-label", item.label);
    li.appendChild(createSvgElement(item.icon, "orbit-symbol-svg"));
    symbolsList.appendChild(li);
  });
}

function renderAbout() {
  const { about } = PORTFOLIO_DATA;
  document.getElementById("about-lead").textContent = about.lead;

  const paragraphsContainer = document.getElementById("about-paragraphs");
  paragraphsContainer.textContent = "";
  about.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.className = "mb-3";
    p.textContent = text;
    paragraphsContainer.appendChild(p);
  });

  document.getElementById("focus-kicker").textContent = about.focus.kicker;
  document.getElementById("focus-copy").textContent = about.focus.text;

  const skillsContainer = document.getElementById("skills-groups");
  skillsContainer.textContent = "";
  about.skills.forEach((group) => {
    const wrapper = document.createElement("div");

    const heading = document.createElement("h4");
    heading.className = "skill-group-title text-uppercase mb-2";
    heading.textContent = group.category;

    const ul = document.createElement("ul");
    ul.className = "d-flex flex-wrap gap-2 list-unstyled mb-0";
    group.items.forEach((skill) => {
      const li = document.createElement("li");
      li.className = "skill-tag rounded-pill px-3 py-1";
      li.textContent = skill;
      ul.appendChild(li);
    });

    wrapper.append(heading, ul);
    skillsContainer.appendChild(wrapper);
  });
}

function renderEducation() {
  const timeline = document.getElementById("education-timeline");
  timeline.textContent = "";

  PORTFOLIO_DATA.education.forEach((edu) => {
    const item = document.createElement("li");
    item.className = "edu-item";

    const node = document.createElement("span");
    node.className = "edu-node";
    node.setAttribute("aria-hidden", "true");

    const card = document.createElement("article");
    card.className = "card surface-card edu-card p-4 d-grid gap-3";

    const topRow = document.createElement("div");
    topRow.className = "d-flex flex-wrap align-items-center justify-content-between gap-2";

    const period = document.createElement("span");
    period.className = "edu-period badge rounded-pill border px-3 py-2";
    period.textContent = edu.period;

    const loc = document.createElement("span");
    loc.className = "small text-body-secondary fw-medium";
    loc.textContent = edu.location;
    topRow.append(period, loc);

    const headingBlock = document.createElement("div");
    const degree = document.createElement("h3");
    degree.className = "h5 fw-bold mb-1";
    degree.textContent = edu.degree;

    const inst = document.createElement("p");
    inst.className = "edu-institution mb-0";
    inst.textContent = edu.institution;
    headingBlock.append(degree, inst);

    const highlights = document.createElement("ul");
    highlights.className = "edu-highlights d-flex flex-wrap gap-2 list-unstyled mb-0";
    edu.highlights.forEach((tag) => {
      const li = document.createElement("li");
      li.className = "rounded-pill px-3 py-1";
      li.textContent = tag;
      highlights.appendChild(li);
    });

    card.append(topRow, headingBlock, highlights);
    item.append(node, card);
    timeline.appendChild(item);
  });
}

function renderChaptersAndCredentials() {
  const grid = document.getElementById("chapters-grid");
  grid.textContent = "";

  PORTFOLIO_DATA.chaptersAndCredentials.forEach((entry) => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 chapter-col";
    col.dataset.chapterType = entry.type;

    const card = document.createElement("article");
    card.className = "card surface-card chapter-card h-100 p-4 d-flex flex-column gap-3";
    card.dataset.chapterType = entry.type;

    const metaRow = document.createElement("div");
    metaRow.className = "d-flex flex-wrap justify-content-between align-items-center gap-2";

    const badge = document.createElement("span");
    badge.className = "chapter-badge rounded-pill px-3 py-1";
    badge.textContent = entry.badge;

    const period = document.createElement("span");
    period.className = "small text-body-secondary fw-medium";
    period.textContent = entry.period;
    metaRow.append(badge, period);

    const headerGroup = document.createElement("div");
    const title = document.createElement("h3");
    title.className = "h5 fw-bold mb-1";
    title.textContent = entry.title;

    const org = document.createElement("p");
    org.className = "chapter-org mb-0";
    org.textContent = entry.organization;
    headerGroup.append(title, org);

    const summary = document.createElement("p");
    summary.className = "text-body-secondary mb-0";
    summary.textContent = entry.summary;

    card.append(metaRow, headerGroup, summary);

    // Multi-image gallery (Bootstrap ratio 4:3)
    if (Array.isArray(entry.images) && entry.images.length > 0) {
      let currentIndex = 0;
      const gallery = document.createElement("div");
      gallery.className = "chapter-gallery";

      const viewport = document.createElement("div");
      viewport.className = "ratio ratio-4x3";

      const img = document.createElement("img");
      img.className = "chapter-gallery-img";
      img.width = 800;
      img.height = 600;
      img.loading = "lazy";
      img.decoding = "async";
      img.src = entry.images[0].src;
      img.alt = entry.images[0].alt;
      viewport.appendChild(img);
      gallery.appendChild(viewport);

      const controls = document.createElement("div");
      controls.className = "d-flex align-items-center justify-content-between px-3 py-2 border-top bg-body";

      const caption = document.createElement("p");
      caption.className = "mb-0 small text-body-secondary";
      caption.textContent = entry.images[0].caption;
      controls.appendChild(caption);

      if (entry.images.length > 1) {
        const navGroup = document.createElement("div");
        navGroup.className = "d-inline-flex align-items-center gap-2";

        const prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "gallery-btn rounded-circle d-inline-flex align-items-center justify-content-center";
        prevBtn.setAttribute("aria-label", `Previous image for ${entry.title}`);
        prevBtn.textContent = "‹";

        const counter = document.createElement("span");
        counter.className = "small fw-semibold text-body-secondary";
        counter.textContent = `1 / ${entry.images.length}`;

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "gallery-btn rounded-circle d-inline-flex align-items-center justify-content-center";
        nextBtn.setAttribute("aria-label", `Next image for ${entry.title}`);
        nextBtn.textContent = "›";

        const updateSlide = (nextIdx) => {
          currentIndex = (nextIdx + entry.images.length) % entry.images.length;
          const activeSlide = entry.images[currentIndex];
          img.src = activeSlide.src;
          img.alt = activeSlide.alt;
          caption.textContent = activeSlide.caption;
          counter.textContent = `${currentIndex + 1} / ${entry.images.length}`;
        };

        prevBtn.addEventListener("click", () => updateSlide(currentIndex - 1));
        nextBtn.addEventListener("click", () => updateSlide(currentIndex + 1));

        navGroup.append(prevBtn, counter, nextBtn);
        controls.appendChild(navGroup);
      }

      gallery.appendChild(controls);
      card.appendChild(gallery);
    }

    if (Array.isArray(entry.links) && entry.links.length > 0) {
      const linksRow = document.createElement("div");
      linksRow.className = "d-flex flex-wrap gap-2 mt-auto pt-1";
      entry.links.forEach((lnk) => {
        linksRow.appendChild(buildSymbolicAnchor(lnk.label, lnk.url, lnk.icon));
      });
      card.appendChild(linksRow);
    }

    col.appendChild(card);
    grid.appendChild(col);
  });
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  grid.textContent = "";

  if (!Array.isArray(PORTFOLIO_DATA.projects) || PORTFOLIO_DATA.projects.length === 0) {
    const col = document.createElement("div");
    col.className = "col-12";

    const emptyCard = document.createElement("div");
    emptyCard.className = "card surface-card text-center align-items-center p-5 gap-3";

    const badge = document.createElement("span");
    badge.className = "chapter-badge rounded-pill px-3 py-1";
    badge.textContent = "In Progress";

    const heading = document.createElement("h3");
    heading.className = "h3 fw-bold mb-0";
    heading.textContent = "Coming soon...";

    const text = document.createElement("p");
    text.className = "text-body-secondary mb-1 col-md-7 mx-auto";
    text.textContent =
      "Projects are currently being prepared and will be added here soon. In the meantime, feel free to explore my GitHub profile.";

    const githubLink = buildSymbolicAnchor("Visit GitHub", "https://github.com/Kevis-Mevada", "github");

    emptyCard.append(badge, heading, text, githubLink);
    col.appendChild(emptyCard);
    grid.appendChild(col);
    return;
  }

  PORTFOLIO_DATA.projects.forEach((project) => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";

    const card = document.createElement("article");
    card.className = "card surface-card h-100 overflow-hidden";

    const thumbWrap = document.createElement("div");
    thumbWrap.className = "ratio ratio-4x3 border-bottom";
    const img = document.createElement("img");
    img.className = "object-fit-cover w-100 h-100";
    img.src = project.image;
    img.alt = project.imageAlt;
    img.width = 800;
    img.height = 600;
    img.loading = "lazy";
    img.decoding = "async";
    thumbWrap.appendChild(img);

    const body = document.createElement("div");
    body.className = "card-body p-4 d-flex flex-column gap-3";

    const topRow = document.createElement("div");
    topRow.className = "d-flex align-items-center gap-2";
    topRow.appendChild(createSvgElement(project.techIcon, "symbolic-icon"));

    const typeBadge = document.createElement("span");
    typeBadge.className = "small fw-semibold";
    typeBadge.style.color = "var(--color-accent)";
    typeBadge.textContent = project.techLabel;
    topRow.appendChild(typeBadge);

    const title = document.createElement("h3");
    title.className = "h5 fw-bold mb-0";
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.className = "text-body-secondary mb-0";
    desc.textContent = project.description;

    const stackList = document.createElement("ul");
    stackList.className = "d-flex flex-wrap gap-2 list-unstyled mb-0";
    project.stack.forEach((tech) => {
      const li = document.createElement("li");
      li.className = "skill-tag rounded-pill px-2 py-1 small";
      li.textContent = tech;
      stackList.appendChild(li);
    });

    const linksRow = document.createElement("div");
    linksRow.className = "d-flex flex-wrap gap-2 mt-auto";
    linksRow.appendChild(buildSymbolicAnchor("GitHub", project.githubUrl, "github"));
    if (project.liveUrl) {
      linksRow.appendChild(buildSymbolicAnchor("Live Demo", project.liveUrl, "external"));
    } else {
      const soonBadge = document.createElement("span");
      soonBadge.className = "badge rounded-pill border text-body-secondary px-3 py-2";
      soonBadge.textContent = "Live Demo (Coming Soon)";
      linksRow.appendChild(soonBadge);
    }

    body.append(topRow, title, desc, stackList, linksRow);
    card.append(thumbWrap, body);
    col.appendChild(card);
    grid.appendChild(col);
  });
}

function renderServices() {
  const grid = document.getElementById("services-grid");
  grid.textContent = "";

  PORTFOLIO_DATA.services.forEach((service) => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";

    const card = document.createElement("article");
    card.className = "card surface-card h-100 p-4 d-flex flex-column gap-3";

    const iconWrap = document.createElement("span");
    iconWrap.className = "service-icon-wrap d-inline-flex align-items-center justify-content-center";
    iconWrap.setAttribute("aria-hidden", "true");
    iconWrap.appendChild(createSvgElement(service.icon));

    const title = document.createElement("h3");
    title.className = "h5 fw-bold mb-0";
    title.textContent = service.title;

    const desc = document.createElement("p");
    desc.className = "text-body-secondary mb-0";
    desc.textContent = service.description;

    const list = document.createElement("ul");
    list.className = "text-body-secondary ps-3 mb-0 small d-grid gap-1";
    service.deliverables.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });

    card.append(iconWrap, title, desc, list);
    col.appendChild(card);
    grid.appendChild(col);
  });
}

function renderContactAndFooter() {
  const { contact, footer } = PORTFOLIO_DATA;
  document.getElementById("contact-summary").textContent = contact.summary;

  const emailLink = document.getElementById("contact-email-link");
  emailLink.href = `mailto:${contact.email}`;
  emailLink.textContent = contact.email;

  const phoneLink = document.getElementById("contact-phone-link");
  phoneLink.href = `tel:${contact.phone.replace(/[^+\d]/g, "")}`;
  phoneLink.textContent = contact.phone;

  document.getElementById("contact-location").textContent = contact.location;

  const socialsGrid = document.getElementById("social-links-grid");
  socialsGrid.textContent = "";
  contact.socials.forEach((social) => {
    const li = document.createElement("li");
    li.className = "col";
    const anchor = buildSymbolicAnchor(social.label, social.url, social.icon);
    anchor.classList.add("w-100", "justify-content-start", "py-2");
    li.appendChild(anchor);
    socialsGrid.appendChild(li);
  });

  document.getElementById("footer-copy").textContent = footer.copyright;
}

/* ==========================================================================
   INTERACTIVE BEHAVIORS
   ========================================================================== */

function initNavigation() {
  const header = document.getElementById("site-header");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll("#primary-nav .nav-link"));

  const updateHeaderOnScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  updateHeaderOnScroll();
  window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });

  // Auto-collapse Bootstrap mobile menu when a nav link is selected
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.bootstrap && primaryNav.classList.contains("show")) {
        window.bootstrap.Collapse.getOrCreateInstance(primaryNav).hide();
      }
    });
  });

  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const isMatch = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("is-active", isMatch);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const themeIcon = document.getElementById("theme-icon");
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-bs-theme", theme);
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    themeLabel.textContent = isDark ? "Light" : "Dark";
    themeIcon.textContent = isDark ? "☀" : "◐";
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", isDark ? "#12151c" : "#faf8f4");
    }
  };

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("portfolio-theme");
  } catch {
    savedTheme = null;
  }

  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  toggleBtn.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      /* Ignore storage restrictions */
    }
  });
}

function initHeroChoreography() {
  const heroStage = document.getElementById("hero-stage");
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    return;
  }

  heroStage.classList.add("hero-anim-ready");

  // 1. Image opens up in the center
  requestAnimationFrame(() => {
    heroStage.classList.add("is-image-center");
  });

  // 2. Smoothly shift image to the right
  window.setTimeout(() => {
    heroStage.classList.add("is-image-shifted");
  }, 520);

  // 3. Left stage opens & official language symbols form a rounded circle
  window.setTimeout(() => {
    heroStage.classList.add("is-symbols-open");
  }, 1050);

  // 4. Name and Title reveal cleanly
  window.setTimeout(() => {
    heroStage.classList.add("is-title-visible");
  }, 1550);
}

function initChapterFilters() {
  const tabs = Array.from(document.querySelectorAll("[data-chapter-filter]"));
  const getCols = () => Array.from(document.querySelectorAll("#chapters-grid .chapter-col"));

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.chapterFilter;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });

      getCols().forEach((col) => {
        const matches = filter === "all" || col.dataset.chapterType === filter;
        col.classList.toggle("d-none", !matches);
        col.hidden = !matches;
      });
    });
  });
}

/* ==========================================================================
   BOOT
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderHero();
  renderAbout();
  renderEducation();
  renderChaptersAndCredentials();
  renderProjects();
  renderServices();
  renderContactAndFooter();

  initNavigation();
  initThemeToggle();
  initChapterFilters();
  initHeroChoreography();
});
