import PageHeroArtwork from "../../../components/PageHeroArtwork";
import RequestQuoteButton from "../../../components/RequestQuoteButton";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Clock3,
  Send,
  Wrench,
  AlertCircle,
} from "lucide-react";

import Container from "../../../components/Container";

const supportCategories = [
  "Hardware Support",
  "Software Support",
  "Network & Connectivity",
  "Cloud & Infrastructure",
  "Cybersecurity",
  "Website / Application Issue",
  "Technical Consultation",
  "Other",
];

const priorityLevels = [
  "Low - General Query",
  "Medium - Service Issue",
  "High - Business Impact",
  "Critical - Urgent Assistance",
];

interface SupportFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  category: string;
  priority: string;
  subject: string;
  description: string;
}

const initialFormData: SupportFormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  category: "",
  priority: "",
  subject: "",
  description: "",
};

const ContactSupport = () => {
  const [formData, setFormData] =
    useState<SupportFormData>(initialFormData);

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Technical Support Request - ${formData.subject}`
    );

    const body = encodeURIComponent(
      `TECHNICAL SUPPORT REQUEST

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Company: ${formData.company}

Support Category: ${formData.category}
Priority: ${formData.priority}
Subject: ${formData.subject}

Issue Description:
${formData.description}`
    );

    window.location.href =
      `mailto:support@wizmaven.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#071426] pb-24 pt-32 text-white md:pb-32 md:pt-40 page-hero">
        <PageHeroArtwork variant="support" />
        <div className="absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[120px]" />
          <div className="absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-blue-600/20 blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:50px_50px]" />
        </div>

        <Container>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-4xl text-center"
          >
            

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-7xl">
              We're Here to
              <span className="block bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-300 bg-clip-text text-transparent">
                Help You Move Forward.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Facing a technical challenge or need assistance with a
              technology solution? Share your concern with us so we can
              understand the issue and guide you towards the next step.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Support Highlights */}
      <section className="py-20 md:py-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: MessageCircle,
                title: "Clear Communication",
                description:
                  "Share your technical concern with relevant details so your request can be understood clearly.",
              },
              {
                icon: Wrench,
                title: "Solution-Oriented Approach",
                description:
                  "We focus on understanding the issue and identifying practical ways to address it.",
              },
              {
                icon: ShieldCheck,
                title: "Responsible Assistance",
                description:
                  "Your enquiry helps us understand the support required for your technology environment.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-cyan-200 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Support Form */}
      <section className="relative overflow-hidden bg-slate-50 py-20 md:py-28">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-100/60 blur-[100px]" />

        <Container>
          <div className="relative grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:sticky lg:top-28"
            >
              

              <h2 className="text-3xl font-bold leading-tight text-slate-900 md:text-5xl">
                Tell Us About
                <span className="block text-cyan-700">
                  Your Technical Issue.
                </span>
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Provide the details of your concern, the affected service
                and the impact on your work. This information will help
                establish a clearer understanding of your support needs.
              </p>

              <div className="mt-10 rounded-2xl border border-cyan-200 bg-cyan-50 p-6">
                <div className="flex items-center gap-3 text-cyan-800">
                  <AlertCircle size={21} />
                  <h3 className="font-bold">Important Information</h3>
                </div>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Please do not include passwords, payment credentials,
                  confidential access keys or other sensitive security
                  information in this form.
                </p>
              </div>

              <div className="mt-8 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-cyan-700 shadow-sm">
                  <Clock3 size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Support Enquiry
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    Submit your issue details to initiate a support
                    conversation with our team.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-9"
            >
              <div className="mb-8">
                

                <h2 className="text-2xl font-bold text-slate-900">
                  Submit a Support Enquiry
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Provide the information below to describe your issue.
                </p>
              </div>

              {submitted ? (
                <div className="rounded-2xl border border-cyan-200 bg-cyan-50 px-6 py-10 text-center">
                  <CheckCircle2
                    size={52}
                    className="mx-auto text-cyan-600"
                  />

                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    Your Email Draft Is Ready
                  </h3>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">
                    Your email application should open with your support
                    details. Please send the email to complete your enquiry.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setFormData(initialFormData);
                      setSubmitted(false);
                    }}
                    className="mt-6 text-sm font-bold text-cyan-700 hover:text-cyan-900"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="support-name"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Full Name *
                      </label>

                      <input
                        id="support-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="support-email"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Email Address *
                      </label>

                      <input
                        id="support-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="support-phone"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Phone Number
                      </label>

                      <input
                        id="support-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="support-company"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Company Name
                      </label>

                      <input
                        id="support-company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your organization"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                      />
                    </div>
                  </div>

                  <div className="h-px bg-slate-100" />

                  <div>
                    <label
                      htmlFor="support-category"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Support Category *
                    </label>

                    <select
                      id="support-category"
                      name="category"
                      required
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                    >
                      <option value="">Select a support category</option>

                      {supportCategories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="support-priority"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Issue Priority *
                    </label>

                    <select
                      id="support-priority"
                      name="priority"
                      required
                      value={formData.priority}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                    >
                      <option value="">Select issue priority</option>

                      {priorityLevels.map((priority) => (
                        <option key={priority} value={priority}>
                          {priority}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="support-subject"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Issue Subject *
                    </label>

                    <input
                      id="support-subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Briefly describe your issue"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="support-description"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Issue Description *
                    </label>

                    <textarea
                      id="support-description"
                      name="description"
                      required
                      rows={6}
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Describe the issue, when it started, which service is affected and any troubleshooting already attempted..."
                      className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm leading-7 outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#071426] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-cyan-700 hover:shadow-lg hover:shadow-cyan-700/20"
                  >
                    Submit Support Request
                    <Send
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>

                  <p className="text-center text-xs leading-6 text-slate-400">
                    Please review your information before submitting your
                    support enquiry.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Bottom Navigation */}
      <section className="border-t border-slate-100 bg-white py-8">
        <Container>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-cyan-700"
          >
            <ArrowLeft size={17} />
            Back to Contact
          </a>

          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl bg-[#071426] p-7 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold">
                Planning a new technology project?
              </h3>

              <p className="mt-2 text-sm text-slate-300">
                Share your project requirements and request a quotation.
              </p>
            </div>

            <RequestQuoteButton
              className="inline-flex shrink-0 items-center gap-2 font-semibold text-cyan-300 transition hover:text-white"
            >
              Request a Quote <ArrowRight size={17} />
            </RequestQuoteButton>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default ContactSupport;
