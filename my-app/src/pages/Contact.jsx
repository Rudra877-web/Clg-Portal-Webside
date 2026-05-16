import React from 'react';
import '../pages/Contact.css';
import UniversityFooter from '../components/UniversityFooter';

 const handleSubmit = () => {
    alert("✅ Your message successfully sent!");
  };
const Contact = () => {
  return (
    <section className="contact-section">
      <h2>Contact Us</h2>
      <p className="subtitle">We'd love to hear from you!</p>

      <div className="contact-content">
        <div className="contact-info">
          <h3>𝒎𝒚 𝑼𝒏𝒊𝒗𝒆𝒓𝒔𝒊𝒕𝒚</h3>
          <p>📍 University Road, Navrangpura, Ahmedabad - 380009, India</p>
          <p>📞 +91 9876543210</p>
          <p>✉️ info@myuniversity.edu.in</p>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea rows="5" placeholder="Your Message" required />
          <button type="button" onClick={handleSubmit}>Send Message</button>
        </form>
        <iframe
       src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.006219745163!2d72.57136231480145!3d23.02250592162944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f5b2e18a8f%3A0x61dc4f12fcbdbbc!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1719444444555!5m2!1sen!2sin"
       width="100%"
       height="400"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
         referrerPolicy="no-referrer-when-downgrade"
>        </iframe>

      </div>
    </section>
  );
};

export default Contact;
