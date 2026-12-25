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
import CookieBanner from "./components/CookieBanner/CookieBanner";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Domains from "./pages/Domains";
import ServiceDetail from "./pages/ServiceDetail";
import OfferingDetail from "./pages/OfferingDetail";
import Careers from "./pages/Careers";
import ThankYou from "./pages/ThankYou";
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
            {/* Graceful fallback so users never hit a dead-end Page Not Found screen */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
        <CookieBanner />
        <ChatWidget />
      </div>
    </Router>
  );
}

export default App;
