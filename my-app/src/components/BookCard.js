// import React from "react";
// import "./BookCard.css";

// const BookCard = ({ title, author, image, onRequest }) => {
//   return (
//     <div className="book-card">
//       <img src={`/${image}`} alt={title} />
//       <h3>{title}</h3>
//       <p>by {author}</p>
//       <button className="request-btn" onClick={() => onRequest(title)}>
//         Request Book
//       </button>
//     </div>
//   );
// };

// export default BookCard;







import React from "react";
import "./BookCard.css";

const BookCard = ({ title, author, image, onRequest }) => {
  return (
    <div className="book-card">
      <img src={`/${image}`} className="book-img" alt={title} />

      <h3>{title}</h3>
      <p>by {author}</p>

      <button className="request-btn" onClick={() => onRequest(title)}>
        Request
      </button>
    </div>
  );
};

export default BookCard;
