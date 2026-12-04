
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AdminProtectedRoute from "./components/AdminProtectedRoute";

import Home from "./pages/Home";
import ServiceDetails from "./pages/ServiceDetails";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import Contact from "./pages/Contact";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminInquiries from "./pages/AdminInquiries";
import AdminAnalytics from "./pages/AdminAnalytics";
import AdminBlogs from "./pages/AdminBlogs";
import AdminPortfolio from "./pages/AdminPortfolio";
import PortfolioDetails from "./pages/PortfolioDetails";
import AdminTestimonials from "./pages/AdminTestimonials";
import AdminNewsletter from "./pages/AdminNewsletter";
import AdminSettings from "./pages/AdminSettings";
import Services from "./pages/Services";
import "./App.css";

function AppLayout() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminPage && <Navbar />}

      <Routes>
        {/* PUBLIC WEBSITE */}
        <Route path="/" element={<Home />} />
        <Route path="/services/:slug" element={<ServiceDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/portfolio/:slug" element={<PortfolioDetails />} />

        {/* ADMIN LOGIN */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* PROTECTED ADMIN ROUTES */}
        <Route element={<AdminProtectedRoute />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/inquiries" element={<AdminInquiries />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/blogs" element={<AdminBlogs />} />
          <Route path="/admin/portfolio" element={<AdminPortfolio />} />
          <Route path="/services" element={<Services />} />
          <Route
            path="/admin/testimonials"
            element={<AdminTestimonials />}
          />
          <Route
            path="/admin/newsletter"
            element={<AdminNewsletter />}
          />
          <Route
            path="/admin/settings"
            element={<AdminSettings />}
          />
        </Route>

        {/* 404 */}
        <Route
          path="*"
          element={
            <div className="not-found">
              <h1>404</h1>
              <p>Page Not Found</p>
            </div>
          }
        />
      </Routes>

      {!isAdminPage && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
