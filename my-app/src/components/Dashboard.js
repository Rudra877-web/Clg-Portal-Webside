// my dash board
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import img1 from "../assets/img1.jpeg";
import img2 from "../assets/img22.jpg";
import img3 from "../assets/img33.webp";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img55.jpg";
import "../components/Dashboard.css";

const images = [img1, img2, img3, img4, img5];

const highlights = [
  {
    title: "Modern Infrastructure",
    description: "Smart classrooms, cutting-edge labs, digital library, and innovation hubs.",
    icon: "🏫",
  },
  {
    title: "Expert Faculty",
    description: "Industry experts and passionate educators guiding your journey.",
    icon: "👩‍🏫",
  },
  {
    title: "Global Exposure",
    description: "International collaborations and diverse cultural opportunities.",
    icon: "🌍",
  },
  {
    title: "Career Focused",
    description: "Empowering students to turn passion into purpose.",
    icon: "🚀",
  },
];

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      
      {/* Hero Swiper Section */}
      <section className="hero-swiper">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          loop
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="swiper-slide-image" style={{ backgroundImage: `url(${img})` }}>
                <div className="swiper-overlay">
                  <h1>Welcome to My University</h1>
                  <p>Shaping futures through knowledge, innovation, and excellence.</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Highlights Section */}
      <section className="highlights-section">
        {highlights.map((item, index) => (
          <div key={index} className="highlight-card">
            <div className="highlight-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </section>

      {/* About Section */}
      <section className="about-section">
        <h2>About My University</h2>
        <p>
          My University is one of the leading institutions in India. We provide excellent
          facilities for education and development. Our faculty is experienced and passionate
          about teaching.
        </p>
        <p>
          We blend world-class education with vibrant campus life, modern infrastructure,
          experienced faculty, and a strong commitment to student success.
        </p>
        <p>
          Our students grow not just as professionals but as responsible, confident, and
          global citizens.
        </p>
      </section>

    </div>
  );
};

export default Dashboard;
