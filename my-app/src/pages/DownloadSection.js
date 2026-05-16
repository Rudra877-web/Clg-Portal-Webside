import React from "react";
import "./DownloadSection.css"; // Optional for styling

const DownloadSection = () => {
  return (
    <div className="download-container">
      <h2>Download Section</h2>
      <ul>
        <li>
          <a href="/admission-form.pdf" download>
            📄 Download Admission Form
          </a>
        </li>
        <li>
          <a href="/brochure.pdf" download>
            📄 Download Brochure
          </a>
        </li>
        <li>
          <a href="/College-Fee.pdf" download>
            📄 Download Fee Structure
          </a>
        </li>
          <li>
          <a href="/Academic Calendar 2025–2026.pdf" download>
            📅 Academic Calendar 2025–2026
          </a>
        </li>
            <li>
          <a href="/Admission Guidelines 2025–2026.pdf" download>
           📝 Admission Guidelines 2025–2026
          </a>
        </li>
              <li>
          <a href="/Internship & Placement Brochure.pdf" download>
            💼 Internship & Placement Brochure
          </a>
        </li>
      </ul>
    </div>
  );
};

export default DownloadSection;
