// import React from "react";
// import BookCard from "../components/BookCard";
// import "./Library.css";

// const books = [
//   { title: "The Alchemist", author: "Paulo Coelho", image: "b1.jpg" },
//   { title: "To Kill a Mockingbird", author: "Harper Lee", image: "b3.webp" },
//   { title: "1984", author: "George Orwell", image: "b2.jpg" },
// ];

// const Library = () => {
//   const handleRequest = (bookTitle) => {
//     const studentName = prompt("Enter your name to request this book:");
//     if (!studentName) return;

//     const newRequest = {
//       id: Date.now(),
//       student: studentName,
//       book: bookTitle,
//       status: "Pending",
//     };

//     const existingRequests = JSON.parse(localStorage.getItem("bookRequests")) || [];
//     existingRequests.push(newRequest);
//     localStorage.setItem("bookRequests", JSON.stringify(existingRequests));

//     alert("Your request has been sent to the admin ✅");
//   };

//   return (
//     <div className="library-container">
//       <h2>📚 College Library</h2>
//       <div className="book-grid">
//         {books.map((book, idx) => (
//           <BookCard
//             key={idx}
//             title={book.title}
//             author={book.author}
//             image={book.image}
//             onRequest={handleRequest}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Library;






import React from "react";
import BookCard from "../components/BookCard";
import "./Library.css";

const books = [
  { title: "The Alchemist", author: "Paulo Coelho", image: "b1.jpg" },
  { title: "To Kill a Mockingbird", author: "Harper Lee", image: "b3.webp" },
  { title: "1984", author: "George Orwell", image: "b2.jpg" },
  { title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki", image: "Rich Dad Poor Dad.jpg" },
  { title: "Becoming", author: "Michelle Obama", image: "Becoming.jpg" },
  { title: "Moby Dick", author: "Herman Melville", image: "Moby Dick.jpg" },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", image: "The Great Gatsby.jpg" },
  { title: "The Hobbit", author: "J.R.R. Tolkien", image: "The Hobbit.jpg" },
  { title: "The Road", author: "Cormac McCarthy", image: "The Road.jpg" },
  { title: "Brave New World", author: "Aldous Huxley", image: "Brave New World.jpg" }
];

const Library = () => {
  const handleRequest = (bookTitle) => {
    const student = prompt("Enter Your Name:");
    if (!student) return;

    const newReq = {
      id: Date.now(),
      student,
      book: bookTitle,
      status: "Pending",
    };

    const old = JSON.parse(localStorage.getItem("bookRequests")) || [];
    old.push(newReq);
    localStorage.setItem("bookRequests", JSON.stringify(old));

    alert("Book request sent successfully! ✅");
  };

  return (
    <div className="library-container">
      <h2>📚 College Library</h2>

      <div className="book-grid">
        {books.map((b, i) => (
          <BookCard
            key={i}
            title={b.title}
            author={b.author}
            image={b.image}
            onRequest={handleRequest}
          />
        ))}
      </div>
    </div>
  );
};

export default Library;
