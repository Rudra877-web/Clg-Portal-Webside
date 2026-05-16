import React, { useEffect, useState } from "react";
import "./BookRequestsAdmin.css";

const BookRequests = () => {
  const [requests, setRequests] = useState([]);

  // Load requests from localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bookRequests")) || [];
    setRequests(data);
  }, []);

  // Save updated requests to localStorage
  const updateLocalStorage = (updatedRequests) => {
    localStorage.setItem("bookRequests", JSON.stringify(updatedRequests));
    setRequests(updatedRequests);
  };

  // Accept a request
  const acceptRequest = (id) => {
    const updatedRequests = requests.map((r) =>
      r.id === id ? { ...r, status: "Approved" } : r
    );
    updateLocalStorage(updatedRequests);
  };

  // Delete a request
  const deleteRequest = (id) => {
    const updatedRequests = requests.filter((r) => r.id !== id);
    updateLocalStorage(updatedRequests);
  };

  return (
    <div className="req-container">
      <h2>📘 Your Book Requests</h2>

      {requests.length === 0 ? (
        <p>No Book Requests Found.</p>
      ) : (
        <table className="req-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Student</th>
              <th>Book</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((r, index) => (
              <tr key={r.id}>
                <td>{index + 1}</td> {/* Serial Number */}
                <td>{r.student}</td>
                <td>{r.book}</td>
                <td>
                  <span className={`status ${r.status.toLowerCase()}`}>
                    {r.status}
                  </span>
                </td>
                <td>
                  <button
                    className="accept-btn"
                    onClick={() => acceptRequest(r.id)}
                    disabled={r.status.toLowerCase() === "approved"}
                  >
                    Accept
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteRequest(r.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BookRequests;




// import React, { useState, useEffect } from "react";
// import "./BookRequestsAdmin.css";

// const BookRequestsAdmin = () => {
//   const [requests, setRequests] = useState([]);

//   // ✅ Admin check useEffect
//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("loggedUser"));
//     if (!user || user.role !== "admin") {
//       alert("🚫 Access Denied! Only Admin can view this page.");
//       window.location.href = "/library"; // redirect to Library or Login page
//     } else {
//       // Load requests only if admin
//       const savedRequests = JSON.parse(localStorage.getItem("bookRequests")) || [];
//       setRequests(savedRequests);
//     }
//   }, []);

//   const handleAction = (id, action) => {
//     const updated = requests.map((req) =>
//       req.id === id ? { ...req, status: action } : req
//     );
//     setRequests(updated);
//     localStorage.setItem("bookRequests", JSON.stringify(updated));
//   };

//   return (
//     <div className="admin-container">
//       <h2>📋 Book Requests (Admin)</h2>
//       {requests.length === 0 ? (
//         <p>No book requests available.</p>
//       ) : (
//         <table className="requests-table">
//           <thead>
//             <tr>
//               <th>Student</th>
//               <th>Book</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {requests.map((req) => (
//               <tr key={req.id}>
//                 <td>{req.student}</td>
//                 <td>{req.book}</td>
//                 <td>
//                   <span className={`status-tag ${req.status.toLowerCase()}`}>
//                     {req.status}
//                   </span>
//                 </td>
//                 <td>
//                   {req.status === "Pending" ? (
//                     <>
//                       <button
//                         onClick={() => handleAction(req.id, "Approved")}
//                         className="btn-approve"
//                       >
//                         Approve
//                       </button>
//                       <button
//                         onClick={() => handleAction(req.id, "Rejected")}
//                         className="btn-reject"
//                       >
//                         Reject
//                       </button>
//                     </>
//                   ) : (
//                     "—"
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default BookRequestsAdmin;
