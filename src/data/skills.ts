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
} from "react-icons/fa";

import { VscVscode } from "react-icons/vsc";
import { TbBrandDocker } from "react-icons/tb";

export const skills = [
  // ==========================
  // Languages
  // ==========================
  {
    category: "Languages",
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
  // Frameworks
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
      { name: "BurpSuite", icon: FaShieldAlt },
      { name: "Metasploit", icon: FaBug },
      { name: "John the Ripper", icon: FaKey },
      { name: "Ettercap", icon: FaBug },
      { name: "Bettercap", icon: FaBug },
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
  // DevOps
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
  // Cloud
  // ==========================
  {
    category: "Cloud Platforms",
    items: [{ name: "Firebase", icon: SiFirebase }],
  },

  // ==========================
  // Tools
  // ==========================
  {
    category: "Tools & IDEs",
    items: [
      { name: "VS Code", icon: VscVscode },
      { name: "Postman", icon: SiPostman },
      { name: "Android Studio", icon: SiAndroidstudio },
      { name: "IntelliJ IDEA", icon: SiIntellijidea },
      { name: "Eclipse", icon: SiEclipseide },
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