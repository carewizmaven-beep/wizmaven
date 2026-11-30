
export interface ProductCategory {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  route: string;
  icon: string;
  audience: string;
  highlights: string[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: "software" | "hardware";
  shortDescription: string;
  description: string;
  image?: string;
  features: string[];
  specifications?: Record<string, string>;
  route: string;
  featured?: boolean;
  availability?: "available" | "enquiry" | "coming-soon";
}

export const productCategories: ProductCategory[] = [
  {
    id: "software",
    title: "Software Products",
    shortTitle: "Software",
    description:
      "Explore software solutions designed to simplify workflows, improve efficiency and support business operations.",
    route: "/products/software",
    icon: "code",
    audience: "Businesses seeking digital tools and software solutions",
    highlights: [
      "Business-focused applications",
      "Workflow and process automation",
      "Scalable digital solutions",
      "Integration-ready architecture",
    ],
  },
  {
    id: "hardware",
    title: "Hardware Products",
    shortTitle: "Hardware",
    description:
      "Discover technology hardware categories for business computing, networking and IT infrastructure requirements.",
    route: "/products/hardware",
    icon: "monitor",
    audience: "Businesses building or upgrading IT infrastructure",
    highlights: [
      "Computing equipment",
      "Networking and connectivity",
      "IT infrastructure components",
      "Business technology equipment",
    ],
  },
];

export const products: Product[] = [];

export const productsSection = {
  eyebrow: "OUR PRODUCTS",
  title: "Technology That Works for Your Business.",
  description:
    "Explore software and hardware product categories built around business needs, operational efficiency and technology requirements.",
  primaryCta: {
    label: "Explore Products",
    route: "/products",
  },
  secondaryCta: {
    label: "Discuss Your Requirements",
    route: "/contact/quote",
  },
};

export const productInquiry = {
  title: "Looking for the Right Technology?",
  description:
    "Tell us what your business needs. Our team can help you explore suitable software and hardware options.",
  cta: {
    label: "Enquire Now",
    route: "/contact/quote",
  },
};

export const productDetailsConfig = {
  title: "Product Details",
  description:
    "Find product information, features and specifications. Contact our team for availability and requirement-based enquiries.",
  backRoute: "/products",
  inquiryRoute: "/contact/quote",
};
