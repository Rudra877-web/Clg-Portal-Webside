import React, { useState } from 'react';
import './Gallery.css'; // You can style separately or use Tailwind
import libraryImg from '../assets/gallery/library.jpg';
import hostelImg from '../assets/gallery/Hostel.jpg';
import labsImg from '../assets/gallery/Labs.jpg';
import sportsImg from '../assets/gallery/Sports.jpg';
import auditoriumImg from '../assets/gallery/Auditorium.jpg';
import annual from '../assets/gallery/arijit.jpg'
import workshop from '../assets/gallery/Workshops.jpg'
import navrati from '../assets/gallery/Navratri.jpg'
import farewell from '../assets/gallery/farewell.jpg'
import yogo from '../assets/gallery/yoga.jpg'
import trip from '../assets/gallery/trip.jpg'
import hackthon from '../assets/gallery/hackthon.jpg'
const Gallery = () => {
  const [activeTab, setActiveTab] = useState('photos');


   const photos = [
  { src: libraryImg, alt: 'A small prompt about a college library could focus on the library s role in supporting students, the resources it offers, or the overall experience of using the library' },
  { src: hostelImg, alt: 'A short cleaning prompt for a college hostel room could be: "Please tidy up and clean your personal space in the hostel room' },
  { src: labsImg, alt: ' Prioritize essential software, secure network access, and comfortable workstations. Consider accessibility features like adjustable tables and document holders.' },
  { src: sportsImg, alt: 'A college might offer a wide range of sports, including traditional team sports like basketball, football, soccer, and baseball, as well as individual sports like swimming, tennis, and track and field' },
  { src: auditoriumImg, alt: 'A detailed checklist, including dusting, vacuuming, disinfecting, and waste management, will ensure a clean and healthy environment. ' },
  { src: annual, alt: 'Arijit Singh performing at your colleges annual function would be an incredible event.' },
  { src: workshop , alt: 'Workshop for master students' },
  { src:  navrati , alt: 'Navratri is celebrated to honor the Hindu goddess Durga and her nine avatars, commemorating her victory over the demon Mahishasura.' },
   { src: farewell , alt: 'A spectacular 2023 college farewell celebration with a grand stage setup under vibrant colorful lights. A live band performs in front of a cheering crowd of students, with confetti bursting in the air.' },
    { src: yogo , alt: 'A large group of students practicing yoga inside a spacious indoor sports stadium. The participants are seated in neat rows on yoga mats, all facing forward, engaged in a peaceful group yoga session. The stadium has high ceilings, bright overhead lights, and teal-colored flooring, creating a calm and disciplined atmosphere.' },
    { src: trip , alt: 'A group of diverse college students posing happily during a scenic mountain and beachside trip. Everyone is smiling and enjoying the sunny weather. In the background, beautiful green hills and a blue ocean bay are visible. ' },
    { src: hackthon , alt: 'A vibrant hackathon event taking place inside a large indoor tech venue. Groups of college students are seated around round tables with laptops, deeply focused on coding and collaborating. Large digital screens display lines of code in the background. ' },
];


  const videos = [
    { src: 'https://archive.org/details/fred-otts-sneeze', title: 'Annual Day' },
    { src: 'https://archive.org/details/cahuca_000017', title: 'Sports Meet' },
  ];

  return (
    <div className="gallery-container">
      <h2 className="gallery-title">College Gallery</h2>

      <div className="tabs">
        <button
          className={activeTab === 'photos' ? 'active' : ''}
          onClick={() => setActiveTab('photos')}
        >
          Photos
        </button>
        <button
          className={activeTab === 'videos' ? 'active' : ''}
          onClick={() => setActiveTab('videos')}
        >
          Videos
        </button>
      </div>

      {activeTab === 'photos' && (
        <div className="grid-container">
          {photos.map((photo, idx) => (
            <div className="card" key={idx}>
              <img src={photo.src} alt={photo.alt} className="photo" />
              <p>{photo.alt}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'videos' && (
        <div className="grid-container">
          {videos.map((video, idx) => (
            <div className="card" key={idx}>
              <iframe
                width="100%"
                height="200"
                src={video.src}
                title={video.title}
                frameBorder="0"
                allowFullScreen
              ></iframe>
              <p>{video.title}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;
