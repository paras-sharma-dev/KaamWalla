import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

import CustomNavbar from "./components/CustomNavbar";
import Footer from "./components/Footer";

import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import TaskerRegistration from "./components/TaskerRegistration";
import HeroServiceSection from "./components/HeroServiceStation";
import TaskerList from "./components/TaskerList";

import ServicesPage from "./Pages/ServicesPage";
import CategoryPage from "./Pages/CategoryPage";
import AboutUs from "./Pages/AboutUs";
import LoginPage from "./Pages/LoginPage";
import SignupPage from "./Pages/SignupPage";
import AdminPanel from "./Pages/AdminPanel";
import AdminLogin from "./Pages/AdminLogin";
import UserDashboard from "./Pages/UserDashboard";
import TaskerDashboard from "./Pages/TaskerDashboard";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}

function ProtectedUserRoute({ children }) {
  const isUserLoggedIn =
    localStorage.getItem("isUserLoggedIn") ||
    sessionStorage.getItem("isUserLoggedIn");

  const currentUser =
    localStorage.getItem("currentUser") ||
    sessionStorage.getItem("currentUser");

  if (!isUserLoggedIn || !currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  return (
    <Router>
      <ScrollToTop />

      <CustomNavbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <ServicesSection />
              <TaskerList />
              <HeroServiceSection />
            </>
          }
        />

        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:categorySlug" element={<CategoryPage />} />
        <Route path="/about" element={<AboutUs />} />

        <Route path="/register-tasker" element={<TaskerRegistration />} />
        <Route path="/tasker-dashboard" element={<TaskerDashboard />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route
          path="/user-dashboard"
          element={
            <ProtectedUserRoute>
              <UserDashboard />
            </ProtectedUserRoute>
          }
        />

        <Route
          path="/dashboard"
          element={<Navigate to="/user-dashboard" replace />}
        />

        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminPanel />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />

      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </Router>
  );
}

export default App;