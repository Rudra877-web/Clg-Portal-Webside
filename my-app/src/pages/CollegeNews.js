import React from "react";
import "./CollegeNews.css"; // make sure this file exists

const newsData = [
  {
    category: "Finance",
    title: "Financial news: A new company is born today at the stock market",
    description: "A new startup is being incubated with the support of the Entrepreneurship Cell.",
    author: "Prof. Christine Williams",
    image: require("../news-1.jpg"),
    date: "June 15, 2025",
    time: "10:00 AM"
  },
  {
    category: "Politics",
    title: "Student Council Elections begin this week",
    description: "Nominations open for the 2025-26 student council.",
    author: "Dean Office",
    image: require("../news-2.png"),
    date: "June 14, 2025",
    time: "7:00 AM"
  },
  {
    category: "Health",
    title: "Free Health Camp in Hostel Block B",
    description: "Medical check-up organized by Health Center with free consultation.",
    author: "Medical Dept.",
    image: require("../news-3.jpg"),
    date: "June 13, 2025",
    time: "9:00 AM"
  },
  {
    category: "Annual 2025",
    title: "College Annual Function by Pritam Singh",
    description: "An inspiring evening filled with cultural programs and a keynote speech by Mr. Pritam Singh.",
    author: "Cultural Committee",
    image: require("../news-4.webp"),
    date: "July 20, 2025",
    time: "8:00 PM"
  },
  {
    category: "Celebration",
    title: "Independence Day Celebration Plan – August 15",
    description: "The college is preparing for a grand Independence Day celebration with flag hoisting and performances.",
    author: "Admin Office",
    image: require("../news-5.avif"),
    date: "August 15, 2025",
    time: "9:00 AM"
  },
  {
    category: "Cultural",
    title: "Cultural Fest Auditions Open – Last date: July 10",
    description: "Auditions for dance, music, and drama teams are now open. Submit entries before the deadline.",
    author: "Cultural Committee",
    image: require("../news-6.jpg"),
    date: "July 10, 2025",
    time: "4:00 PM"
  },
  {
    category: "Placement",
    title: "B.Tech Student Rudra Panhcal selected by Google with ₹30 LPA Package",
    description: "Final year CSE student Rudra Panhcal bags top offer at Google India.",
    author: "Placement Cell",
    image: require("../news-7.jpg"),
    date: "June 28, 2025",
    time: "11:00 AM"
  },
  {
    category: "MoU",
    title: "ABC College signs MoU with Microsoft for AI Lab",
    description: "The collaboration will boost AI learning through hands-on lab experience and expert mentoring.",
    author: "R&D Department",
    image: require("../news-8.jpg"),
    date: "June 25, 2025",
    time: "3:00 PM"
  },
  {
    category: "Recognition",
    title: 'ABC College Featured in "Top 50 Colleges in India – India Today 2025"',
    description: "We are proud to be ranked among the top 50 colleges across the country.",
    author: "Principal's Office",
    image: require("../news-9.webp"),
    date: "June 10, 2025",
    time: "2:00 PM"
  }
 , {
    category: "Recognition",
    title: 'We are excited to announce that Artificial Intelligence (AI) has been officially added to our academic curriculum!"',
    description: "Learn the fundamentals of AI and machine learning Work on real-world AI projects.Gain practical experience with tools like Python, TensorFlow, and ChatGPTUnderstand the ethical and social impact of AI.",
    author: "Rajesh sir ",
    image: require("../news-10.jpg"),
    date: "Now 10, 2025 to Feb 10, 2026",
    time: "2:00 PM to 8:00 PM"
  },
{
    category: "Recognition",
    title: 'Going to Trip',
    description: "We are thrilled to announce that our college is organizing an exciting trip to Manali for students! 🎒❄️Nestled in the lap of the Himalayas, Manali offers breathtaking views, adventurous activities, and a chance to unwind with friends and facult",
    author: " sir & ma'am  ",
    image: require("../news-11.jpg"),
    date: "Now 10, 2025 to Now 20, 2025",
  
  },
  {
    category: "Recognition",
    title: 'Medical camp ',
    description: 'A medical camp is a temporary healthcare facility set up to provide medical services to a specific community, often in underserved areas. ',
    author: "Monika Ma'am ",
    image: require("../news-12.jpg"),
    date: "Now 10, 2025 ",
    time: "2:00 PM to 4:00 PM"
  },
];

const CollegeNews = () => {
  return (
    <div className="news-container">
    
      <section className="breaking-news">
        <span>Breaking News</span>
        <marquee scrollamount="6">Admissions are now open for Fall 2025! Apply now before July 1st.</marquee>
      </section>
     
         { <header className="news-header">
        <h1>𝑼𝒏𝒊𝒗𝒆𝒓𝒔𝒊𝒕𝒚 News</h1>
        <p>Latest updates, events, and announcements from campus</p>
        </header> }

      <div className="news-grid">
        {newsData.map((news, idx) => (
          <div className="news-card" key={idx}>
            <img src={news.image} alt={news.title} />
            <div className="news-content">
              <span className="news-category">{news.category}</span>
              <h3>{news.title}</h3>
              <p>{news.description}</p>
              <div className="news-footer">
                <span>{news.time} | {news.date}</span>
                <span className="news-author">By {news.author}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
 
    </div>
  );
};

export default CollegeNews;





