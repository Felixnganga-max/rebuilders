import { AnimatePresence, motion } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AdBanner from "./components/AdBanner";
import WhatsAppFloat from "./components/WhatsAppFloat";
import RouteEffects from "./components/RouteEffects";

import Home from "./pages/Home";
import WhatWeDo from "./pages/WhatWeDo";
import Books from "./pages/Books";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import Overview from "./pages/dashboard/Overview";
import ResourceManager from "./pages/dashboard/ResourceManager";
import BannerManager from "./pages/dashboard/BannerManager";
import SettingsPage from "./pages/dashboard/SettingsPage";
import { resourceList } from "./pages/dashboard/resources";
import NotFound from "./pages/NotFound";

function Page({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.main>
  );
}

export default function App() {
  const location = useLocation();

  // The dashboard is a standalone app shell: no public navbar, footer, ad banner or WhatsApp button.
  if (location.pathname.startsWith("/dashboard")) {
    return (
      <>
        <RouteEffects />
        <Routes>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            {resourceList.map((r) => (
              <Route key={r.key} path={r.path} element={<ResourceManager key={r.key} config={r} />} />
            ))}
            <Route path="banners" element={<BannerManager />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
        <Toaster position="top-right" toastOptions={{ style: { fontFamily: "DM Sans", fontWeight: 600 } }} />
      </>
    );
  }

  return (
    <>
      <RouteEffects />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/what-we-do" element={<Page><WhatWeDo /></Page>} />
          <Route path="/books" element={<Page><Books /></Page>} />
          <Route path="/blog" element={<Page><Blog /></Page>} />
          <Route path="/blog/:id" element={<Page><BlogPost /></Page>} />
          <Route path="/about" element={<Page><About /></Page>} />
          <Route path="/contact" element={<Page><Contact /></Page>} />
          <Route path="/login" element={<Page><Login /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <AdBanner />
      <WhatsAppFloat />
      <Toaster position="top-center" toastOptions={{ style: { fontFamily: "DM Sans", fontWeight: 600 } }} />
    </>
  );
}
