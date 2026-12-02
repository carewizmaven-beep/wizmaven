
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// Layout
import MainLayout from "./layouts/MainLayout";

// Home
import Home from "./pages/home/Home";

// About
import About from "./pages/about/About";
import CompanyOverview from "./pages/about/company/CompanyOverview";
import MissionVision from "./pages/about/mission-vision/MissionVision";
import OurTeam from "./pages/about/team/OurTeam";
import WhyChooseUs from "./pages/about/why-us/WhyChooseUs";

// Services
import Services from "./pages/services/Services";
import ITConsulting from "./pages/services/consulting/ITConsulting";
import SoftwareDevelopment from "./pages/services/software-development/SoftwareDevelopment";
import WebDevelopment from "./pages/services/web-development/WebDevelopment";
import MobileAppDevelopment from "./pages/services/mobile-app-development/MobileAppDevelopment";
import CloudSolution from "./pages/services/cloud-solutions/CloudSolutions";
import ITInfrastructure from "./pages/services/infrastructure/ITInfrastructure";
import Cybersecurity from "./pages/services/cybersecurity/Cybersecurity";
import TechnicalSupport from "./pages/services/technical-support/TechnicalSupport";

// Industries
import Industries from "./pages/industries/Industries";
import Healthcare from "./pages/industries/healthcare/Healthcare";
import Education from "./pages/industries/education/Education";
import BankingFinance from "./pages/industries/banking-finance/BankingFinance";
import Retail from "./pages/industries/retail/Retail";
import Manufacturing from "./pages/industries/manufacturing/Manufacturing";
import Enterprise from "./pages/industries/enterprise/Enterprise";

// Products
import Products from "./pages/products/Products";
import SoftwareProducts from "./pages/products/software/SoftwareProducts";
import PortfolioHardwareProducts from "./pages/products/hardware/HardwareProducts";

// Hardware
import Hardware from "./pages/hardware/Hardware";
import HardwareCategories from "./pages/hardware/categories/HardwareCategories";
import HardwareProducts from "./pages/hardware/products/HardwareProducts";
import HardwareSolutions from "./pages/hardware/solutions/HardwareSolutions";
import HardwareSupport from "./pages/hardware/support/HardwareSupport";

// Contact
import Contact from "./pages/contact/Contact";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* About */}
          <Route path="/our-story" element={<About />} />
          <Route path="/our-story/company" element={<CompanyOverview />} />
          <Route
            path="/our-story/mission-vision"
            element={<MissionVision />}
          />
          <Route path="/our-story/team" element={<OurTeam />} />
          <Route path="/our-story/why-us" element={<WhyChooseUs />} />

          {/* Services */}
          <Route path="/what-we-do" element={<Services />} />
          <Route
            path="/what-we-do/consulting"
            element={<ITConsulting />}
          />
          <Route
            path="/what-we-do/software-development"
            element={<SoftwareDevelopment />}
          />
          <Route
            path="/what-we-do/web-development"
            element={<WebDevelopment />}
          />
          <Route
            path="/what-we-do/mobile-app-development"
            element={<MobileAppDevelopment />}
          />
          <Route
            path="/what-we-do/cloud-solutions"
            element={<CloudSolution />}
          />
          <Route
            path="/what-we-do/infrastructure"
            element={<ITInfrastructure />}
          />
          <Route
            path="/what-we-do/cybersecurity"
            element={<Cybersecurity />}
          />
          <Route
            path="/what-we-do/technical-support"
            element={<TechnicalSupport />}
          />
          <Route path="/what-we-do/hardware" element={<Hardware />} />
          <Route
            path="/what-we-do/hardware/categories"
            element={<HardwareCategories />}
          />
          <Route
            path="/what-we-do/hardware/products"
            element={<HardwareProducts />}
          />
          <Route
            path="/what-we-do/hardware/solutions"
            element={<HardwareSolutions />}
          />
          <Route
            path="/what-we-do/hardware/support"
            element={<HardwareSupport />}
          />

          {/* Industries */}
          <Route path="/industries-we-serve" element={<Industries />} />
          <Route
            path="/industries-we-serve/healthcare"
            element={<Healthcare />}
          />
          <Route
            path="/industries-we-serve/education"
            element={<Education />}
          />
          <Route
            path="/industries-we-serve/banking-finance"
            element={<BankingFinance />}
          />
          <Route
            path="/industries-we-serve/retail"
            element={<Retail />}
          />
          <Route
            path="/industries-we-serve/manufacturing"
            element={<Manufacturing />}
          />
          <Route
            path="/industries-we-serve/enterprise"
            element={<Enterprise />}
          />

          {/* Products */}
          <Route path="/technology-portfolio" element={<Products />} />
          <Route
            path="/technology-portfolio/software"
            element={<SoftwareProducts />}
          />
          <Route
            path="/technology-portfolio/hardware"
            element={<PortfolioHardwareProducts />}
          />

          {/* Contact */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact/quote" element={<Navigate to="/contact#contact-form" replace />} />
          <Route path="/contact/support" element={<Navigate to="/contact#contact-form" replace />} />

          {/* Unknown Routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
