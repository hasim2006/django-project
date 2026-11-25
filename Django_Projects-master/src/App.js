import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget/ChatWidget";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Domains from "./pages/Domains";
import ServiceDetail from "./pages/ServiceDetail";
import OfferingDetail from "./pages/OfferingDetail";
import Careers from "./pages/Careers";
import ThankYou from "./pages/ThankYou";
import Portal from "./pages/Portal";

import Salesforce from "./pages/services/Salesforce/Salesforce";
import DataSciences from "./pages/services/DataSciences/DataSciences";
import IoT from "./pages/services/IoT/IoT";
import CloudComputing from "./pages/services/CloudComputing/CloudComputing";
import ArtificialIntelligence from "./pages/services/ArtificialIntelligence/ArtificialIntelligence";
import MachineLearning from "./pages/services/MachineLearning/MachineLearning";
import SAPServices from "./pages/services/SAPServices/SAPServices";

import ServicesList from "./pages/ServicesList";

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      const el = document.getElementById(targetId);
      if (el && el.scrollIntoView) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollHandler />
      <div className="app-shell">
        <Navbar />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<ServicesList />} />
            <Route path="/services/:serviceSlug/:offeringSlug" element={<OfferingDetail />} />
            <Route path="/services/:serviceSlug" element={<ServiceDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/domains" element={<Domains />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/portal" element={<Portal />} />
            {/* Service components */}
            <Route path="/services/salesforce" element={<Salesforce />} />
            <Route path="/services/data-sciences" element={<DataSciences />} />
            <Route path="/services/iot" element={<IoT />} />
            <Route path="/services/cloud-computing" element={<CloudComputing />} />
            <Route path="/services/artificial-intelligence" element={<ArtificialIntelligence />} />
            <Route path="/services/machine-learning" element={<MachineLearning />} />
            <Route path="/services/sap-services" element={<SAPServices />} />
            {/* Graceful fallback so users never hit a dead-end Page Not Found screen */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
        <ChatWidget />
      </div>
    </Router>
  );
}

export default App;
