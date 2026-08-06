import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiPhp,
  SiDart,
  SiKotlin,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiLaravel,
  SiSocketdotio,
  SiKalilinux,
  SiWireshark,
  SiNodered,
  SiDocker,
  SiGit,
  SiGithub,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiPostman,
  SiAndroidstudio,
  SiIntellijidea,
  SiEclipseide,
  SiVirtualbox,
  SiAnaconda,
  SiUbuntu,
} from "react-icons/si";

import {
  FaJava,
  FaWindows,
  FaNetworkWired,
  FaBug,
  FaShieldAlt,
  FaKey,
  FaServer,
  FaRobot,
  FaBrain,
} from "react-icons/fa";

import { VscVscode } from "react-icons/vsc";
import { TbBrandDocker } from "react-icons/tb";

export const skills = [

  // ==========================
  // Programming Languages
  // ==========================

  {
    category: "Programming Languages",

    items: [
      { name: "Java", icon: FaJava },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Python", icon: SiPython },
      { name: "PHP", icon: SiPhp },
      { name: "Dart", icon: SiDart },
      { name: "Kotlin", icon: SiKotlin },
    ],
  },

  // ==========================
  // Frameworks & Libraries
  // ==========================

  {
    category: "Frameworks & Libraries",

    items: [
      { name: "React.js", icon: SiReact },
      { name: "React Native", icon: SiReact },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Laravel", icon: SiLaravel },
      { name: "Socket.IO", icon: SiSocketdotio },
    ],
  },

  // ==========================
  // Cybersecurity
  // ==========================

  {
    category: "Cybersecurity",

    items: [
      { name: "Kali Linux", icon: SiKalilinux },
      { name: "Wireshark", icon: SiWireshark },
      { name: "Nmap", icon: FaNetworkWired },
      { name: "Burp Suite", icon: FaShieldAlt },
      { name: "Metasploit", icon: FaBug },
      { name: "John the Ripper", icon: FaKey },
      { name: "Ettercap", icon: FaBug },
      { name: "Bettercap", icon: FaBug },
    ],
  },

  // ==========================
  // Artificial Intelligence
  // ==========================

  {
    category: "Artificial Intelligence",

    items: [
      { name: "Generative AI", icon: FaRobot },
      { name: "Large Language Models (LLMs)", icon: FaBrain },
      { name: "Prompt Engineering", icon: FaBrain },
      { name: "OpenAI API", icon: FaRobot },
      { name: "LLM Integration", icon: FaBrain },
      { name: "AI-assisted Development", icon: FaRobot },
      { name: "GitHub Copilot", icon: SiGithub },
    ],
  },

  // ==========================
  // OT / ICS Security
  // ==========================

  {
    category: "OT / ICS Security",

    items: [
      { name: "Node-RED", icon: SiNodered },
      { name: "Modbus TCP", icon: FaNetworkWired },
      { name: "Contiki-NG", icon: FaNetworkWired },
    ],
  },

  // ==========================
  // Network & Firewall
  // ==========================

  {
    category: "Network & Firewall",

    items: [
      { name: "pfSense", icon: FaServer },
      { name: "iptables", icon: FaNetworkWired },
    ],
  },

  // ==========================
  // DevOps & Containerization
  // ==========================

  {
    category: "DevOps & Containerization",

    items: [
      { name: "Docker", icon: SiDocker },
      { name: "Docker Compose", icon: TbBrandDocker },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
    ],
  },

  // ==========================
  // Databases
  // ==========================

  {
    category: "Databases",

    items: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
    ],
  },

  // ==========================
  // Cloud Platforms
  // ==========================

  {
    category: "Cloud Platforms",

    items: [
      { name: "Firebase", icon: SiFirebase },
    ],
  },

  // ==========================
  // Tools & IDEs
  // ==========================

  {
    category: "Tools & IDEs",

    items: [
      { name: "VS Code", icon: VscVscode },
      { name: "Postman", icon: SiPostman },
      { name: "Android Studio", icon: SiAndroidstudio },
      { name: "IntelliJ IDEA", icon: SiIntellijidea },
      { name: "Eclipse IDE", icon: SiEclipseide },
      { name: "VirtualBox", icon: SiVirtualbox },
      { name: "Anaconda", icon: SiAnaconda },
    ],
  },

  // ==========================
  // Operating Systems
  // ==========================

  {
    category: "Operating Systems",

    items: [
      { name: "Ubuntu", icon: SiUbuntu },
      { name: "Windows", icon: FaWindows },
    ],
  },

];