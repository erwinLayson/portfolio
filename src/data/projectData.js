import { gradesync, osas, p2pBus } from "../assets/projectsIamges"
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiSocketdotio,
  SiJsonwebtokens,
  SiTailwindcss,
  SiVercel,
} from "react-icons/si";
import { FaGraduationCap, FaSchool, FaBus } from "react-icons/fa";

export const Projects = [
  {
    category: "Academic System",
    categoryIcon: FaSchool,
    projectTitle: "GradeSync",
    subtitle: "Streamlining Grading and Report Management for Schools",
    image: gradesync,
    description:
      "A modern web application designed for Abang-Suizo Integrated School to manage student grades, academic records, and class reports efficiently in one centralized platform.",
    techStack: [
      { name: "React", icon: SiReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Vercel", icon: SiVercel },
    ],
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
    description:
      "A full-stack scholarship platform where students apply online and administrators review applications, manage requirements, and track student status and GWA.",
    techStack: [
      { name: "React", icon: SiReact },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "MySQL", icon: SiMysql },
      { name: "JWT", icon: SiJsonwebtokens },
    ],
    codeLink: "https://github.com/erwinLayson/OSAS-Scholarship-information-System",
    siteLink: "https://osas-frontend.vercel.app/home",
    enableCodeLink: true,
    enableSiteLink: true,
  },
  {
    category: "Real-Time Transit",
    categoryIcon: FaBus,
    projectTitle: "P2P Bus Tracking",
    subtitle: "Real-Time Bus Location & Provincial Route Monitoring",
    image: p2pBus,
    description:
      "A full-stack point-to-point bus tracking platform featuring live location updates, RESTful APIs, JWT authentication, and OpenStreetMap integration.",
    techStack: [
      { name: "React", icon: SiReact },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Socket.io", icon: SiSocketdotio },
    ],
    codeLink: "https://github.com/erwinLayson/P2P-bus-tracking-System",
    siteLink: "https://erwinlayson.github.io/P2P-bus-tracking-system-client-side/",
    enableCodeLink: true,
    enableSiteLink: false,
  },
];