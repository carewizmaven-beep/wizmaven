
export interface NavItem {
  label: string;
  path: string;
  description?: string;
  children?: NavItem[];
}

export const navigation: NavItem[] = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Our Story",
    path: "/our-story",
    description: "Discover WIZMAVEN",
    children: [
      {
        label: "Company Overview",
        path: "/our-story/company",
      },
      {
        label: "Mission & Vision",
        path: "/our-story/mission-vision",
      },
      {
        label: "Our Team",
        path: "/our-story/team",
      },
      {
        label: "Why Choose Us",
        path: "/our-story/why-us",
      },
    ],
  },
  {
    label: "What We Do",
    path: "/what-we-do",
    description: "Technology services that accelerate business growth",
    children: [
      {
        label: "IT Consulting",
        path: "/what-we-do/consulting",
        description: "Strategic guidance for smarter technology decisions.",
      },
      {
        label: "Software Development",
        path: "/what-we-do/software-development",
        description: "Custom software tailored to your business needs.",
      },
      {
        label: "Web Development",
        path: "/what-we-do/web-development",
        description: "Modern, scalable digital experiences.",
      },
      {
        label: "Mobile App Development",
        path: "/what-we-do/mobile-app-development",
        description: "Intuitive mobile applications for connected businesses.",
      },
      {
        label: "Cloud Solutions",
        path: "/what-we-do/cloud-solutions",
        description: "Flexible, scalable cloud infrastructure.",
      },
      {
        label: "IT Infrastructure",
        path: "/what-we-do/infrastructure",
        description: "Reliable, expertly managed IT infrastructure.",
      },
      {
        label: "Cybersecurity",
        path: "/what-we-do/cybersecurity",
        description: "Proactive digital security and data protection.",
      },
      {
        label: "AMC & Technical Support",
        path: "/what-we-do/technical-support",
        description: "Ongoing maintenance and responsive technical support.",
      },
      {
        label: "Hardware & Infrastructure",
        path: "/what-we-do/hardware",
        description: "Business technology, hardware and infrastructure solutions.",
        children: [
          {
            label: "Hardware Solutions",
            path: "/what-we-do/hardware/solutions",
            description: "End-to-end hardware solutions for businesses.",
          },
          {
            label: "Hardware Categories",
            path: "/what-we-do/hardware/categories",
            description: "Explore hardware categories for your business.",
          },
          {
            label: "Hardware Products",
            path: "/what-we-do/hardware/products",
            description: "Discover technology products for modern businesses.",
          },
          {
            label: "Hardware Support",
            path: "/what-we-do/hardware/support",
            description: "Expert technical assistance and hardware support.",
          },
        ],
      },
    ],
  },
  {
    label: "Industries We Serve",
    path: "/industries-we-serve",
    description: "Purposeful technology solutions across industries.",
    children: [
      {
        label: "Healthcare",
        path: "/industries-we-serve/healthcare",
      },
      {
        label: "Education",
        path: "/industries-we-serve/education",
      },
      {
        label: "Banking & Finance",
        path: "/industries-we-serve/banking-finance",
      },
      {
        label: "Retail & E-commerce",
        path: "/industries-we-serve/retail",
      },
      {
        label: "Manufacturing",
        path: "/industries-we-serve/manufacturing",
      },
      {
        label: "Corporate & Enterprises",
        path: "/industries-we-serve/enterprise",
      },
    ],
  },
  {
    label: "Technology Portfolio",
    path: "/technology-portfolio",
    description: "Technology products designed for modern businesses.",
    children: [
      {
        label: "Software Products",
        path: "/technology-portfolio/software",
      },
      {
        label: "Hardware Products",
        path: "/technology-portfolio/hardware",
      },
    ],
  },
  {
    label: "Contact",
    path: "/contact",
  },
];

export const contactNavigation = {
  label: "Let's Talk",
  path: "/contact#contact-form",
};
