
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
import ProductDetails from "./pages/products/details/ProductDetails";

// Hardware
import Hardware from "./pages/hardware/Hardware";
import HardwareCategories from "./pages/hardware/categories/HardwareCategories";
import HardwareProducts from "./pages/hardware/products/HardwareProducts";
import HardwareSolutions from "./pages/hardware/solutions/HardwareSolutions";
import HardwareSupport from "./pages/hardware/support/HardwareSupport";

// Contact
import Contact from "./pages/contact/Contact";
import RequestQuote from "./pages/contact/quote/RequestQuote";
import ContactSupport from "./pages/contact/support/ContactSupport";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* About */}
          <Route path="/about" element={<About />} />
          <Route path="/about/company" element={<CompanyOverview />} />
          <Route
            path="/about/mission-vision"
            element={<MissionVision />}
          />
          <Route path="/about/team" element={<OurTeam />} />
          <Route path="/about/why-us" element={<WhyChooseUs />} />

          {/* Services */}
          <Route path="/services" element={<Services />} />
          <Route
            path="/services/consulting"
            element={<ITConsulting />}
          />
          <Route
            path="/services/software-development"
            element={<SoftwareDevelopment />}
          />
          <Route
            path="/services/web-development"
            element={<WebDevelopment />}
          />
          <Route
            path="/services/mobile-app-development"
            element={<MobileAppDevelopment />}
          />
          <Route
            path="/services/cloud-solutions"
            element={<CloudSolution />}
          />
          <Route
            path="/services/infrastructure"
            element={<ITInfrastructure />}
          />
          <Route
            path="/services/cybersecurity"
            element={<Cybersecurity />}
          />
          <Route
            path="/services/technical-support"
            element={<TechnicalSupport />}
          />

          {/* Industries */}
          <Route path="/industries" element={<Industries />} />
          <Route
            path="/industries/healthcare"
            element={<Healthcare />}
          />
          <Route
            path="/industries/education"
            element={<Education />}
          />
          <Route
            path="/industries/banking-finance"
            element={<BankingFinance />}
          />
          <Route
            path="/industries/retail"
            element={<Retail />}
          />
          <Route
            path="/industries/manufacturing"
            element={<Manufacturing />}
          />
          <Route
            path="/industries/enterprise"
            element={<Enterprise />}
          />

          {/* Products */}
          <Route path="/products" element={<Products />} />
          <Route
            path="/products/software"
            element={<SoftwareProducts />}
          />
          <Route
            path="/products/hardware"
            element={<PortfolioHardwareProducts />}
          />
          <Route
            path="/products/details"
            element={<ProductDetails />}
          />
          <Route
            path="/products/details/:slug"
            element={<ProductDetails />}
          />

          {/* Hardware */}
          <Route path="/hardware" element={<Hardware />} />
          <Route
            path="/hardware/categories"
            element={<HardwareCategories />}
          />
          <Route
            path="/hardware/products"
            element={<HardwareProducts />}
          />
          <Route
            path="/hardware/solutions"
            element={<HardwareSolutions />}
          />
          <Route
            path="/hardware/support"
            element={<HardwareSupport />}
          />

          {/* Contact */}
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/contact/quote"
            element={<RequestQuote />}
          />
          <Route
            path="/contact/support"
            element={<ContactSupport />}
          />

          {/* Unknown Routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
