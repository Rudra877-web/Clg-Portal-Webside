import "../components/Navbar.css";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo-1.ico"; // apni logo ka path
import "./Navbar.css";

const Navbar = () => {
  const { logout } = useAuth();
  const [showCampusDropdown, setShowCampusDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const toggleDropdown = () => setShowCampusDropdown(prev => !prev);
  const toggleMobileMenu = () => setShowMobileMenu(prev => !prev);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo">
        <Link to="/dashboard">
          <img src={logo} alt="Logo" />
        </Link>
      </div>

      {/* Hamburger Button for Mobile */}

      {/* Navigation Links */}
      <ul className={`nav-links ${showMobileMenu ? "show-mobile" : ""}`}>
        <li>
          <Link to="/dashboard">Home</Link>
        </li>
        <li>
          <Link to="/about">About Us</Link>
        </li>
        <li>
          <Link to="/courses">Courses</Link>
        </li>
        <li>
          <Link to="/Admission">Admission</Link>
        </li>
        <li>
          <Link to="/faculty">Faculty</Link>
        </li>
        <li>
          <Link to="/UserSection">User</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
        
        <li>
          <Link to="/CollegeCalendar">College Calendar</Link>
        </li>
          <li>
          <Link to="/DownloadSection">Download Section</Link>
        </li>
        {/* Campus Info Dropdown */}
        <li className="dropdown">
          <span className="dropdown-toggle" onClick={toggleDropdown}>
            Campus Info
          </span>
          {showCampusDropdown && (
            <ul className="dropdown-menu show">
              <li>
                <Link to="/Gallery">Gallery</Link>
              </li>
              <li>
                <Link to="/news">News</Link>
              </li>
              <li>
                <Link to="/Placement">Placement</Link>
              </li>
              <li>
                <Link to="/FAQ">FAQ</Link>
              </li>
               <li>
          <Link to="/Library">Library</Link>
        </li>
        <li>
          <Link to="/BookRequestsAdmin">Book Requests Admin</Link>
        </li>
        {/* <li>
          <Link to="/DownloadSection">Download Section</Link>
        </li> */}
            </ul>
          )}
        </li> 
      
        {/* Profile Button */}
        <li>
          <Link to="/profile">
            <button className="profileBtn">👤 Profile</button>
          </Link>
        </li>

        {/* Logout Button */}
        {/* <li>
          <button className="futuristic-logout" onClick={logout}>
            Logout
            <svg
              className="logout-icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 17L21 12L16 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M21 12H9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 5H5V19H12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </li> */}
      </ul>
    </nav>
  );
};

export default Navbar;
