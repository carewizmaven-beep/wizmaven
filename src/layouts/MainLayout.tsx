
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import CTASection from "../components/CTASection";
import TalkModalProvider from "../components/TalkModal";
import { navigation, type NavItem } from "../data/navigation";

const defaultDescription =
  "WIZMAVEN delivers business-focused technology solutions, services, and products.";

function findNavigationItem(
  pathname: string,
  items: NavItem[],
): NavItem | undefined {
  for (const item of items) {
    if (item.path === pathname) {
      return item;
    }

    const childItem = findNavigationItem(pathname, item.children ?? []);
    if (childItem) {
      return childItem;
    }

    if (item.path !== "/" && pathname.startsWith(`${item.path}/`)) {
      return item;
    }
  }

  return undefined;
}

function getPageText(selector: string): string | undefined {
  return document
    .querySelector<HTMLElement>(selector)
    ?.textContent?.replace(/\s+/g, " ")
    .trim();
}

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const navigationItem = findNavigationItem(pathname, navigation);
    const pageTitle =
      navigationItem?.path === pathname
        ? navigationItem.label
        : getPageText(".site-main h1") ??
          navigationItem?.label ??
          "WIZMAVEN";
    const pageDescription =
      getPageText(
        ".site-main section.page-hero p, .site-main section.page-hero-banner p",
      ) ??
      navigationItem?.description ??
      defaultDescription;
    let descriptionMeta =
      document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!descriptionMeta) {
      descriptionMeta = document.createElement("meta");
      descriptionMeta.name = "description";
      document.head.appendChild(descriptionMeta);
    }

    document.title = `${pageTitle} | WIZMAVEN`;
    descriptionMeta.content =
      pageDescription.length > 160
        ? `${pageDescription.slice(0, 157).trimEnd()}...`
        : pageDescription;
  }, [pathname]);

  return (
    <TalkModalProvider>
      <>
        <ScrollToTop />

        <Navbar />

        <main className="site-main min-h-screen bg-white pt-20">
          <Outlet />
        </main>

        <CTASection />

        <Footer />
      </>
    </TalkModalProvider>
  );
}

