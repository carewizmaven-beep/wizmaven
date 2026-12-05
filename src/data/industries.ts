
import {
  Blocks,
  Bot,
  BookOpen,
  Building2,
  ChartNoAxesCombined,
  ClipboardList,
  Cloud,
  Database,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  MessagesSquare,
  Network,
  Package,
  RefreshCw,
  Settings,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Users,
  Wifi,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export interface Industry {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  overview: string;
  icon: LucideIcon;
  route: string;
  challenges: string[];
  solutions: {
    title: string;
    description: string;
    icon: LucideIcon;
  }[];
  benefits: string[];
  applications: string[];
}

export const industries: Industry[] = [
  {
    id: "healthcare",
    title: "Healthcare & Life Science",
    shortTitle: "Healthcare",
    tagline:
      "Transforming healthcare environments through dependable IT infrastructure, advanced networking and integrated technology solutions.",
    description:
      "From connected systems to secure digital environments, we help healthcare organisations strengthen operational efficiency and embrace technology-driven progress.",
    overview:
      "Healthcare organizations require reliable systems, secure information management, and efficient digital workflows. We focus on technology solutions that support healthcare administration, information accessibility, infrastructure, and operational coordination.",
    icon: HeartPulse,
    route: "/industries-we-serve/healthcare",
    challenges: [
      "Fragmented information systems",
      "Manual administrative workflows",
      "Data security and access management",
      "Disconnected operational processes",
    ],
    solutions: [
      {
        title: "Healthcare Management Systems",
        description:
          "Digital platforms supporting administrative and operational workflows.",
        icon: ClipboardList,
      },
      {
        title: "Data Management & Integration",
        description:
          "Organized information systems and connected digital environments.",
        icon: Database,
      },
      {
        title: "IT Infrastructure",
        description:
          "Technology infrastructure supporting reliable healthcare operations.",
        icon: Network,
      },
      {
        title: "Security & Data Protection",
        description:
          "Security-focused practices for sensitive digital environments.",
        icon: ShieldCheck,
      },
    ],
    benefits: [
      "More organized digital workflows",
      "Improved information accessibility",
      "Better system connectivity",
      "Stronger technology infrastructure",
    ],
    applications: [
      "Hospitals and clinics",
      "Diagnostic laboratories",
      "Healthcare administration",
      "Medical service organizations",
    ],
  },

  {
    id: "education",
    title: "Education",
    shortTitle: "Education",
    tagline:
      "Creating smarter educational environments through technology that connects classrooms, campuses and communities.",
    description:
      "Our solutions help institutions embrace digital transformation, strengthen campus infrastructure and enable seamless learning experiences through reliable and integrated technology.",
    overview:
      "Educational institutions increasingly depend on digital platforms, connected infrastructure, and efficient administrative systems. We focus on enabling technology environments that support learning management, institutional workflows, and digital accessibility.",
    icon: GraduationCap,
    route: "/industries-we-serve/education",
    challenges: [
      "Disconnected institutional systems",
      "Manual student administration",
      "Limited digital learning infrastructure",
      "Inefficient communication workflows",
    ],
    solutions: [
      {
        title: "Learning Management Platforms",
        description:
          "Digital environments supporting structured learning activities.",
        icon: BookOpen,
      },
      {
        title: "Student Management Systems",
        description:
          "Technology-enabled student information and administrative workflows.",
        icon: Users,
      },
      {
        title: "Smart Campus Infrastructure",
        description:
          "Connected networking and IT infrastructure for educational institutions.",
        icon: Wifi,
      },
      {
        title: "Digital Collaboration",
        description:
          "Technology platforms that support communication and collaboration.",
        icon: MessagesSquare,
      },
    ],
    benefits: [
      "More efficient institutional workflows",
      "Improved digital accessibility",
      "Connected learning environments",
      "Organized student information management",
    ],
    applications: [
      "Schools and colleges",
      "Universities",
      "Training institutes",
      "Online education platforms",
    ],
  },

  {
    id: "banking-finance",
    title: "Banking & Finance",
    shortTitle: "Banking & Finance",
    tagline:
      "Financial operations demand technology that delivers reliability, security and seamless performance.",
    description:
      "We help create connected and secure IT environments through modern infrastructure, integrated systems and technology solutions that strengthen operational capabilities and support the evolving financial landscape.",
    overview:
      "Financial organizations operate in technology-intensive environments where system reliability, information security, and efficient processes are essential. We focus on supporting digital infrastructure, business applications, integration, and security-oriented technology practices.",
    icon: Landmark,
    route: "/industries-we-serve/banking-finance",
    challenges: [
      "Complex technology infrastructure",
      "Data security and access requirements",
      "Disconnected financial applications",
      "Operational process complexity",
    ],
    solutions: [
      {
        title: "Business Application Integration",
        description:
          "Connected applications and structured business technology workflows.",
        icon: Workflow,
      },
      {
        title: "Secure IT Infrastructure",
        description:
          "Infrastructure planning with security and reliability considerations.",
        icon: ShieldCheck,
      },
      {
        title: "Data Management",
        description:
          "Organized data environments supporting business information needs.",
        icon: Database,
      },
      {
        title: "Process Automation",
        description:
          "Automation opportunities for repetitive operational workflows.",
        icon: Bot,
      },
    ],
    benefits: [
      "Better system integration",
      "Improved operational organization",
      "Security-focused infrastructure",
      "More efficient business processes",
    ],
    applications: [
      "Financial service organizations",
      "Banking operations",
      "Accounting and finance teams",
      "Fintech business environments",
    ],
  },

  {
    id: "retail",
    title: "Retail",
    shortTitle: "Retail",
    tagline:
      "Transforming retail environments through reliable technology infrastructure, connected systems and intelligent digital solutions.",
    description:
      "We help retail businesses streamline operations, strengthen connectivity, integrate essential business technologies and create seamless experiences that support evolving customer expectations and business growth.",
    overview:
      "Retail and e-commerce businesses depend on connected digital platforms, efficient inventory workflows, and reliable customer-facing systems. We focus on technology solutions that support digital commerce, operational coordination, and business scalability.",
    icon: ShoppingBag,
    route: "/industries-we-serve/retail",
    challenges: [
      "Disconnected sales channels",
      "Inventory management complexity",
      "Manual operational workflows",
      "Inconsistent digital customer experiences",
    ],
    solutions: [
      {
        title: "E-Commerce Development",
        description:
          "Digital storefronts and commerce platforms for online business operations.",
        icon: ShoppingCart,
      },
      {
        title: "Inventory Management Systems",
        description:
          "Technology-supported inventory tracking and operational workflows.",
        icon: Package,
      },
      {
        title: "Business Integration",
        description:
          "Connected systems supporting sales, operations, and information flow.",
        icon: Workflow,
      },
      {
        title: "Customer Experience Platforms",
        description:
          "Digital experiences designed to support customer interactions.",
        icon: Users,
      },
    ],
    benefits: [
      "Improved operational coordination",
      "Better inventory visibility",
      "Connected digital commerce",
      "Consistent customer experiences",
    ],
    applications: [
      "Retail businesses",
      "Online marketplaces",
      "D2C brands",
      "Wholesale and distribution",
    ],
  },

  {
    id: "manufacturing",
    title: "Manufacturing",
    shortTitle: "Manufacturing",
    tagline:
      "Driving manufacturing progress through connected technology and smarter infrastructure.",
    description:
      "We help industries integrate essential systems, strengthen operational connectivity and create technology-enabled environments that improve coordination, simplify processes and support evolving production demands.",
    overview:
      "Manufacturing environments require coordinated systems, reliable infrastructure, and effective information flow. We focus on digital platforms and technology integration that support production-related workflows, business operations, and industrial connectivity.",
    icon: Factory,
    route: "/industries-we-serve/manufacturing",
    challenges: [
      "Disconnected operational systems",
      "Limited process visibility",
      "Manual information management",
      "Complex infrastructure requirements",
    ],
    solutions: [
      {
        title: "Industrial IT Infrastructure",
        description:
          "Reliable technology environments supporting industrial operations.",
        icon: Network,
      },
      {
        title: "Process Management Systems",
        description:
          "Digital platforms for organizing and managing business workflows.",
        icon: Settings,
      },
      {
        title: "Data & Reporting Solutions",
        description:
          "Structured information systems for operational visibility.",
        icon: ChartNoAxesCombined,
      },
      {
        title: "System Integration",
        description:
          "Connected technology environments supporting information exchange.",
        icon: Workflow,
      },
    ],
    benefits: [
      "Improved process visibility",
      "Better information coordination",
      "More organized workflows",
      "Connected operational systems",
    ],
    applications: [
      "Manufacturing facilities",
      "Industrial organizations",
      "Production environments",
      "Supply chain operations",
    ],
  },

  {
    id: "enterprise",
    title: "Private Corporates",
    shortTitle: "Corporate",
    tagline:
      "Transforming enterprise operations through connected infrastructure and intelligent technology.",
    description:
      "From enterprise networking and infrastructure modernisation to system integration and managed services, we help organisations build efficient, reliable and adaptable technology ecosystems.",
    overview:
      "Enterprises manage complex operations across departments, systems, infrastructure, and digital platforms. We focus on technology solutions that improve connectivity, support operational efficiency, and align digital capabilities with organizational objectives.",
    icon: Building2,
    route: "/industries-we-serve/enterprise",
    challenges: [
      "Complex multi-system environments",
      "Fragmented business workflows",
      "Infrastructure scalability requirements",
      "Technology modernization challenges",
    ],
    solutions: [
      {
        title: "Enterprise Software Solutions",
        description:
          "Custom applications designed around organizational requirements.",
        icon: Blocks,
      },
      {
        title: "Infrastructure & Networking",
        description:
          "Connected technology environments supporting business operations.",
        icon: Network,
      },
      {
        title: "Cloud & System Integration",
        description:
          "Scalable infrastructure and integrated business applications.",
        icon: Cloud,
      },
      {
        title: "Digital Transformation",
        description:
          "Technology modernization aligned with business objectives.",
        icon: RefreshCw,
      },
    ],
    benefits: [
      "Better cross-system connectivity",
      "Improved operational coordination",
      "Scalable technology environments",
      "More structured digital operations",
    ],
    applications: [
      "Corporate offices",
      "Large business organizations",
      "Multi-location enterprises",
      "Professional service organizations",
    ],
  },
];

export const industriesSection = {
  eyebrow: "INDUSTRIES WE SERVE",
  heading: "Technology Designed Around Industry Needs.",
  description:
    "Every industry has different operational demands. We bring together adaptable technology capabilities to address sector-specific challenges and evolving business requirements.",
  cta: "Explore Industry Solutions",
};

export const additionalIndustryVerticals = [
  "Energy (Oil & Gas)",
  "Real Estate",
  "Automotive",
  "Entertainment",
  "Communication",
  "Government",
  "Transportation",
  "Hospitality & Travel",
  "BPO & Outsourcing",
  "Trading & Advisory",
  "Public Sector Undertakings (PSUs)",
] as const;
