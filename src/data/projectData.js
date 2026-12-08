
import { gradesync, osas, p2pBus } from "../assets/projectsIamges";
import { FaGraduationCap, FaSchool, FaBus } from "react-icons/fa";

export const Projects = [
  {
    category: "Academic System",
    categoryIcon: FaSchool,
    projectTitle: "GradeSync",
    subtitle: "Streamlining Grading and Academic Record Management",
    image: gradesync,
    problem:
      "Schools often rely on fragmented processes to manage student records, class assignments, and grades, making academic information difficult to organize, retrieve, and maintain accurately.",
    solution:
      "A centralized academic management system that streamlines student records, class management, grade processing, and academic reporting to reduce manual work and improve data accuracy.",
    technology: {
      frontend: "React, Vite, Tailwind CSS, Typescript",
      backend: "Node.js, Express.js, MongoDB, JWT, RESTful API, RBAC, TiDB",
      deployment: "Vercel, Microsoft Azure Cloud VPS, Ubuntu, Nginx, PM2, Certbot",
    },
    codeLink: "https://github.com/erwinLayson/gradeSync-client-side",
    siteLink: "https://abang-suizo-integrated-school.vercel.app/",
    enableCodeLink: true,
    enableSiteLink: true,
  },
  {
    category: "Academic System",
    categoryIcon: FaGraduationCap,
    projectTitle: "SKSU OSAS Scholarship",
    subtitle: "Scholarship Application and Management System",
    image: osas,
    problem:
      "Manual scholarship applications, document verification, and GWA tracking create processing delays and make it difficult for administrators to efficiently evaluate student eligibility.",
    solution:
      "A full-stack scholarship management platform that allows students to submit applications online while administrators review requirements, evaluate eligibility, and monitor application status and GWA through a centralized system.",
    technology: {
      frontend: "React, TypeScript, Tailwind CSS, Vite, Javascipt",
      backend: "Node.js, Express.js, MySQL, JWT, REST API, RBAC",
      deployment: "Vercel, Microsoft Azure VPS, Ubuntu, Nginx, PM2, Certbot",
    },
    codeLink: "https://github.com/erwinLayson/OSAS-Scholarship-information-System",
    siteLink: "https://osas-frontend.vercel.app/home",
    enableCodeLink: true,
    enableSiteLink: true,
  },
  {
    category: "Real-Time Transit",
    categoryIcon: FaBus,
    projectTitle: "P2P Bus Tracking",
    subtitle: "Real-Time Bus Location and Provincial Route Monitoring",
    image: p2pBus,
    problem:
      "Commuters and transport operators often lack real-time visibility into provincial point-to-point bus locations and route progress, making it difficult to monitor arrivals and track journeys.",
    solution:
      "A full-stack bus tracking platform featuring real-time location updates, WebSocket communication, REST APIs, JWT authentication, and OpenStreetMap integration for monitoring bus locations and routes.",
    technology: {
      frontend: "React, Vite, Javascript, OpenStre,LeafletetMap",
      backend: "Node.js, Express.js, MongoDB, Socket.IO, JWT, RBAC, REST API",
      deployment: "GitHub Pages (Frontend)",
    },
    codeLink: "https://github.com/erwinLayson/P2P-bus-tracking-System",
    siteLink: "https://erwinlayson.github.io/P2P-bus-tracking-system-client-side/",
    enableCodeLink: true,
    enableSiteLink: false,
  },
];
