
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
          "/hardware",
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
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">

          {/* WIZMAVEN Brand */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              aria-label="WIZMAVEN Technologies LLP Home"
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-2xl font-extrabold text-cyan-300">
                W
              </span>

              <span>
                <span className="block text-xl font-extrabold tracking-[0.12em]">
                  WIZMAVEN
                </span>

                <span className="mt-1 block text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  Technologies LLP
                </span>
              </span>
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
            <div key={group.title} className="lg:col-span-2">
              <h3 className="mb-6 text-sm font-semibold tracking-wide text-white">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-slate-400 transition-colors duration-300 hover:text-cyan-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-sm font-semibold tracking-wide text-white">
              Get in Touch
            </h3>

            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <Mail
                  size={17}
                  className="mt-1 shrink-0 text-cyan-400"
                />
                <span className="text-sm leading-6 text-slate-400">
                  Contact us through our enquiry form.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <Phone
                  size={17}
                  className="mt-1 shrink-0 text-cyan-400"
                />
                <span className="text-sm leading-6 text-slate-400">
                  Speak with our team about your requirements.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <MapPin
                  size={17}
                  className="mt-1 shrink-0 text-cyan-400"
                />
                <span className="text-sm leading-6 text-slate-400">
                  Connect with us for business enquiries.
                </span>
              </li>
            </ul>

            <button
              type="button"
              onClick={openTalkModal}
              aria-haspopup="dialog"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-white"
            >
              Let&apos;s Talk
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs leading-6 text-slate-500">
            © {currentYear} WIZMAVEN Technologies LLP. All rights reserved.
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
