import React from "react";
import "./Profile.css";
import profileImg from "../assets/img1.jpeg";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { logout } = useAuth(); // useAuth se logout function

  const fakeUser = {
    name: "Rudra",
    email: "rudra@gmail.com",
    password: "abcd1234",
  };

  const maskedPassword = "*".repeat(4) + fakeUser.password.slice(-2);

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="avatar-container">
          <img src={profileImg} alt="Profile" className="profile-img" />
        </div>
        <h2 className="profile-name">{fakeUser.name}</h2>
        <p>
          <b>Email:</b> {fakeUser.email}
        </p>
        <p>
          <b>Password:</b> {maskedPassword}
        </p>
        <button className="futuristic-logout" onClick={logout}>
          Logout
          <svg
            className="logout-icon"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16 17L21 12L16 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21 12H9"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 5H5V19H12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Profile;

