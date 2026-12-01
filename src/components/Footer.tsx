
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
          "/services",
          "/industries",
          "/products",
          "/about",
        ].includes(item.path)
      ),
    },
    {
      title: "Our Services",
      links:
        navigation.find((item) => item.path === "/services")?.children ?? [],
    },
    {
      title: "Company",
      links:
        navigation.find((item) => item.path === "/about")?.children ?? [],
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-slate-950 text-white">
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <Container>
        <div className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-5 lg:gap-10 lg:py-20">

          {/* WIZMAVEN Brand */}
          <div>
            <Link
              to="/"
              aria-label="WIZMAVEN Home"
              className="inline-flex items-center"
            >
              <img
                src="/images/wizmaven-logo.png"
                alt=""
                width={1583}
                height={344}
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-8 text-slate-400">
              {company.overview.description}
            </p>

            <Link
              to={contactNavigation.path}
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-white"
            >
              Start a Conversation
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* Footer Navigation */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 text-sm font-semibold tracking-wide text-white">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="block text-sm leading-6 text-slate-400 transition-colors duration-300 hover:text-cyan-300"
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
            <h3 className="mb-6 text-sm font-semibold tracking-wide text-white">
              Get in Touch
            </h3>

            <ul className="space-y-4">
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
                      ? `tel:${method.value.replace(/[^\d+]/g, "")}`
                      : undefined;

                return (
                  <li key={method.id} className="flex items-start gap-3">
                    <Icon
                      size={16}
                      className="mt-1 shrink-0 text-cyan-400"
                    />
                    {href ? (
                      <a
                        href={href}
                        className="text-sm leading-6 text-slate-400 transition-colors hover:text-cyan-300"
                      >
                        {method.value}
                      </a>
                    ) : (
                      <span className="whitespace-pre-line text-sm leading-6 text-slate-400">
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
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-white"
            >
              {contactNavigation.label}
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs leading-6 text-slate-500">
            © {currentYear} WIZMAVEN. All rights reserved.
          </p>

          <p className="text-xs text-slate-500">
            From Concept to Creation.
          </p>

          <Link
            to="/contact"
            className="text-xs text-slate-400 transition-colors hover:text-cyan-300"
          >
            Contact & Enquiries
          </Link>
        </div>
      </Container>
    </footer>
  );
}
