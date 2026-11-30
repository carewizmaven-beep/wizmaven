
export interface ContactMethod {
  id: string;
  title: string;
  description: string;
  value: string;
  icon: string;
  href?: string;
}

export interface EnquiryOption {
  label: string;
  value: string;
}

export const contactInfo = {
  eyebrow: "GET IN TOUCH",
  title: "Let's Build What's Next.",
  description:
    "Have a project in mind, a technology requirement or a question about our services? Connect with our team to discuss the right way forward.",
  companyName: "WIZMAVEN Technologies LLP",
  brandName: "WIZMAVEN",
};

export const contactMethods: ContactMethod[] = [
  {
    id: "email",
    title: "Email Us",
    description:
      "Sales: sales@wizmaven.com | Support: support@wizmaven.com | General: contact@wizmaven.com",
    value: "contact@wizmaven.com",
    icon: "mail",
  },
  {
    id: "phone",
    title: "Call Us",
    description:
      "+91 99115 81222 | +91 99115 81333 | +91 97189 22333 | +91 77038 83223",
    value: "+91 11-45070507",
    icon: "phone",
  },
  {
    id: "location",
    title: "Our Location",
    description: "Corporate Office",
    value:
      "Plot No. 113, 31, 34/433, Office No. 24, Veer Savarkar Block, Main Road, Vikash Marg, New Delhi, East Delhi, DL 110092",
    icon: "map-pin",
  },
];

export const enquiryOptions: EnquiryOption[] = [
  {
    label: "IT Consulting",
    value: "it-consulting",
  },
  {
    label: "Software Development",
    value: "software-development",
  },
  {
    label: "Web Development",
    value: "web-development",
  },
  {
    label: "Mobile App Development",
    value: "mobile-app-development",
  },
  {
    label: "Cloud Solutions",
    value: "cloud-solutions",
  },
  {
    label: "IT Infrastructure",
    value: "it-infrastructure",
  },
  {
    label: "Cybersecurity",
    value: "cybersecurity",
  },
  {
    label: "Hardware Requirements",
    value: "hardware",
  },
  {
    label: "AMC & Technical Support",
    value: "technical-support",
  },
  {
    label: "Other Enquiry",
    value: "other",
  },
];

export const contactFormConfig = {
  title: "Tell Us What You Need.",
  description:
    "Share a few details about your requirement. Our team can review your enquiry and discuss the next steps.",
  fields: [
    {
      name: "fullName",
      label: "Full Name",
      placeholder: "Enter your full name",
      type: "text",
      required: true,
    },
    {
      name: "email",
      label: "Business Email",
      placeholder: "Enter your email address",
      type: "email",
      required: true,
    },
    {
      name: "phone",
      label: "Contact Number",
      placeholder: "Enter your contact number",
      type: "tel",
      required: false,
    },
    {
      name: "company",
      label: "Company Name",
      placeholder: "Enter your company name",
      type: "text",
      required: false,
    },
    {
      name: "service",
      label: "Area of Interest",
      placeholder: "Select a service",
      type: "select",
      required: true,
    },
    {
      name: "message",
      label: "Your Requirement",
      placeholder: "Tell us about your project or requirement...",
      type: "textarea",
      required: true,
    },
  ],
  submitLabel: "Submit Enquiry",
  successMessage:
    "Thank you for reaching out. Your enquiry has been received.",
};

export const supportConfig = {
  eyebrow: "SUPPORT & ASSISTANCE",
  title: "We're Here to Help.",
  description:
    "Need technical assistance or have a service-related question? Share your concern so the right support can be identified.",
  submitLabel: "Submit Support Request",
  successMessage:
    "Your support request has been received.",
};

export const contactCTA = {
  title: "Have a Technology Requirement?",
  description:
    "Start a conversation with our team and explore the right solution for your business.",
  buttonLabel: "Contact Us",
  route: "/contact",
};

export const contactRoutes = {
  main: "/contact",
  support: "/contact/support",
};
