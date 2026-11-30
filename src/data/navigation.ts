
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
    label: "Hardware",
    path: "/hardware",
    description: "Technology hardware and infrastructure solutions",
    children: [
      {
        label: "Hardware Solutions",
        path: "/hardware/solutions",
        description: "Complete hardware solutions for businesses.",
      },
      {
        label: "Hardware Categories",
        path: "/hardware/categories",
        description: "Explore our hardware categories.",
      },
      {
        label: "Hardware Products",
        path: "/hardware/products",
        description: "Discover business technology products.",
      },
      {
        label: "Hardware Support",
        path: "/hardware/support",
        description: "Technical assistance and hardware support.",
      },
    ],
  },
  {
    label: "Services",
    path: "/services",
    description: "Technology services that drive business growth",
    children: [
      {
        label: "IT Consulting",
        path: "/services/consulting",
        description: "Strategic technology consulting.",
      },
      {
        label: "Software Development",
        path: "/services/software-development",
        description: "Custom software solutions.",
      },
      {
        label: "Web Development",
        path: "/services/web-development",
        description: "Modern and scalable web experiences.",
      },
      {
        label: "Mobile App Development",
        path: "/services/mobile-app-development",
        description: "Powerful mobile applications.",
      },
      {
        label: "Cloud Solutions",
        path: "/services/cloud-solutions",
        description: "Scalable cloud infrastructure.",
      },
      {
        label: "IT Infrastructure",
        path: "/services/infrastructure",
        description: "Reliable IT infrastructure management.",
      },
      {
        label: "Cybersecurity",
        path: "/services/cybersecurity",
        description: "Digital security and protection.",
      },
      {
        label: "AMC & Technical Support",
        path: "/services/technical-support",
        description: "Ongoing maintenance and technical assistance.",
      },
    ],
  },
  {
    label: "Industries",
    path: "/industries",
    description: "Technology solutions across industries",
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
    label: "Products",
    path: "/products",
    description: "Technology products for modern businesses",
    children: [
      {
        label: "Software Products",
        path: "/products/software",
      },
      {
        label: "Product Details",
        path: "/products/details",
      },
    ],
  },
  {
    label: "About Us",
    path: "/about",
    description: "Get to know WIZMAVEN Technologies LLP",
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
    label: "Contact",
    path: "/contact",
  },
];

export const contactNavigation = {
  label: "Let's Talk",
  path: "/contact",
};
