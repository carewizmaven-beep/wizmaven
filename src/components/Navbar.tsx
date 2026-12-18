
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
import type { NavItem } from "../data/navigation";
import { useTalkModal } from "./TalkModalContext";

const isNavItemActive = (item: NavItem, pathname: string): boolean =>
  item.path === pathname ||
  Boolean(
    item.children?.some((child) => isNavItemActive(child, pathname))
  );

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
          aria-label="WIZMAVEN Home"
          className="flex shrink-0 items-center transition-transform duration-300 hover:scale-[1.04]"
        >
          <img
            src="\images\WIZMAVEN Blue Triangle Logo.png"
            alt=""
            width={1583}
            height={344}
            className="h-10 w-auto object-contain sm:h-11"
          />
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
                    `whitespace-nowrap rounded-lg px-2.5 py-2.5 text-sm font-semibold transition-all duration-200 xl:px-3 ${
                      isActive
                        ? "bg-[#00BFFF]/10 text-[#00BFFF]"
                        : "text-slate-300 hover:-translate-y-0.5 hover:brightness-110/5 hover:text-[#00BFFF]"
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
                      `rounded-l-lg py-2.5 pl-2.5 pr-1 text-sm font-semibold transition-all duration-200 xl:pl-3 ${
                        isActive || isNavItemActive(item, location.pathname)
                          ? "text-[#00BFFF]"
                          : "text-slate-300 hover:-translate-y-0.5 hover:brightness-110/5 hover:text-[#00BFFF]"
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
                    className="rounded-r-lg py-2.5 pl-1 pr-2.5 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110/5 hover:text-[#00BFFF] xl:pr-3"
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
                  <div className="absolute right-0 top-full z-[1100] mt-3 max-h-[75vh] w-72 overflow-y-auto rounded-xl border border-white/10 bg-slate-900 p-2 shadow-2xl shadow-black/40">
                    <div className="px-3 py-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#00BFFF]">
                        {item.label}
                      </p>
                      {item.description && (
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {item.description === "Discover WIZMAVEN" ? (
                            <>
                              Discover{" "}
                              <strong className="font-bold">WIZMAVEN</strong>
                            </>
                          ) : (
                            item.description
                          )}
                        </p>
                      )}
                    </div>

                    <div className="my-1 border-t border-white/10" />

                    {item.children?.map((child) => (
                      <div key={child.path}>
                        <NavLink
                          to={child.path}
                          className={({ isActive }) =>
                            `block rounded-lg px-3 py-2.5 text-sm transition-all duration-200 ${
                              isActive ||
                              isNavItemActive(child, location.pathname)
                                ? "bg-[#00BFFF]/10 font-semibold text-[#00BFFF]"
                                : "text-slate-300 hover:translate-x-1 hover:brightness-110/5 hover:text-[#00BFFF]"
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>

                        {child.children?.length ? (
                          <div className="mb-1 ml-3 border-l border-[#00BFFF]/20 pl-2">
                            {child.children.map((nestedChild) => (
                              <NavLink
                                key={nestedChild.path}
                                to={nestedChild.path}
                                className={({ isActive }) =>
                                  `block rounded-lg px-2 py-2 text-sm transition-all duration-200 ${
                                    isActive
                                      ? "bg-[#00BFFF]/10 font-semibold text-[#00BFFF]"
                                      : "text-slate-400 hover:translate-x-1 hover:brightness-110/5 hover:text-[#00BFFF]"
                                  }`
                                }
                              >
                                {nestedChild.label}
                              </NavLink>
                            ))}
                          </div>
                        ) : null}
                      </div>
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
            className="ml-2 inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#00BFFF] px-4 py-3 text-sm font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-lg hover:shadow-[#006DFA]/20 xl:px-5"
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
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 text-white transition-colors hover:border-[#00BFFF]/40 hover:text-[#00BFFF] lg:hidden"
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
                          ? "bg-[#00BFFF]/10 text-[#00BFFF]"
                          : "text-slate-300 transition-all duration-200 hover:translate-x-1 hover:brightness-110/5 hover:text-[#00BFFF]"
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
                        `flex-1 rounded-l-lg px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                          isActive || isNavItemActive(item, location.pathname)
                            ? "text-[#00BFFF]"
                            : "text-slate-300 hover:brightness-110/5 hover:text-[#00BFFF]"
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
                      className="rounded-r-lg px-4 py-3 text-slate-300 transition-colors duration-200 hover:brightness-110/5 hover:text-[#00BFFF]"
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
                    <div className="ml-4 border-l border-[#00BFFF]/30 pb-2 pl-3">
                      {item.children?.map((child) => (
                        <div key={child.path}>
                          <NavLink
                            to={child.path}
                            className={({ isActive }) =>
                              `block rounded-lg px-4 py-2.5 text-sm transition-all duration-200 ${
                                isActive ||
                                isNavItemActive(child, location.pathname)
                                  ? "font-semibold text-[#00BFFF]"
                                  : "text-slate-400 hover:translate-x-1 hover:text-[#00BFFF]"
                              }`
                            }
                          >
                            {child.label}
                          </NavLink>

                          {child.children?.length ? (
                            <div className="mb-1 ml-3 border-l border-[#00BFFF]/20 pl-2">
                              {child.children.map((nestedChild) => (
                                <NavLink
                                  key={nestedChild.path}
                                  to={nestedChild.path}
                                  className={({ isActive }) =>
                                    `block rounded-lg px-3 py-2 text-sm transition-all duration-200 ${
                                      isActive
                                        ? "font-semibold text-[#00BFFF]"
                                        : "text-slate-500 hover:translate-x-1 hover:text-[#00BFFF]"
                                    }`
                                  }
                                >
                                  {nestedChild.label}
                                </NavLink>
                              ))}
                            </div>
                          ) : null}
                        </div>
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
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#00BFFF] px-5 py-3 text-sm font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-lg hover:shadow-[#006DFA]/20"
            >
              {contactNavigation.label}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

