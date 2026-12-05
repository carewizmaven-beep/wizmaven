import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Clock3,
  MessageSquare,
  Send,
  CheckCircle2,
  Globe2,
} from "lucide-react";

import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import Button from "../../components/Button";

const contactDetails = [
  {
    icon: Mail,
    title: "Email Us",
    value: "contact@wizmaven.com",
    description:
      "Sales: sales@wizmaven.com | Support: support@wizmaven.com",
    href: "mailto:contact@wizmaven.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    value:
      "+91 120 654 6094\n+91 120 6546094\n99111581333\n9718922333",
    description: "Speak with our team.",
    href: "tel:+911206546094",
  },
  {
    icon: MapPin,
    title: "Our Locations",
    value: "NCR, CHANDIGARH, JAIPUR, INDORE, PUNE, MUMBAI, BANGLURU, CHENNAI, KOLKATA",
    description: "We serve clients across these locations.",
    href: "",
  },
];

const enquiryTypes = [
  "General Enquiry",
  "IT Consulting",
  "Software Development",
  "Web Development",
  "Mobile App Development",
  "Cloud Solutions",
  "Hardware Solutions",
  "Cybersecurity",
  "Technical Support",
  "Other",
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    enquiry: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
    setErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Record<string, string> = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const company = formData.company.trim();
    const message = formData.message.trim();

    if (name.length < 2) {
      nextErrors.name = "Please enter at least 2 characters.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (
      phone &&
      (!/^\+?[0-9\s()-]+$/.test(phone) ||
        phone.replace(/\D/g, "").length < 7 ||
        phone.replace(/\D/g, "").length > 15)
    ) {
      nextErrors.phone = "Please enter a valid 7 to 15 digit phone number.";
    }
    if (!formData.enquiry) {
      nextErrors.enquiry = "Please select an enquiry type.";
    }
    if (message.length < 10) {
      nextErrors.message = "Please enter at least 10 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      document
        .querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
          `[name="${firstField}"]`,
        )
        ?.focus();
      return;
    }

    const subject = encodeURIComponent(
      `Website Enquiry - ${formData.enquiry}`
    );

    const body = encodeURIComponent(
      `      Name: ${name}
      Email: ${email}
      Phone: ${phone || "Not provided"}
      Company: ${company || "Not provided"}
Enquiry Type: ${formData.enquiry}

Message:
${message}`
    );

    window.location.href = `mailto:contact@wizmaven.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="page-hero-banner relative isolate min-h-[500px] w-full overflow-hidden bg-[#020617] text-white sm:min-h-[560px] lg:aspect-[2/1] lg:min-h-[560px]">
        <img
          src="/images/contact-hero-background.png"
          alt=""
          aria-hidden="true"
          width={1365}
          height={768}
          className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#020617]/45 via-[#020617]/20 to-transparent"
        />
        <div className="relative z-10 mx-auto flex min-h-[500px] max-w-7xl items-start px-6 pb-12 pt-24 sm:min-h-[560px] sm:px-8 sm:pt-28 lg:h-full lg:min-h-0 lg:pb-0 lg:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Let's Shape What's Next
              <span className="block text-white">
                Something Meaningful...
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              Have a challenge to solve or an idea to bring to life? Connect
              with <strong className="font-bold">WIZMAVEN</strong> and discuss
              how our IT solutions
              can support your business.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="#contact-form" variant="primary" showArrow>
                Start a Conversation
              </Button>

              <Button
                to="/our-story"
                variant="outline"
                showArrow
                className="border-white/20 text-white hover:border-[#00BFFF] hover:bg-[#020617]/40"
              >
                Discover Our Company
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Every Great Solution Starts With a Conversation."
            description="Tell us what you are working towards. Our team is ready to understand your requirements and explore the right technology approach."
            align="center"
          />

          <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3">
            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#A9EFFF] hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFFAFF] text-[#0052C2] transition-colors group-hover:bg-[#020617] group-hover:text-[#00BFFF]">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  {item.title === "Our Locations" ? (
                    <>
                      <p className="mt-2 font-semibold text-[#0052C2]">
                        {item.description}
                      </p>

                      <p className="mt-4 text-sm font-bold tracking-wide text-slate-900">
                        WIZMAVEN
                      </p>

                      <p className="mt-3 flex items-start gap-2 text-sm leading-7 text-slate-600">
                        <MapPin
                          size={18}
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-[#0052C2]"
                        />
                        <span className="whitespace-pre-line">{item.value}</span>
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="mt-2 whitespace-pre-line font-semibold leading-7 text-[#0052C2]">
                        {item.value}
                      </p>

                      <p className="mt-3 text-sm leading-7 text-slate-500">
                        {item.description}
                      </p>
                    </>
                  )}

                  {item.href && (
                    <a
                      href={item.href}
                      className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-slate-900 transition-colors hover:text-[#0052C2]"
                    >
                      Get in touch <ArrowUpRight size={16} />
                    </a>
                  )}
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10"
          >
            <div className="flex items-center justify-center px-2 py-6">
              <img
                src="/images/map_blue_arrows.png"
                alt="Map of India showing WIZMAVEN locations: Chandigarh, NCR, Jaipur, Indore, Pune, Mumbai, Bengaluru, Chennai, and Kolkata"
                className="h-auto w-full max-w-5xl rounded-2xl border border-slate-200 bg-white object-contain shadow-sm"
              />
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Contact Form */}
      <section
        id="contact-form"
        className="relative overflow-hidden bg-slate-50 py-20 md:py-28"
      >
        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#DDF8FF]/60 blur-[100px]" />

        <Container>
          <div className="relative grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr]">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold leading-tight text-slate-900 md:text-5xl">
                Let's Turn Your
                <span className="block text-[#0052C2]">Ideas Into Impact.</span>
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Share a few details about your requirements. Whether you need
                strategic guidance, a custom digital solution, or reliable
                technology support, we would love to hear from you.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0052C2] shadow-sm">
                    <MessageSquare size={21} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Understand Your Requirements
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      We start by understanding your goals, challenges, and
                      expectations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0052C2] shadow-sm">
                    <Globe2 size={21} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Explore the Right Approach
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      We explore suitable technologies and practical
                      implementation possibilities...
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0052C2] shadow-sm">
                    <Clock3 size={21} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Move Forward With Clarity
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      Get a clearer direction for your next technology
                      initiative.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-9"
            >
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-slate-900">
                  Send Us a Message
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Complete the form below and tell us how we can help.
                </p>
              </div>

              {submitted ? (
                <div className="rounded-2xl border border-[#A9EFFF] bg-[#EFFAFF] p-8 text-center">
                  <CheckCircle2
                    size={48}
                    className="mx-auto text-[#0060DF]"
                  />
                  <h4 className="mt-4 text-xl font-bold text-slate-900">
                    Your email draft is ready!
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Your email application should open with your enquiry
                    details. Send the email to complete your enquiry.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 text-sm font-semibold text-[#0052C2] hover:text-[#020617]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        placeholder="Your full name"
                        className={`w-full rounded-xl border bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:bg-white focus:ring-4 ${
                          errors.name
                            ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                            : "border-slate-200 focus:border-[#006DFA] focus:ring-[#EFFAFF]/10"
                        }`}
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-2 text-xs font-medium text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        maxLength={254}
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        placeholder="you@company.com"
                        className={`w-full rounded-xl border bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:bg-white focus:ring-4 ${
                          errors.email
                            ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                            : "border-slate-200 focus:border-[#006DFA] focus:ring-[#EFFAFF]/10"
                        }`}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-2 text-xs font-medium text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        maxLength={20}
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        placeholder="+91 XXXXX XXXXX"
                        className={`w-full rounded-xl border bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:bg-white focus:ring-4 ${
                          errors.phone
                            ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                            : "border-slate-200 focus:border-[#006DFA] focus:ring-[#EFFAFF]/10"
                        }`}
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-2 text-xs font-medium text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Company Name
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        maxLength={150}
                        autoComplete="organization"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your organization"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-[#006DFA] focus:bg-white focus:ring-4 focus:ring-[#EFFAFF]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Enquiry Type *
                    </label>
                    <select
                      id="enquiry"
                      name="enquiry"
                      required
                      value={formData.enquiry}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.enquiry)}
                      aria-describedby={errors.enquiry ? "enquiry-error" : undefined}
                      className={`w-full rounded-xl border bg-slate-50 px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:bg-white focus:ring-4 ${
                        errors.enquiry
                          ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                          : "border-slate-200 focus:border-[#006DFA] focus:ring-[#EFFAFF]/10"
                      }`}
                    >
                      <option value="">Select an enquiry type</option>
                      {enquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.enquiry && (
                      <p id="enquiry-error" className="mt-2 text-xs font-medium text-red-600">
                        {errors.enquiry}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={2000}
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      placeholder="Tell us about your project, requirements, or questions..."
                      className={`w-full resize-y rounded-xl border bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:bg-white focus:ring-4 ${
                        errors.message
                          ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                          : "border-slate-200 focus:border-[#006DFA] focus:ring-[#EFFAFF]/10"
                      }`}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-2 text-xs font-medium text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#020617] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#0052C2] hover:shadow-lg hover:shadow-[#0052C2]/20"
                  >
                    Send Enquiry
                    <Send
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>

                  <p className="text-center text-xs leading-5 text-slate-400">
                    By submitting this form, you agree to be contacted
                    regarding your enquiry.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default Contact;