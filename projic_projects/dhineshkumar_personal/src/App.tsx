import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { TricolorProgress } from "@/components/TricolorProgress";
import { SiteProvider } from "@/components/SiteProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import HighlightsPage from "@/pages/HighlightsPage";
import GalleryPage from "@/pages/GalleryPage";
import MediaPage from "@/pages/MediaPage";
import InitiativesPage from "@/pages/InitiativesPage";
import EventsPage from "@/pages/EventsPage";
import ContactPage from "@/pages/ContactPage";
import AdminLoginPage from "@/pages/AdminLoginPage";
import AdminDashboardPage from "@/pages/AdminDashboardPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <SiteProvider>
      <GoogleAnalytics />
      <ScrollToTop />
      <TricolorProgress />
      <div className="relative flex min-h-screen flex-col">
        {/* Global Ambient Glassmorphism Orbs */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-24 top-16 h-[420px] w-[420px] rounded-full bg-saffron-bright/22 blur-[100px]" />
          <div className="absolute -right-20 top-36 h-[380px] w-[380px] rounded-full bg-bjp-green/16 blur-[100px]" />
          <div className="absolute bottom-12 left-1/3 h-[420px] w-[420px] rounded-full bg-saffron/14 blur-[110px]" />
          <div className="absolute -bottom-16 -right-12 h-[340px] w-[340px] rounded-full bg-bjp-green/14 blur-[95px]" />
        </div>
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/highlights" element={<HighlightsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/media" element={<MediaPage />} />
            <Route path="/initiatives" element={<InitiativesPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </SiteProvider>
  );
}
