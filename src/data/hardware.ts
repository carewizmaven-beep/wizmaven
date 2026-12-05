
import {
  Camera,
  HardDrive,
  Monitor,
  Network,
  Printer,
  ScanBarcode,
  Server,
  Video,
  type LucideIcon,
} from "lucide-react";

export interface HardwareCategory {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  examples: string[];
}

export interface HardwareSolution {
  id: string;
  title: string;
  description: string;
  features: string[];
}

export interface HardwareSupportItem {
  id: string;
  title: string;
  description: string;
}

export const hardwareCategories: HardwareCategory[] = [
  {
    id: "computing",
    title: "Computing Devices",
    description:
      "Reliable desktops, laptops, and technical or product-design workstations for business productivity and performance.",
    icon: Monitor,
    examples: [
      "Business Laptops",
      "Desktop Computers",
      "Technical & Product Design Workstations",
    ],
  },
  {
    id: "networking",
    title: "Networking Solutions",
    description:
      "Network equipment that enables secure connectivity, efficient communication, and dependable business operations.",
    icon: Network,
    examples: ["Routers", "Network Switches", "Wireless Access Points"],
  },
  {
    id: "storage",
    title: "Storage Solutions",
    description:
      "Scalable storage technologies that help businesses manage, access, and protect their valuable data.",
    icon: HardDrive,
    examples: ["NAS Storage", "External Drives", "Storage Systems"],
  },
  {
    id: "security",
    title: "Security Devices",
    description:
      "Hardware solutions that support physical security, monitoring, and protection across business environments.",
    icon: Camera,
    examples: ["CCTV Cameras", "NVR Systems", "Access Control Devices"],
  },
  {
    id: "peripherals",
    title: "IT Peripherals",
    description:
      "Essential accessories and connected devices that improve workplace functionality and user productivity.",
    icon: Printer,
    examples: ["Printers", "Scanners", "Monitors", "Keyboards"],
  },
  {
    id: "infrastructure",
    title: "IT Infrastructure",
    description:
      "Core infrastructure hardware that supports reliable, scalable, and efficient IT environments.",
    icon: Server,
    examples: ["Servers", "Racks", "UPS Systems", "Data Centre Equipment"],
  },
  {
    id: "display-collaboration",
    title: "Display & Collaboration Systems",
    description:
      "Communication and display technology for connected workplaces and collaborative business environments.",
    icon: Video,
    examples: [
      "EPABX Systems",
      "Telepresence",
      "Video Conferencing",
      "Cloud-Managed Wi-Fi",
    ],
  },
  {
    id: "pos-iot",
    title: "POS & IoT Solutions",
    description:
      "Point-of-sale and IoT-based solutions with ongoing support for connected business operations.",
    icon: ScanBarcode,
    examples: ["Point-of-Sale Systems", "IoT Devices", "Smart Displays"],
  },
];

export const hardwareSolutions: HardwareSolution[] = [
  {
    id: "business-computing",
    title: "Business Computing",
    description:
      "Computing systems selected to support business applications, teams, and everyday operations.",
    features: [
      "Desktop and laptop systems",
      "Professional workstations",
      "Business-ready configurations",
    ],
  },
  {
    id: "network-infrastructure",
    title: "Network Infrastructure",
    description:
      "Connectivity infrastructure designed to support communication and connected workplaces.",
    features: [
      "Routers and switches",
      "Wireless networking",
      "Network infrastructure planning",
    ],
  },
  {
    id: "data-storage",
    title: "Data Storage",
    description:
      "Storage infrastructure that helps businesses organize and manage operational data.",
    features: [
      "Centralized storage systems",
      "Scalable storage options",
      "Data management infrastructure",
    ],
  },
  {
    id: "it-infrastructure",
    title: "IT Infrastructure",
    description:
      "Essential hardware infrastructure for dependable business technology environments.",
    features: [
      "Server infrastructure",
      "Rack and power solutions",
      "Infrastructure equipment",
    ],
  },
];

export const hardwareSupportItems: HardwareSupportItem[] = [
  {
    id: "hardware-consultation",
    title: "Hardware Consultation",
    description:
      "Guidance in identifying hardware requirements aligned with business needs.",
  },
  {
    id: "hardware-procurement",
    title: "Hardware Procurement",
    description:
      "Supply and maintenance of servers, storage and networking, with managed services.",
  },
  {
    id: "installation-setup",
    title: "Installation & Setup",
    description:
      "Support for hardware installation, configuration, and deployment.",
  },
  {
    id: "maintenance-support",
    title: "Maintenance & Support",
    description:
      "Ongoing assistance to help maintain reliable hardware operations.",
  },
];

export const hardwareSection = {
  eyebrow: "HARDWARE SOLUTIONS",
  title: "Reliable Technology Infrastructure for Business.",
  description:
    "Explore dependable hardware solutions that support connected, productive, and scalable business environments.",
};

export const hardwareInquiry = {
  title: "Looking for the Right Hardware?",
  description:
    "Share your business requirements with us and explore hardware options aligned with your operational needs.",
};
