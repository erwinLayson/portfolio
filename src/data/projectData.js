
import { gradesync, osas, salonease } from "../assets/projectsIamges";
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
    projectTitle: "SalonEase",
    subtitle: "Real-Time Salon Management and Scheduling",
    image: salonease,
    problem:
      "Salons often struggle with managing appointments, client information, and staff schedules, leading to inefficiencies and a poor customer experience.",
    solution:
      "A full-stack salon management system that streamlines appointment scheduling, client management, and staff coordination to enhance operational efficiency and customer satisfaction.",
    technology: {
      frontend: "React, Vite, TypeScript, Tailwind CSS",
      backend: "Node.js, Express.js, Mysql, JWT, RBAC, REST API",
      deployment: "VPS, Ubuntu, Nginx, PM2, Certbot, DNS, SSL",
    },
    codeLink: "https://github.com/erwinLayson/salon-management-system",
    siteLink: "https://salonease.erwinlayson.me/",
    enableCodeLink: true,
    enableSiteLink: true,
  },
];
