// newww ---------------------> 
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Faculty.css';

const defaultPhoto = 'https://cdn-icons-png.flaticon.com/512/847/847969.png';

const Faculty = () => {
  const [facultyList, setFacultyList] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    qualification: '',
    experience: ''
  });
  const [editId, setEditId] = useState(null);
  const [loggedInUser, setLoggedInUser] = useState(null); // 🔹 NEW

  const token = localStorage.getItem('user');
  const axiosConfig = {
    headers: {
      Authorization: `Bearer ${JSON.parse(token)}`,
    },
  };

  const fetchLoggedUser = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/customer/get', axiosConfig);
      setLoggedInUser(res.data);
    } catch (err) {
      console.error('Error fetching logged-in user:', err);
    }
  };

  const fetchFaculty = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/faculty', axiosConfig);
      setFacultyList(res.data);
    } catch (err) {
      console.error('Error fetching faculty:', err);
    }
  };

  useEffect(() => {
    fetchLoggedUser(); // 🔹 NEW
    fetchFaculty();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!loggedInUser?.isAdmin) return;

      if (editId !== null && !isNaN(editId)) {
        await axios.put(
          'http://localhost:5000/api/faculty',
          { id: Number(editId), ...formData },
          axiosConfig
        );
        setEditId(null);
      } else {
        await axios.post(
          'http://localhost:5000/api/faculty',
          formData,
          axiosConfig
        );
      }

      setFormData({ name: '', department: '', qualification: '', experience: '' });
      fetchFaculty();
    } catch (err) {
      console.error('Submit error:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      if (!loggedInUser?.isAdmin) return;
      await axios.delete(`http://localhost:5000/api/faculty/${id}`, axiosConfig);
      fetchFaculty();
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const handleEdit = (faculty) => {
    if (!loggedInUser?.isAdmin) return;
    setFormData({
      name: faculty.name,
      department: faculty.department,
      qualification: faculty.qualification,
      experience: faculty.experience,
    });
    setEditId(faculty.id);
  };

  return (
    <div className="faculty-container">
      <h1>Faculty Management</h1>

      {/* ✅ Show form only for admin */}
      {loggedInUser?.isAdmin && (
        <form className="faculty-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Faculty Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="qualification"
            placeholder="Qualification"
            value={formData.qualification}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="experience"
            placeholder="Experience"
            value={formData.experience}
            onChange={handleChange}
            required
          />
          <button type="submit">{editId ? 'Update' : 'Add'} Faculty</button>
        </form>
      )}

      <div className="faculty-grid">
        {facultyList.map((faculty) => (
          <div className="faculty-card" key={faculty.id}>
            <img
              src={faculty.photoUrl || defaultPhoto}
              alt={faculty.name}
              className="faculty-photo"
            />
            <h3>{faculty.name}</h3>
            <p><strong>Department:</strong> {faculty.department}</p>
            <p><strong>Qualification:</strong> {faculty.qualification}</p>
            <p><strong>Experience:</strong> {faculty.experience}</p>

            {/* ✅ Only show buttons to admin */}
            {loggedInUser?.isAdmin && (
              <div className="faculty-buttons">
                <button onClick={() => handleEdit(faculty)}>Edit</button>
                <button onClick={() => handleDelete(faculty.id)}>Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faculty;
