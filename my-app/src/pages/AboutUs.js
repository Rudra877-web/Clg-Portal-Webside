
import React from "react";
import "./AboutUs.css";

// Import images from src/images
import libraryImg from "../images/Library.jpg";
import hostelImg from "../images/hostel.jpg";       // Make sure you have this image
import messImg from "../images/mess.jpg";
import labsImg from "../images/labs.jpg";
import sportsImg from "../images/sports.jpg";
import auditoriumImg from "../images/auditorium.jpg";


const facilities = [
  {
    title: "Central Library",
    image: libraryImg,
    description:
      " My Univercity Central Library is one of the best in India, with thousands of books, research papers, and digital archives. It’s a quiet and inspiring place for learning and exploration.",
  },
  {
    title: "Hostel Life",
    image: hostelImg,
    description:
      "The institute offers 17 hostels with Wi-Fi, study rooms, sports facilities, and a vibrant student life. Each hostel builds a strong sense of community and comfort.",
  },
  {
    title: "Student Mess",
   image: messImg,
    description:
      "Each hostel has its own mess providing hygienic, nutritious, and affordable meals. The food is student-managed and quality-controlled.",
  },
  {
    title: "Modern Labs",
    image: labsImg,
    description:
      "The campus is equipped with world-class laboratories and research centers in all fields of engineering and science.",
  },
  {
    title: "Sports Complex",
   image: sportsImg,
    description:
      "From football and basketball to gym and swimming pool,  My Univercity  supports a healthy and active lifestyle through extensive sports facilities.",
  },
  {
    title: "Auditorium & Events",
   image: auditoriumImg,
    description:
      "The Convocation Hall and auditoriums host seminars, cultural events, fests, and official ceremonies in a grand setting.",
  },
];

const AboutUs = () => {
  return (
    <div className="about-container">
      <h1 className="about-title">About 𝒎𝒚 𝑼𝒏𝒊𝒗𝒆𝒓𝒔𝒊𝒕𝒚  </h1>
      <p className="about-intro">
        Established in 1958, the  𝒎𝒚 𝑼𝒏𝒊𝒗𝒆𝒓𝒔𝒊𝒕𝒚 is a
        premier engineering institute in India. Located in the scenic Powai
        region of Mumbai,  𝒎𝒚 𝑼𝒏𝒊𝒗𝒆𝒓𝒔𝒊𝒕𝒚 offers world-class education, research
        opportunities, and a vibrant campus life.
      </p>

      <div className="card-grid">
        {facilities.map((item, index) => (
          <div key={index} className="facility-card">
            <img src={item.image} alt={item.title} className="facility-image" />
            <div className="facility-content">
              <h3 className="facility-title">{item.title}</h3>
              <p className="facility-desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
   
    </div>
  
  );
};

export default AboutUs;
