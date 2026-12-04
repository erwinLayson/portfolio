
export const experienceData = {
  type: "experience",
  icon: "💼",
  content: [

    {
      id: 1,
      title: "On-the-Job Training (OJT) Intern",
      company: "UP Cebu Business Incubator - Cebu City",
      date: "2026 - Present",
      description:
        "Currently completing On-the-Job Training (OJT) at the UP Cebu Business Incubator in Cebu City. Gaining practical industry experience, developing professional skills, and applying academic knowledge in a real-world working environment.",
      type: "experience"
    },

    {
      id: 1,
      year: "2026",
      title: "Freelance Full-Stack Web Developer",
      company: "Independent / Self-Employed",
      date: "2025",
      description:
        "Designing, developing, and deploying full-stack web applications. Working with React, TypeScript, Node.js, Express.js, and relational databases. Building REST APIs, implementing authentication, managing database operations, and deploying frontend and backend applications using Vercel and Azure VPS.",
      type: "experience"
    },
    {
      id: 2,
      year: "2024",
      title: "Full-Stack Application Developer",
      company: "Academic & Independent Projects",
      date: "2023 - 2024",
      description:
        "Developed web-based solutions for academic use, including school-related management systems. Focused on building responsive user interfaces, integrating backend services, designing database structures, and implementing functional features.",
      type: "experience"
    },
    {
      id: 3,
      year: "2023",
      title: "Aspiring Web Developer",
      company: "Personal Learning & Projects",
      date: "2022 - 2023",
      description:
        "Started learning web development through hands-on practice and personal projects. Established foundational knowledge of HTML, CSS, JavaScript, programming fundamentals, and basic backend development concepts.",
      type: "experience"
    }
  ]
};

export const educationData = {
  type: "education",
  icon: "🎓",
  content: [
    {
      id: 4,
      year: "2022 - 2026",
      title: "Bachelor of Science in Information Technology",
      company: "Sultan Kudarat State University - Isulan Campus",
      date: "2022 - Present",
      description:
        "Pursuing a degree in Information Technology with a focus on software development, database management, and web technologies. Gaining practical experience with PHP, Laravel, CodeIgniter, React, TypeScript, Node.js, and Express.js.",
      type: "education"
    }
  ]
};

export const timelineData = [
  ...experienceData.content,
  ...educationData.content
];
