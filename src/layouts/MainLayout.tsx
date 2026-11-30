
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import CTASection from "../components/CTASection";
import TalkModalProvider from "../components/TalkModal";

export default function MainLayout() {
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
