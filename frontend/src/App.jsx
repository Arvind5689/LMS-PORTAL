import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

import Navbar from "./components/users/Navbar";
import Footer from "./components/users/Footer";

import HomePage from "./pages/users/HomePage";
import About from "./components/About";
import Login from "./pages/users/Login";
import Register from "./pages/users/Register";
import ForgetPassword from "./pages/users/ForgetPassword";
import LearnerDashboard from "./pages/users/LearnerDashboard";

import EduLayout from "./pages/educator/EduLayout";
import CourseDetails from "./components/CourseDetails/CourseDetails";

function Layout() {
  const location = useLocation();

  // ❗ HIDE NAVBAR + FOOTER ON DASHBOARDS
  const hideLayout =
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/educator");

  return (
    <>
      {!hideLayout && <Navbar />}

      <Routes>

        {/* USER ROUTES */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgetpassword" element={<ForgetPassword />} />
        <Route path="/category/:slug" element={<CourseDetails />} />

        {/* USER DASHBOARD */}
        <Route path="/dashboard" element={<LearnerDashboard />} />

        {/* EDUCATOR LAYOUT (ALL EDUCATOR ROUTES INSIDE) */}
        <Route path="/educator/*" element={<EduLayout />} />
        

      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return <Layout />;
}

export default App;