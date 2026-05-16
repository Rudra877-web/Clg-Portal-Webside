import React, { useState } from 'react';
import './FAQ.css';

const faqs = [
  {
    question: "Admission kab start hote hain?",
    answer: "Admission process har saal April ke end mein start hoti hai. Exact dates college website pe publish ki jaati hain.",
  },
  {
    question: "Hostel ka fee kitna hai?",
    answer: "₹30,000 – ₹50,000 per year (room type ke according vary karta hai).",
  },
  {
    question: "Kya entrance exam compulsory hai?",
    answer: "Engineering aur Management courses ke liye entrance exam (JEE/MAT/CET) required hai.",
  },
  {
    question: "Kya scholarship available hai?",
    answer: "Haan, merit-based aur need-based scholarships available hain.",
  },
  {
    question: "Placement support milta hai kya?",
    answer: "Yes, college ka dedicated placement cell hai jo students ko top companies mein place karta hai.",
  },
///new
   {
    question: " What courses are offered at this college?",
    answer: " Our college offers undergraduate and postgraduate courses in fields like Engineering, Science, Commerce, Arts, and Management.",
  },

   {
    question: "How can I apply for admission?",
    answer: "You can apply online through our [Admission Portal]. Fill out the form, upload required documents, and submit the application.",
   },

   {
    question: "What is the eligibility criteria for admission?",
    answer: "The eligibility varies by course. For undergraduate programs, you must have passed 10+2 with required subjects. For PG programs, a relevant bachelor’s degree is needed.",
  },
];

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openIndex, setOpenIndex] = useState(null);

  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggle = (index) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <div className="modern-faq-container">
      <h2 className="modern-faq-title">❓ Frequently Asked Questions</h2>
      <input
        className="modern-faq-search"
        type="text"
        placeholder="🔍 Search your question..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setOpenIndex(0); // open first match
        }}
      />

      <div className="modern-faq-list">
        {filteredFaqs.length === 0 && (
          <p className="no-faq">No matching questions found.</p>
        )}
        {filteredFaqs.map((faq, index) => (
          <div
            key={index}
            className={`modern-faq-item ${openIndex === index ? 'open' : ''}`}
            onClick={() => toggle(index)}
          >
            <div className="modern-faq-question">
              <span className={`arrow ${openIndex === index ? 'rotate' : ''}`}>▶</span>
              {faq.question}
            </div>
            <div className="modern-faq-answer">{faq.answer}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
