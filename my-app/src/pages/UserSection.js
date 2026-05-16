// new ..---------------->
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserSection.css";

const UserDashboard = () => {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "", password: "", isAdmin: false });
  const [editingUser, setEditingUser] = useState(null);

  const token = localStorage.getItem("user");

  const config = {
    headers: {
      Authorization: `Bearer ${JSON.parse(token)}`,
      "Content-Type": "application/json",
    },
  };

  const fetchLoggedUser = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/customer/get", config);
      setLoggedInUser(res.data);
    } catch (err) {
      console.error("Error fetching logged in user:", err);
    }
  };

  const fetchAllUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/customer/all", config);
      setAllUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  const handleAddOrUpdateUser = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        await axios.put(`http://localhost:5000/api/customer/${editingUser.id}`, editingUser, config);
      } else {
        await axios.post("http://localhost:5000/api/customer/add", newUser, config);
      }
      setNewUser({ name: "", email: "", password: "", isAdmin: false });
      setEditingUser(null);
      fetchAllUsers();
    } catch (err) {
      console.error("Add/Update error:", err.response?.data || err);
    }
  };

  const handleEdit = (user) => {
    setEditingUser({
      id: user.id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
    });
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/customer/${id}`, config);
      fetchAllUsers();
    } catch (err) {
      console.error("Delete error:", err.response?.data || err);
    }
  };

  useEffect(() => {
    fetchLoggedUser();
    fetchAllUsers();
  }, []);

  return (
    <div className="dashboard-container">
      <h2>👋 Welcome, {loggedInUser?.name || "Loading..."}</h2>

      {loggedInUser?.isAdmin && (
        <form className="add-user-form" onSubmit={handleAddOrUpdateUser}>
          <h3>{editingUser ? "✏️ Update User" : "➕ Add New User"}</h3>

          <input
            type="text"
            placeholder="Name"
            value={editingUser ? editingUser.name : newUser.name}
            onChange={(e) =>
              editingUser
                ? setEditingUser({ ...editingUser, name: e.target.value })
                : setNewUser({ ...newUser, name: e.target.value })
            }
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={editingUser ? editingUser.email : newUser.email}
            onChange={(e) =>
              editingUser
                ? setEditingUser({ ...editingUser, email: e.target.value })
                : setNewUser({ ...newUser, email: e.target.value })
            }
            required
          />

          {/* Password only for adding */}
          {!editingUser && (
            <input
              type="password"
              placeholder="Password"
              value={newUser.password}
              onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
              required
            />
          )}

          {/* ✅ Make Admin checkbox for both Add & Edit */}
          <label style={{ display: "block", marginTop: "10px" }}>
            <input
              type="checkbox"
              checked={editingUser ? editingUser.isAdmin : newUser.isAdmin}
              onChange={(e) =>
                editingUser
                  ? setEditingUser({ ...editingUser, isAdmin: e.target.checked })
                  : setNewUser({ ...newUser, isAdmin: e.target.checked })
              }
            />
            {" "}Make Admin
          </label>

          <button type="submit">{editingUser ? "Update" : "Add"} User</button>
        </form>
      )}

      <h3>📋 All Users</h3>
      <ul className="user-list">
        {allUsers.map((user) => (
          <li key={user.id} className="user-item">
            <div>
              <strong>{user.name}</strong>{" "}
              {user.isAdmin && <span style={{ color: "green" }}>(Admin)</span>} - {user.email}
            </div>

            {/* ✅ Show actions only to admins */}
            {loggedInUser?.isAdmin && (
              <div>
                <button onClick={() => handleEdit(user)}>✏️ Edit</button>
                <button onClick={() => handleDelete(user.id)}>🗑️ Delete</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserDashboard;

