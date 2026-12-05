
import {
  BriefcaseBusiness,
  Cloud,
  Code2,
  Headset,
  MonitorSmartphone,
  Network,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  description: string;
  overview: string;
  icon: LucideIcon;
  route: string;
  features: string[];
  benefits: string[];
  applications: string[];
  process: {
    title: string;
    description: string;
  }[];
  cta: string;
}

export const services: Service[] = [
  {
    id: "it-consulting",
    title: "IT Consulting & Strategy",
    shortTitle: "IT Consulting",
    category: "IT Strategy",
    tagline: "Make technology work for your business.",
    description:
      "Strategic IT consulting that connects business objectives with the right technology decisions.",
    overview:
      "We help organizations evaluate their technology landscape, identify operational gaps, and define practical IT strategies. From technology planning to digital transformation roadmaps, our approach focuses on aligning technology investments with business priorities.",
    icon: BriefcaseBusiness,
    route: "/what-we-do/consulting",
    features: [
      "IT strategy and technology planning",
      "Technology assessment and gap analysis",
      "Digital transformation consulting",
      "IT infrastructure planning",
      "Technology integration strategy",
      "IT optimization and modernization",
    ],
    benefits: [
      "Better technology investment decisions",
      "Improved operational alignment",
      "Reduced technology complexity",
      "Clearer digital transformation direction",
    ],
    applications: [
      "Business technology planning",
      "IT modernization initiatives",
      "Infrastructure optimization",
      "Digital transformation projects",
    ],
    process: [
      {
        title: "Discover",
        description:
          "Understand business goals, current systems, and technology challenges.",
      },
      {
        title: "Evaluate",
        description:
          "Assess existing infrastructure, processes, and opportunities.",
      },
      {
        title: "Strategize",
        description:
          "Develop a practical technology roadmap aligned with business goals.",
      },
      {
        title: "Optimize",
        description:
          "Support implementation planning and continuous improvement.",
      },
    ],
    cta: "Discuss Your IT Strategy",
  },

  {
    id: "software-development",
    title: "Custom Software Development",
    shortTitle: "Software Development",
    category: "Software Development",
    tagline: "Software designed around your business.",
    description:
      "Tailored software applications designed around specific business requirements and workflows.",
    overview:
      "We approach software development with a focus on functionality, scalability, usability, and maintainability. From requirement analysis to application development, we create software solutions that support business operations and evolving organizational needs.",
    icon: Code2,
    route: "/what-we-do/software-development",
    features: [
      "Custom business applications",
      "Enterprise software development",
      "Workflow and process automation",
      "API development and integration",
      "Database-driven applications",
      "Software maintenance and enhancement",
    ],
    benefits: [
      "Solutions aligned with business workflows",
      "Improved process efficiency",
      "Greater operational flexibility",
      "Scalable application architecture",
    ],
    applications: [
      "Business management systems",
      "Internal operational platforms",
      "Enterprise applications",
      "Custom workflow solutions",
    ],
    process: [
      {
        title: "Requirements",
        description:
          "Understand functional requirements and business objectives.",
      },
      {
        title: "Architecture",
        description:
          "Plan application structure, technology stack, and data architecture.",
      },
      {
        title: "Development",
        description:
          "Develop and integrate application features.",
      },
      {
        title: "Testing & Delivery",
        description:
          "Validate functionality, resolve issues, and prepare deployment.",
      },
    ],
    cta: "Discuss Your Software Project",
  },

  {
    id: "web-development",
    title: "Web Development & Digital Experiences",
    shortTitle: "Web Development",
    category: "Digital Development",
    tagline: "Digital experiences designed to make an impact.",
    description:
      "Modern, responsive, and performance-focused websites and web applications for growing businesses.",
    overview:
      "We develop digital experiences that unite thoughtful interface design, functional architecture and responsive technology. We craft websites and web applications that communicate clearly, advance business objectives and deliver consistent experiences across devices.",
    icon: MonitorSmartphone,
    route: "/what-we-do/web-development",
    features: [
      "Corporate website development",
      "Custom web application development",
      "Responsive UI development",
      "E-commerce website development",
      "Frontend and backend integration",
      "Website maintenance and optimization",
    ],
    benefits: [
      "Stronger digital brand presence",
      "Consistent cross-device experiences",
      "Improved website usability",
      "Scalable digital platforms",
    ],
    applications: [
      "Corporate websites",
      "Business portals",
      "E-commerce platforms",
      "Customer-facing web applications",
    ],
    process: [
      {
        title: "Plan",
        description:
          "Define website objectives, audience, structure, and requirements.",
      },
      {
        title: "Design",
        description:
          "Design user-focused interfaces and engaging visual experiences.",
      },
      {
        title: "Develop",
        description:
          "Develop responsive front ends and functional back ends.",
      },
      {
        title: "Launch",
        description:
          "Test, optimize, and prepare the website for deployment.",
      },
    ],
    cta: "Start Your Web Project",
  },

  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile App Development",
    category: "Mobile App Development",
    tagline: "Powerful mobile solutions for connected businesses.",
    description:
      "User-focused mobile applications designed to extend digital services and improve accessibility.",
    overview:
      "We develop mobile applications with a focus on usability, functionality and performance. From planning and integration through deployment, our solutions support customer engagement and business operations.",
    icon: Smartphone,
    route: "/what-we-do/mobile-app-development",
    features: [
      "Android application development",
      "iOS application development",
      "Cross-platform application development",
      "Mobile UI and UX development",
      "API and backend integration",
      "Application maintenance and updates",
    ],
    benefits: [
      "Improved mobile accessibility",
      "Convenient digital interactions",
      "Better customer engagement opportunities",
      "Flexible application experiences",
    ],
    applications: [
      "Business mobile applications",
      "Customer service applications",
      "Enterprise mobility solutions",
      "Digital service platforms",
    ],
    process: [
      {
        title: "Concept",
        description:
          "Identify application goals, users, and essential functionality.",
      },
      {
        title: "Experience Design",
        description:
          "Plan user journeys, interface structure, and interactions.",
      },
      {
        title: "Development",
        description:
          "Develop application features and integrate required systems.",
      },
      {
        title: "Deployment",
        description:
          "Test, optimize, and prepare the application for release.",
      },
    ],
    cta: "Discuss Your App Idea",
  },

  {
    id: "cloud-solutions",
    title: "Cloud Solutions & Integration",
    shortTitle: "Cloud Solutions",
    category: "Cloud Technology",
    tagline: "Flexible, scalable infrastructure for your digital future.",
    description:
      "Cloud-focused solutions that support application deployment, infrastructure flexibility, and digital scalability.",
    overview:
      "We help businesses explore cloud technologies for hosting, infrastructure modernization, application deployment, and system integration. Our approach considers business requirements, performance, security, and long-term operational needs.",
    icon: Cloud,
    route: "/what-we-do/cloud-solutions",
    features: [
      "Cloud infrastructure planning",
      "Private, public and hybrid cloud solutions",
      "Cloud application deployment",
      "Managed cloud migration and optimization",
      "Cloud system integration",
      "Infrastructure optimization",
      "Cloud monitoring and support",
    ],
    benefits: [
      "Flexible infrastructure management",
      "Improved resource utilization",
      "Scalable computing environments",
      "Greater deployment flexibility",
    ],
    applications: [
      "Business application hosting",
      "Cloud-based collaboration",
      "Infrastructure modernization",
      "Distributed application environments",
    ],
    process: [
      {
        title: "Assessment",
        description:
          "Evaluate current infrastructure and cloud requirements.",
      },
      {
        title: "Architecture",
        description:
          "Plan suitable cloud architecture and deployment strategy.",
      },
      {
        title: "Implementation",
        description:
          "Configure, integrate, and deploy cloud environments.",
      },
      {
        title: "Optimization",
        description:
          "Monitor performance and improve resource utilization.",
      },
    ],
    cta: "Explore Cloud Solutions",
  },

  {
    id: "it-infrastructure",
    title: "IT Infrastructure & Networking",
    shortTitle: "IT Infrastructure",
    category: "Infrastructure Technology",
    tagline: "The technology foundation behind reliable operations.",
    description:
      "Infrastructure and networking solutions designed to support stable, connected, and efficient IT environments.",
    overview:
      "We support organizations in planning, deploying, and maintaining IT infrastructure. From network environments to computing systems and infrastructure integration, our approach emphasizes reliability, connectivity, and operational continuity.",
    icon: Network,
    route: "/what-we-do/infrastructure",
    features: [
      "IT infrastructure planning",
      "Data centre setup and business continuity planning",
      "Network design and configuration",
      "Scalable network creation",
      "Server and system integration",
      "Structured cabling and active/passive switching",
      "Hardware and software deployment",
      "Infrastructure maintenance",
      "IT environment optimization",
    ],
    benefits: [
      "Reliable technology environments",
      "Improved network connectivity",
      "Better infrastructure organization",
      "Support for business continuity",
    ],
    applications: [
      "Office IT infrastructure",
      "Enterprise networking",
      "Server environments",
      "Multi-location IT systems",
    ],
    process: [
      {
        title: "Survey",
        description:
          "Understand infrastructure requirements and existing systems.",
      },
      {
        title: "Design",
        description:
          "Plan network architecture and infrastructure components.",
      },
      {
        title: "Deploy",
        description:
          "Configure and integrate the required infrastructure.",
      },
      {
        title: "Maintain",
        description:
          "Monitor, maintain, and optimize the IT environment.",
      },
    ],
    cta: "Plan Your IT Infrastructure",
  },

  {
    id: "cybersecurity",
    title: "Cybersecurity & Data Protection",
    shortTitle: "Cybersecurity",
    category: "Digital Security",
    tagline: "Strengthening security across digital environments.",
    description:
      "Security-focused technology practices that help organizations protect systems, manage risks, and safeguard digital information.",
    overview:
      "We approach cybersecurity through infrastructure awareness, security assessment, access management, and data protection practices. Our focus is to help businesses identify potential vulnerabilities and strengthen their overall security posture.",
    icon: ShieldCheck,
    route: "/what-we-do/cybersecurity",
    features: [
      "Security assessment and consultation",
      "Network security planning",
      "Firewall, antivirus and gateway security",
      "Access control management",
      "Data protection practices",
      "Physical surveillance (CCTV)",
      "Security configuration support",
      "Security monitoring guidance",
    ],
    benefits: [
      "Improved security awareness",
      "Stronger access management",
      "Better data protection practices",
      "More informed risk management",
    ],
    applications: [
      "Enterprise IT environments",
      "Business network security",
      "Digital data environments",
      "Access-controlled applications",
    ],
    process: [
      {
        title: "Assess",
        description:
          "Review systems, security practices, and potential exposure areas.",
      },
      {
        title: "Identify",
        description:
          "Understand risks and prioritize security requirements.",
      },
      {
        title: "Strengthen",
        description:
          "Recommend and implement appropriate security measures.",
      },
      {
        title: "Review",
        description:
          "Evaluate security practices and identify improvement opportunities.",
      },
    ],
    cta: "Strengthen Your Security",
  },

  {
    id: "technical-support",
    title: "Managed IT Services & Support",
    shortTitle: "Managed Services",
    category: "Managed IT Services",
    tagline: "SLA-driven support for reliable IT operations.",
    description:
      "Managed infrastructure, proactive maintenance and on-demand support for business technology environments.",
    overview:
      "We deliver an industry best-practice, SLA-driven service model with mission-critical 24x7 support on demand and remote management. Skilled resources cover server, storage, networking and switching across OEM brands, with pre-emptive maintenance and continuous monitoring to help minimise downtime.",
    icon: Headset,
    route: "/what-we-do/technical-support",
    features: [
      "Annual Maintenance Contract planning",
      "Network, server and storage management",
      "Capacity planning and helpdesk support",
      "24x7x365 helpdesk on demand",
      "Proactive remote management and continuous monitoring",
      "IT facility management and on-site / on-call services",
      "Device procurement and deployment",
      "Software version and license management",
      "Hardware troubleshooting assistance",
      "Software support and maintenance",
      "Network maintenance support",
      "System health checks",
      "IT issue resolution assistance",
    ],
    benefits: [
      "Better technology maintenance",
      "Reduced operational disruption",
      "Improved system reliability",
      "Organized technical assistance",
    ],
    applications: [
      "Corporate IT environments",
      "Office infrastructure",
      "Business computing systems",
      "Network and hardware environments",
    ],
    process: [
      {
        title: "Understand",
        description:
          "Identify systems, support requirements, and maintenance needs.",
      },
      {
        title: "Plan",
        description:
          "Define the support scope and maintenance schedule.",
      },
      {
        title: "Support",
        description:
          "Provide technical assistance and agreed maintenance activities.",
      },
      {
        title: "Review",
        description:
          "Evaluate system health and ongoing support requirements.",
      },
    ],
    cta: "Request Technical Support",
  },
];

export const serviceCategories = [
  "IT Strategy",
  "Software Development",
  "Digital Development",
  "Mobile App Development",
  "Cloud Technology",
  "Infrastructure Technology",
  "Digital Security",
  "IT Support",
] as const;

export const servicesSection = {
  eyebrow: "WHAT WE DO",
  heading: "Technology Solutions. Created for Progress.",
  description:
    "From software development and digital transformation to cloud infrastructure and IT support, we bring together the capabilities businesses need to evolve with technology.",
  cta: "Explore All Services",
};
