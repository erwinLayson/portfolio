import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiExpress,
  SiCss3,
  SiTailwindcss,
  SiCodeigniter,
  SiNodedotjs,
  SiMongodb,
  SiMysql,
  SiNginx,
} from "react-icons/si";
import { FaServer } from "react-icons/fa";
import { VscAzure } from "react-icons/vsc";

export const skills = {
  frontend: [
    { icon: SiReact, name: "React", color: "text-sky-700" },
    { icon: SiCss3, name: "CSS", color: "text-blue-700" },
    { icon: SiTailwindcss, name: "Tailwind", color: "text-cyan-700" },
    { icon: SiJavascript, name: "JavaScript", color: "text-amber-700" },
    { icon: SiTypescript, name: "TypeScript", color: "text-blue-700" },
  ],
  backend: [
    { icon: SiExpress, name: "Express.js", color: "text-[var(--color-espresso)]" },
    { icon: SiNodedotjs, name: "Node.js", color: "text-green-700" },
    { icon: SiCodeigniter, name: "CodeIgniter", color: "text-red-700" },
    { name: "RESTful APIs", color: "text-purple-700" },
    { name: "Authentication", color: "text-orange-700" },
  ],
  database: [
    { icon: SiMongodb, name: "MongoDB", color: "text-emerald-700" },
    { icon: SiMysql, name: "MySQL", color: "text-blue-700" },
  ],
  infrastructure: [
    { icon: VscAzure, name: "Azure", color: "text-blue-700" },
    { icon: FaServer, name: "VPS", color: "text-sky-700" },
    { icon: SiNginx, name: "Nginx", color: "text-green-700" },
  ],
};
