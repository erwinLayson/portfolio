import { osas, gradeSync, p2pBus } from "../assets/index";

export const Projects = [
  {
    projectTitle: "SKSU Osas Scholarship Application and Management System",
    image: osas,
    description: "I developed a full-stack Scholarship Application and Management System where students can apply online, and administrators can review applications, manage requirements, and track student status and GWA. The system was built using React, Node.js, Express.js, RESTful APIs, JWT authentication, and MySQL (via XAMPP). This project was created for academic purposes and is intended for use by the SKSU OSAS organization.",
    codeLink: "https://github.com/erwinLayson/OSAS-Scholarship-information-System",
    siteLink: "https://osas-frontend.vercel.app/home"
  },

  {
    projectTitle: "GradeSync - School Grade Management System",
    image: gradeSync,
    description: `Developed GradeSync for Abang-Suizo Integrated School to streamline academic grade recording, management, and tracking. Built with a modern web interface to help teachers and school staff efficiently manage student grades and academic records in a centralized, user-friendly platform.`,
    codeLink: "https://github.com/erwinLayson/gradeSync-client-side",
    siteLink: "https://abang-suizo-integrated-school.vercel.app/"
  },
  {
    projectTitle: "P2P Bus tracking System",
    image: p2pBus,
    description: `Developed a full-stack P2P Bus Tracking System using React, Node.js, Express.js, and MongoDB to track buses in real time. Implemented RESTful APIs, JWT-based authentication, and Socket.io for secure and real-time communication. Integrated OpenStreetMap and external APIs for accurate bus location and provincial data.`,
    codeLink: "https://github.com/erwinLayson/P2P-bus-tracking-System",
    siteLink: "https://erwinlayson.github.io/P2P-bus-tracking-system-client-side/"
  },

]