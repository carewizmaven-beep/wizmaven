import PageHeroArtwork from "../../../components/PageHeroArtwork";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Send,
  Sparkles,
} from "lucide-react";

import Container from "../../../components/Container";

const projectTypes = [
  "IT Consulting & Strategy",
  "Custom Software Development",
  "Web Development",
  "Mobile App Development",
  "Cloud Solutions",
  "IT Infrastructure & Networking",
  "Cybersecurity",
  "Hardware Solutions",
  "Other",
];

const budgetRanges = [
  "Below ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹5,00,000",
  "₹5,00,000 – ₹10,00,000",
  "Above ₹10,00,000",
  "Not decided yet",
];

const timelines = [
  "Immediately",
  "Within 1 month",
  "Within 1–3 months",
  "Within 3–6 months",
  "Flexible",
];

interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  budget: string;
  timeline: string;
  projectDetails: string;
}

const initialFormData: QuoteFormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  projectType: "",
  budget: "",
  timeline: "",
  projectDetails: "",
};

const RequestQuote = () => {
  const [formData, setFormData] =
    useState<QuoteFormData>(initialFormData);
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
      `Project Quote Request - ${formData.projectType}`
    );

    const body = encodeURIComponent(
      `PROJECT QUOTATION REQUEST

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Company: ${formData.company}

Project Type: ${formData.projectType}
Estimated Budget: ${formData.budget}
Expected Timeline: ${formData.timeline}

Project Details:
${formData.projectDetails}`
    );

    window.location.href =
      `mailto:sales@wizmaven.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#071426] pb-20 pt-32 text-white md:pb-28 md:pt-40 page-hero">
        <PageHeroArtwork variant="quote" />
        <div className="absolute inset-0 -z-10">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-[110px]" />
          <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-blue-600/20 blur-[110px]" />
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
              Let's Plan Your
              <span className="block bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-300 bg-clip-text text-transparent">
                Next Project.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Share your project requirements with us. Our team will
              understand your objectives and help identify the right
              technology approach for your business.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Quote Form */}
      <section className="relative bg-slate-50 py-20 md:py-28">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            {/* Information */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:sticky lg:top-28"
            >
              

              <h2 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
                Let's Bring Your
                <span className="block text-cyan-700">
                  Next Idea to Life.
                </span>
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Every project has different goals and requirements.
                Give us a clear picture of your expectations so we
                can understand your needs and explore a suitable solution.
              </p>

              <div className="mt-10 space-y-5">
                {[
                  {
                    number: "01",
                    title: "Share Your Requirements",
                    description:
                      "Describe your project, objectives and challenges.",
                  },
                  {
                    number: "02",
                    title: "Explore the Possibilities",
                    description:
                      "Identify suitable technologies and implementation options.",
                  },
                  {
                    number: "03",
                    title: "Discuss the Next Steps",
                    description:
                      "Move towards a clear project scope and quotation discussion.",
                  },
                ].map((item) => (
                  <div key={item.number} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#071426] text-sm font-bold text-cyan-300">
                      {item.number}
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-2xl border border-cyan-100 bg-cyan-50 p-6">
                <div className="flex items-center gap-3 text-cyan-800">
                  <Sparkles size={20} />
                  <h3 className="font-bold">Have a unique requirement?</h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Share the details in the project description. We
                  welcome new ideas, complex challenges and custom
                  technology requirements.
                </p>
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
                  Request Your Project Quote
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Fill in the details below. Fields marked with * are required.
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
                    Your email application should open with your project
                    details. Please send the email to complete your request.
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
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Details */}
                  <div>
                    <h3 className="mb-4 text-base font-bold text-slate-900">
                      Contact Information
                    </h3>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="quote-name"
                          className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                          Full Name *
                        </label>
                        <input
                          id="quote-name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="quote-email"
                          className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                          Email Address *
                        </label>
                        <input
                          id="quote-email"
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
                          htmlFor="quote-phone"
                          className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="quote-phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="quote-company"
                          className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                          Company / Organization
                        </label>
                        <input
                          id="quote-company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Your company name"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="h-px bg-slate-100" />

                  {/* Project Details */}
                  <div>
                    <h3 className="mb-4 text-base font-bold text-slate-900">
                      Project Requirements
                    </h3>

                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="quote-project"
                          className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                          What service are you looking for? *
                        </label>
                        <select
                          id="quote-project"
                          name="projectType"
                          required
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                        >
                          <option value="">Select a project type</option>
                          {projectTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="quote-budget"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                          >
                            Estimated Budget
                          </label>
                          <select
                            id="quote-budget"
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                          >
                            <option value="">Select your budget</option>
                            {budgetRanges.map((range) => (
                              <option key={range} value={range}>
                                {range}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="quote-timeline"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                          >
                            Expected Timeline
                          </label>
                          <select
                            id="quote-timeline"
                            name="timeline"
                            value={formData.timeline}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                          >
                            <option value="">Select a timeline</option>
                            {timelines.map((timeline) => (
                              <option key={timeline} value={timeline}>
                                {timeline}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="quote-details"
                          className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                          Describe Your Project *
                        </label>
                        <textarea
                          id="quote-details"
                          name="projectDetails"
                          required
                          rows={6}
                          value={formData.projectDetails}
                          onChange={handleChange}
                          placeholder="Describe your goals, required features, challenges and any other important project details..."
                          className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm leading-7 outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#071426] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-cyan-700 hover:shadow-lg hover:shadow-cyan-700/20"
                  >
                    Submit Quote Request
                    <Send
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>

                  <p className="text-center text-xs leading-6 text-slate-400">
                    Your information will be used to respond to your project
                    enquiry.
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
                Need technical assistance instead?
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Visit our support page for technical queries and assistance.
              </p>
            </div>

            <a
              href="/contact/support"
              className="inline-flex shrink-0 items-center gap-2 font-semibold text-cyan-300 transition hover:text-white"
            >
              Contact Support <ArrowRight size={17} />
            </a>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default RequestQuote;
