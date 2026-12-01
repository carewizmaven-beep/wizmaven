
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
    path: "/about",
    description: "Discover WIZMAVEN",
    children: [
      {
        label: "Company Overview",
        path: "/about/company",
      },
      {
        label: "Mission & Vision",
        path: "/about/mission-vision",
      },
      {
        label: "Our Team",
        path: "/about/team",
      },
      {
        label: "Why Choose Us",
        path: "/about/why-us",
      },
    ],
  },
  {
    label: "What We Do",
    path: "/services",
    description: "Technology services that accelerate business growth",
    children: [
      {
        label: "IT Consulting",
        path: "/services/consulting",
        description: "Strategic guidance for smarter technology decisions.",
      },
      {
        label: "Software Development",
        path: "/services/software-development",
        description: "Custom software tailored to your business needs.",
      },
      {
        label: "Web Development",
        path: "/services/web-development",
        description: "Modern, scalable digital experiences.",
      },
      {
        label: "Mobile App Development",
        path: "/services/mobile-app-development",
        description: "Intuitive mobile applications for connected businesses.",
      },
      {
        label: "Cloud Solutions",
        path: "/services/cloud-solutions",
        description: "Flexible, scalable cloud infrastructure.",
      },
      {
        label: "IT Infrastructure",
        path: "/services/infrastructure",
        description: "Reliable, expertly managed IT infrastructure.",
      },
      {
        label: "Cybersecurity",
        path: "/services/cybersecurity",
        description: "Proactive digital security and data protection.",
      },
      {
        label: "AMC & Technical Support",
        path: "/services/technical-support",
        description: "Ongoing maintenance and responsive technical support.",
      },
      {
        label: "Hardware & Infrastructure",
        path: "/hardware",
        description: "Business technology, hardware and infrastructure solutions.",
        children: [
          {
            label: "Hardware Solutions",
            path: "/hardware/solutions",
            description: "End-to-end hardware solutions for businesses.",
          },
          {
            label: "Hardware Categories",
            path: "/hardware/categories",
            description: "Explore hardware categories for your business.",
          },
          {
            label: "Hardware Products",
            path: "/hardware/products",
            description: "Discover technology products for modern businesses.",
          },
          {
            label: "Hardware Support",
            path: "/hardware/support",
            description: "Expert technical assistance and hardware support.",
          },
        ],
      },
    ],
  },
  {
    label: "Industries We Serve",
    path: "/industries",
    description: "Purposeful technology solutions across industries.",
    children: [
      {
        label: "Healthcare",
        path: "/industries/healthcare",
      },
      {
        label: "Education",
        path: "/industries/education",
      },
      {
        label: "Banking & Finance",
        path: "/industries/banking-finance",
      },
      {
        label: "Retail & E-commerce",
        path: "/industries/retail",
      },
      {
        label: "Manufacturing",
        path: "/industries/manufacturing",
      },
      {
        label: "Corporate & Enterprises",
        path: "/industries/enterprise",
      },
    ],
  },
  {
    label: "Technology Portfolio",
    path: "/products",
    description: "Technology products designed for modern businesses.",
    children: [
      {
        label: "Software Products",
        path: "/products/software",
      },
      {
        label: "Hardware Products",
        path: "/products/hardware",
      },
      {
        label: "Product Details",
        path: "/products/details",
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
