
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "./Container";
import { navigation, contactNavigation } from "../data/navigation";
import { company } from "../data/company";
import { contactMethods } from "../data/contact";
import { useTalkModal } from "./TalkModalContext";

const currentYear = new Date().getFullYear();

export default function Footer() {
  const { openTalkModal } = useTalkModal();
  const footerLinks = [
    {
      title: "Explore",
      links: navigation.filter((item) =>
        [
          "/",
          "/what-we-do",
          "/industries-we-serve",
          "/technology-portfolio",
          "/our-story",
        ].includes(item.path)
      ),
    },
    {
      title: "Our Services",
      links:
        navigation.find((item) => item.path === "/what-we-do")?.children ?? [],
    },
    {
      title: "Company",
      links:
        navigation.find((item) => item.path === "/our-story")?.children ?? [],
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-slate-950 text-white">
      <div className="pointer-events-none absolute -right-40 top-0 h-72 w-72 rounded-full bg-[#EFFAFF]/10 blur-[100px]" />

      <Container>
        <div className="grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6 lg:py-10">

          {/* WIZMAVEN Brand */}
          <div>
            <Link
              to="/"
              aria-label="WIZMAVEN Home"
              className="inline-flex items-center transition-transform duration-300 hover:scale-[1.03]"
            >
              <img
                src="\images\WIZMAVEN Blue Triangle Logo.png"
                alt=""
                width={1583}
                height={344}
                className="h-8 w-auto object-contain"
              />
            </Link>

            <p className="mt-3 max-w-sm text-xs leading-6 text-slate-400">
              <strong className="font-bold">{company.name}</strong>
              {company.overview.description.slice(company.name.length)}
            </p>

            <Link
              to={contactNavigation.path}
              className="group mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#00BFFF] transition-colors duration-200 hover:text-[#006DFA] visited:text-[#00BFFF] active:text-[#006DFA] focus-visible:text-[#00BFFF]"
            >
              Start a Conversation
              <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Footer Navigation */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-3 text-xs font-semibold tracking-wide text-white">
                {group.title}
              </h3>

              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="block text-xs leading-5 text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-[#00BFFF] visited:text-slate-400 active:text-[#006DFA] focus-visible:text-[#00BFFF]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Information */}
          <div>
            <h3 className="mb-3 text-xs font-semibold tracking-wide text-white">
              Get in Touch
            </h3>

            <ul className="space-y-2">
              {contactMethods.map((method) => {
                const Icon =
                  method.icon === "mail"
                    ? Mail
                    : method.icon === "phone"
                      ? Phone
                      : MapPin;
                const href =
                  method.icon === "mail"
                    ? `mailto:${method.value}`
                    : method.icon === "phone"
                      ? "tel:+911206546094"
                      : undefined;

                return (
                  <li key={method.id} className="flex items-start gap-3">
                    <Icon size={14} className="mt-1 shrink-0 text-[#00BFFF]" />
                    {href ? (
                      <a
                        href={href}
                        className="inline-block whitespace-pre-line text-xs leading-5 text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-[#00BFFF] visited:text-slate-400 active:text-[#006DFA] focus-visible:text-[#00BFFF]"
                      >
                        {method.value}
                      </a>
                    ) : (
                      <span className="whitespace-pre-line text-xs leading-5 text-slate-400">
                        {method.value}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={openTalkModal}
              className="group mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#00BFFF] transition-colors duration-200 hover:text-[#006DFA] active:text-[#006DFA] focus-visible:text-[#00BFFF]"
            >
              {contactNavigation.label}
              <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-3 text-center sm:flex-row sm:text-left">
          <p className="text-[11px] leading-5 text-slate-500">
            © {currentYear} <strong className="font-bold">WIZMAVEN</strong>.
            All rights reserved.
          </p>

          <p className="text-[11px] text-slate-500">
            From Concept to Creation.
          </p>

          <Link
            to="/contact"
            className="text-[11px] text-slate-400 transition-colors duration-200 hover:text-[#00BFFF] visited:text-slate-400 active:text-[#006DFA] focus-visible:text-[#00BFFF]"
          >
            Contact & Enquiries
          </Link>
        </div>
      </Container>
    </footer>
  );
}
