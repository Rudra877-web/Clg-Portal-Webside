// src/components/UniversityFooter.js

import React from "react";
import "./UniversityFooter.css";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const UniversityFooter = () => {
  return (
    <footer className="uni-footer">
      <div className="footer-top">
        <div className="footer-social">
          <a href="https://www.facebook.com/"><FaFacebookF /></a>
          <a href="https://x.com"><FaTwitter /></a>
          <a href="https://www.youtube.com/"><FaYoutube /></a>
          <a href="https://www.instagram.com/"><FaInstagram /></a>
          <a href="https://www.linkedin.com/"><FaLinkedinIn /></a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} My University</p>
        <p><a href="/dashboard"> My University</a></p>
      </div>
    </footer>
  );
};

export default UniversityFooter;


