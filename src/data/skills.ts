
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiPhp,
  SiDart,
  SiKotlin,
  SiFlutter,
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
  FaLock,
  FaCode,
} from "react-icons/fa";

import { VscVscode } from "react-icons/vsc";
import { TbBrandDocker } from "react-icons/tb";

export const skills = [


  {
    category: "Networking & Infrastructure",

    items: [
      { name: "TCP/IP", icon: FaNetworkWired },
      { name: "IPv4 / IPv6", icon: FaNetworkWired },
      { name: "Subnetting", icon: FaNetworkWired },
      { name: "DNS", icon: FaServer },
      { name: "DHCP", icon: FaServer },
      { name: "ARP", icon: FaNetworkWired },
      { name: "VLANs", icon: FaNetworkWired },
      { name: "Routing & Switching", icon: FaNetworkWired },
      { name: "Wireshark", icon: SiWireshark },
    ],
  },

  
  {
    category: "Firewalls & Network Security",

    items: [
      { name: "FortiGate", icon: FaShieldAlt },
      { name: "FortiOS", icon: FaShieldAlt },
      { name: "pfSense", icon: FaServer },
      { name: "iptables", icon: FaNetworkWired },
      { name: "Firewall Rules", icon: FaShieldAlt },
      { name: "Network Segmentation", icon: FaNetworkWired },
      { name: "Access Control", icon: FaLock },
    ],
  },

  

  {
    category: "Cybersecurity & Security Assessment",

    items: [
      { name: "Kali Linux", icon: SiKalilinux },
      { name: "Nmap", icon: FaNetworkWired },
      { name: "Burp Suite", icon: FaShieldAlt },
      { name: "Metasploit", icon: FaBug },
      { name: "John the Ripper", icon: FaKey },
      { name: "Ettercap", icon: FaBug },
      { name: "Bettercap", icon: FaBug },
      { name: "Vulnerability Assessment", icon: FaShieldAlt },
      { name: "OWASP Top 10", icon: FaShieldAlt },
      { name: "Web Application Security", icon: FaLock },
    ],
  },

  

  {
    category: "Cryptography & Security Fundamentals",

    items: [
      { name: "Symmetric Encryption", icon: FaLock },
      { name: "Asymmetric Encryption", icon: FaKey },
      { name: "Hashing", icon: FaCode },
      { name: "Digital Signatures", icon: FaKey },
      { name: "PKI", icon: FaShieldAlt },
      { name: "TLS / HTTPS", icon: FaLock },
      { name: "CIA Triad", icon: FaShieldAlt },
    ],
  },



  {
    category: "OT / ICS Security",

    items: [
      { name: "OT / ICS Security", icon: FaShieldAlt },
      { name: "Modbus TCP", icon: FaNetworkWired },
      { name: "Node-RED", icon: SiNodered },
      { name: "PLC / SCADA", icon: FaServer },
      { name: "OT Attack Simulation", icon: FaBug },
      { name: "OT Defense Simulation", icon: FaShieldAlt },
    ],
  },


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

  {
    category: "Frameworks & Libraries",

    items: [
      { name: "React.js", icon: SiReact },
      { name: "React Native", icon: SiReact },
      { name: "Flutter", icon: SiFlutter },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Laravel", icon: SiLaravel },
      { name: "Socket.IO", icon: SiSocketdotio },
    ],
  },

  {
    category: "Artificial Intelligence",

    items: [
      { name: "Generative AI", icon: FaRobot },
      { name: "Large Language Models (LLMs)", icon: FaBrain },
      { name: "OpenAI API", icon: FaRobot },
      { name: "Prompt Engineering", icon: FaBrain },
      { name: "LLM Integration", icon: FaBrain },
      { name: "AI-assisted Development", icon: FaRobot },
      { name: "GitHub Copilot", icon: SiGithub },
    ],
  },

  {
    category: "DevOps & Containerization",

    items: [
      { name: "Docker", icon: SiDocker },
      { name: "Docker Compose", icon: TbBrandDocker },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
    ],
  },


  {
    category: "Databases & Cloud Services",

    items: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
      { name: "Firebase", icon: SiFirebase },
    ],
  },


  {
    category: "Tools & Operating Systems",

    items: [
      { name: "VS Code", icon: VscVscode },
      { name: "Postman", icon: SiPostman },
      { name: "Android Studio", icon: SiAndroidstudio },
      { name: "IntelliJ IDEA", icon: SiIntellijidea },
      { name: "Eclipse IDE", icon: SiEclipseide },
      { name: "VirtualBox", icon: SiVirtualbox },
      { name: "Ubuntu", icon: SiUbuntu },
      { name: "Windows", icon: FaWindows },
    ],
  },

];
