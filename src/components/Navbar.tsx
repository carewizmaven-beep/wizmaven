
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";
import {
  navigation,
  contactNavigation,
} from "../data/navigation";
import { useTalkModal } from "./TalkModalContext";

export default function Navbar() {
  const { openTalkModal } = useTalkModal();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navbarRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const [previousPathname, setPreviousPathname] = useState(location.pathname);

  if (location.pathname !== previousPathname) {
    setPreviousPathname(location.pathname);
    if (openDropdown !== null) setOpenDropdown(null);
    if (mobileMenuOpen) setMobileMenuOpen(false);
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const toggleDropdown = (label: string) => {
    setOpenDropdown((current) =>
      current === label ? null : label
    );
  };

  return (
    <header
      ref={navbarRef}
      className="fixed inset-x-0 top-0 z-[1000] border-b border-white/10 bg-slate-950/95 text-white shadow-lg backdrop-blur-xl"
    >
      <div className="mx-auto flex min-h-20 w-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">

        {/* LOGO - LEFT SIDE */}
        <Link
          to="/"
          aria-label="WIZMAVEN Technologies LLP Home"
          className="group flex shrink-0 items-center gap-3"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-400/10 text-2xl font-extrabold text-cyan-300 transition-all duration-300 group-hover:bg-cyan-400 group-hover:text-slate-950">
            W
          </span>

          <span className="flex flex-col">
            <span className="text-lg font-extrabold tracking-[0.12em] text-white">
              WIZMAVEN
            </span>
            <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-slate-400">
              Technologies LLP
            </span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION - RIGHT SIDE */}
        <nav
          aria-label="Main navigation"
          className="hidden flex-1 items-center justify-end gap-1 lg:flex"
        >
          {navigation.map((item) => {
            if (item.path === "/" && location.pathname === "/") {
  return null;
}
            const hasChildren = Boolean(item.children?.length);
            const isOpen = openDropdown === item.label;

            if (!hasChildren) {
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `whitespace-nowrap rounded-lg px-2.5 py-2.5 text-sm font-semibold transition-colors xl:px-3 ${
                      isActive
                        ? "bg-cyan-400/10 text-cyan-300"
                        : "text-slate-300 hover:bg-white/5 hover:text-cyan-300"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            }

            return (
              <div key={item.path} className="relative">
                <div className="flex items-center whitespace-nowrap">
                  {/* Main page link */}
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `rounded-l-lg py-2.5 pl-2.5 pr-1 text-sm font-semibold transition-colors xl:pl-3 ${
                        isActive ||
                        item.children?.some(
                          (child) => location.pathname === child.path
                        )
                          ? "text-cyan-300"
                          : "text-slate-300 hover:text-cyan-300"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>

                  {/* Dropdown toggle */}
                  <button
                    type="button"
                    aria-label={`Show ${item.label} subpages`}
                    aria-expanded={isOpen}
                    onClick={() => toggleDropdown(item.label)}
                    className="rounded-r-lg py-2.5 pl-1 pr-2.5 text-slate-300 transition-colors hover:text-cyan-300 xl:pr-3"
                  >
                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {/* DROPDOWN */}
                {isOpen && (
                  <div className="absolute right-0 top-full z-[1100] mt-3 w-72 overflow-hidden rounded-xl border border-white/10 bg-slate-900 p-2 shadow-2xl shadow-black/40">
                    <div className="px-3 py-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                        {item.label}
                      </p>
                      {item.description && (
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div className="my-1 border-t border-white/10" />

                    {item.children?.map((child) => (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        className={({ isActive }) =>
                          `block rounded-lg px-3 py-2.5 text-sm transition-colors ${
                            isActive
                              ? "bg-cyan-400/10 font-semibold text-cyan-300"
                              : "text-slate-300 hover:bg-white/5 hover:text-cyan-300"
                          }`
                        }
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* LET'S TALK - LAST ITEM */}
          <button
            type="button"
            onClick={openTalkModal}
            aria-haspopup="dialog"
            className="ml-2 inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/20 xl:px-5"
          >
            {contactNavigation.label}
          </button>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => {
            setMobileMenuOpen((current) => !current);
            setOpenDropdown(null);
          }}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 text-white transition-colors hover:border-cyan-400/40 hover:text-cyan-300 lg:hidden"
        >
          {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileMenuOpen && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-white/10 bg-slate-950 px-5 py-4 sm:px-8 lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-[1440px] flex-col gap-1"
          >
            {navigation.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdown === item.label;

              if (!hasChildren) {
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-cyan-400/10 text-cyan-300"
                          : "text-slate-300 hover:bg-white/5 hover:text-cyan-300"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div key={item.path} className="rounded-lg">
                  <div className="flex items-center justify-between">
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `flex-1 px-4 py-3 text-sm font-semibold transition-colors ${
                          isActive
                            ? "text-cyan-300"
                            : "text-slate-300 hover:text-cyan-300"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>

                    <button
                      type="button"
                      aria-label={`Show ${item.label} subpages`}
                      aria-expanded={isOpen}
                      onClick={() => toggleDropdown(item.label)}
                      className="px-4 py-3 text-slate-300 hover:text-cyan-300"
                    >
                      <ChevronDown
                        size={17}
                        className={`transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {isOpen && (
                    <div className="ml-4 border-l border-cyan-400/30 pb-2 pl-3">
                      {item.children?.map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          className={({ isActive }) =>
                            `block rounded-lg px-4 py-2.5 text-sm transition-colors ${
                              isActive
                                ? "font-semibold text-cyan-300"
                                : "text-slate-400 hover:text-cyan-300"
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openTalkModal();
              }}
              aria-haspopup="dialog"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
            >
              {contactNavigation.label}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
