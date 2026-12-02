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
    { icon: SiReact, name: "React", color: "text-blue-400" },
    { icon: SiCss3, name: "CSS", color: "text-blue-600" },
    { icon: SiTailwindcss, name: "Tailwind", color: "text-cyan-400" },
    { icon: SiJavascript, name: "JavaScript", color: "text-yellow-400" },
    { icon: SiTypescript, name: "TypeScript", color: "text-blue-500" },
  ],
  backend: [
    { icon: SiExpress, name: "Express.js", color: "text-gray-300" },
    { icon: SiNodedotjs, name: "Node.js", color: "text-green-500" },
    { icon: SiCodeigniter, name: "CodeIgniter", color: "text-red-500" },
    { name: "RESTful APIs", color: "text-purple-400" },
    { name: "Authentication", color: "text-orange-400" },
  ],
  database: [
    { icon: SiMongodb, name: "MongoDB", color: "text-green-400" },
    { icon: SiMysql, name: "MySQL", color: "text-blue-500" },
  ],
  infrastructure: [
    { icon: VscAzure, name: "Azure", color: "text-blue-500" },
    { icon: FaServer, name: "VPS", color: "text-sky-400" },
    { icon: SiNginx, name: "Nginx", color: "text-green-500" },
  ],
};
