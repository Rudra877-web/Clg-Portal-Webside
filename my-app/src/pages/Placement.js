import React from 'react';
import './Placement.css';
import student1 from '../assets/placements/s1.jpg';
import student2 from '../assets/placements/s2.jpg';
import student3 from '../assets/placements/s3.jpg';
const companies = ['Google', 'Microsoft', 'Infosys', 'TCS', 'Wipro', 'Amazon'];

const students = [
  {
    name: 'Rudra Panchal',
    company: 'Google',
    role: 'Software Engineer',
    image: student1 ,
  },
  {
    name: 'Harshad Mehta',
    company: 'Microsoft',
    role: 'Data Scientist',
    image: student2 ,
  },
  {
    name: 'Amit Raj',
    company: 'Infosys',
    role: 'Full Stack Developer',
    image: student3 ,
  },
];

const Placement = () => {
  return (
    <div className="placement-container">
      <h2 className="placement-title">🎓 Placement Highlights</h2>

      <div className="package-section">
        <div className="package-card high">
          <h3>📈 Highest Package</h3>
          <p className="package-amount">₹18 LPA</p>
          <p className="package-info">Offered by <strong>Google</strong></p>
          <p className="package-stats">🎓 5 Students | 📅 2024 Batch</p>
        </div>

        <div className="package-card avg">
          <h3>💼 Average Package</h3>
          <p className="package-amount">₹6.5 LPA</p>
          <p className="package-info">Across all departments</p>
          <p className="package-stats">💡 CSE, IT, ECE most placed</p>
        </div>

        <div className="package-card top">
          <h3>🏢 Top Recruiters</h3>
          <ul className="recruiter-list">
            {companies.map((c, i) => (
              <li key={i}>✅ {c}</li>
            ))}
          </ul>
        </div>
      </div>

      <h3 className="student-title">🌟 Student Success Stories</h3>
      <div className="student-grid">
        {students.map((s, i) => (
          <div className="student-card" key={i}>
            <img src={s.image} alt={s.name} />
            <h4>{s.name}</h4>
            <p>{s.role}</p>
            <span>{s.company}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Placement;

