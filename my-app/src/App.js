// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Login from "./components/Login";
import ForgotPassword from "./components/ForgotPassword";
import Dashboard from "./components/Dashboard";
import AboutUs from "./pages/AboutUs";
import Courses from "./pages/Courses";
import Faculty from "./pages/Faculty";
import Contact from "./pages/Contact";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import Admission from "./pages/Admission";
import CollegeNews from "./pages/CollegeNews";
import UserSection from './pages/UserSection'; // ← path adjust karo apne folder structure ke hisab se
import Gallery from './pages/Gallery';
import FAQ from "./pages/FAQ";
import Placement from "./pages/Placement";
import UniversityFooter from "./components/UniversityFooter";
import DownloadSection from "./pages/DownloadSection";
import CollegeCalendar from "./pages/CollegeCalendar";
import BookRequestsAdmin from "./pages/BookRequestsAdmin";
import Library from "./pages/Library";
import Profile from "./pages/Profile";

// import ChatBox from "./pages/ChatBox";
import '../src/App.css';

function AppContent() {
  const location = useLocation();
  const hideNavbarPaths = ["/", "/forgot-password"]; // Login, ForgotPassword pe navbar hide hoga

  const shouldShowNavbar = !hideNavbarPaths.includes(location.pathname);
   const hideFooterPaths = ["/", "/forgot-password"]; // Same logic for footer
  const shouldShowFooter = !hideFooterPaths.includes(location.pathname);
  
  return (
    <>
      {shouldShowNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
       
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <AboutUs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/courses"
          element={
            <ProtectedRoute>
              <Courses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/faculty"
          element={
            <ProtectedRoute>
              <Faculty />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <Contact />
            </ProtectedRoute>
          }
        />
          <Route
          path="/Admission"
          element={
            <ProtectedRoute>
              <Admission/>
            </ProtectedRoute>
          }
        />
             <Route
          path="/news"
          element={
            <ProtectedRoute>
              <CollegeNews/>
            </ProtectedRoute>
          }
        />
            <Route
          path="/UserSection"
          element={
            <ProtectedRoute>
              <UserSection/>
            </ProtectedRoute>
          }
        />
         <Route
          path="/Gallery"
          element={
            <ProtectedRoute>
              <Gallery/>
            </ProtectedRoute>
          }
        />
        <Route
          path="/Placement"
          element={
            <ProtectedRoute>
              <Placement/>
            </ProtectedRoute>
          }
        />
          <Route
          path="/FAQ"
          element={
            <ProtectedRoute>
              <FAQ/>
            </ProtectedRoute>
          }
        />
            <Route
          path="/UniversityFooter"
          element={
            <ProtectedRoute>
              <UniversityFooter/>
            </ProtectedRoute>
          }
        />
          <Route
          path="/DownloadSection"
          element={
            <ProtectedRoute>
              <DownloadSection/>
            </ProtectedRoute>
          }
        />
        <Route
          path="/CollegeCalendar"
          element={
            <ProtectedRoute>
           <CollegeCalendar/>
            </ProtectedRoute>
          }
        />
        
           <Route
          path="/Library"
          element={
            <ProtectedRoute>
           <Library/>
            </ProtectedRoute>
          }
        />
         <Route
          path="/BookRequestsAdmin"
          element={
            <ProtectedRoute>
           <BookRequestsAdmin/>
            </ProtectedRoute>
          }
        />
        <Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>

   
 
      </Routes>
       
      {shouldShowFooter && <UniversityFooter />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    
    </Router>
  );
}

export default App;

