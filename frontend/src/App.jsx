
import { useEffect } from "react";

import Navbar from "./components/layout/Navbar.jsx";
import Hero from "./components/layout/Hero.jsx";
import FeaturedArtworks from "./components/layout/FeaturedArtworks.jsx";
import ExploreGallery from "./components/layout/ExploreGallery.jsx";
import FeaturedThemes from "./components/layout/FeaturedThemes.jsx";
import SchoolIntroBanner from "./components/layout/SchoolIntroBanner.jsx";
import Footer from "./components/layout/Footer.jsx";

import GalleryPage from "./pages/GalleryPage.jsx";
import ThemesPage from "./pages/ThemesPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";

import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

// Tự động cuộn lên đầu khi chuyển trang
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

function AppContent() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <div className="app">
      {!isDashboard && <Navbar />}

      <Routes>
        <Route
          path="/"
          element={
            <main>
              <SchoolIntroBanner />
              <Hero />
              <FeaturedArtworks />
              <ExploreGallery />
              <FeaturedThemes />
            </main>
          }
        />

        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/themes" element={<ThemesPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard/*" element={<DashboardPage />} />
      </Routes>

      {!isDashboard && <Footer />}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
