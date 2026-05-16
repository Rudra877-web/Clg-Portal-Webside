

// /////////////////////////////new------------------->4
// import React, { useState, useEffect } from 'react';
// import "./Admission.css";
// import axios from "axios";

// const AdmissionForm = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     dob: '',
//     address: '',
//     departmentId: '',
//     courseId: '',
//   });

//   const [departments, setDepartments] = useState([]);
//   const [courses, setCourses] = useState([]);
//   const [selectedCourseFee, setSelectedCourseFee] = useState(null);
//   const [admissionList, setAdmissionList] = useState([]);

//   const token = localStorage.getItem("user");

//   // Fetch departments
//   const fetchDepartments = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/department/get", {
//         headers: {
//           Authorization: `Bearer ${JSON.parse(token)}`,
//         },
//       });
//       setDepartments(res.data);
//     } catch (err) {
//       console.error("Department fetch failed:", err);
//     }
//   };

//   // Fetch courses
//   const fetchCourses = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/course/get", {
//         headers: {
//           Authorization: `Bearer ${JSON.parse(token)}`,
//         },
//       });
//       setCourses(res.data);
//     } catch (err) {
//       console.error("Course fetch failed:", err);
//     }
//   };

//   useEffect(() => {
//     fetchDepartments();
//     fetchCourses();
    
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });

//     if (name === "courseId") {
//       const selected = courses.find((c) => c.id.toString() === value);
//       if (selected) {
//         setSelectedCourseFee(selected.fee);
//       } else {
//         setSelectedCourseFee(null);
//       }
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await axios.post("http://localhost:5000/api/admission/submit", formData, {
//         headers: {
//           Authorization: `Bearer ${JSON.parse(token)}`,
//         },
//       });

//       const result = res.data;

//       const today = new Date();
//       const endDate = new Date();
//       endDate.setDate(today.getDate() + 7);

//       const name = formData.name;
//       const fee = selectedCourseFee;

//       const newAdmission = {
//         name,
//         fee,
//         receiptNo: result.receiptNo,
//         startDate: today.toDateString(),
//         endDate: endDate.toDateString(),
//       };

//       setAdmissionList((prev) => [newAdmission, ...prev]);

//       // Reset form
//       setFormData({
//         name: '',
//         email: '',
//         phone: '',
//         dob: '',
//         address: '',
//         departmentId: '',
//         courseId: '',
//       });
//       setSelectedCourseFee(null);

//     } catch (err) {
//       console.error("Submission failed:", err);
//       alert("Error submitting admission.");
//     }
//   };

//   return (
//     <div className="admission-container">
//       <h2>Admission Form</h2>

//       <form onSubmit={handleSubmit} className="admission-form">
//         <div className="form-group">
//           <label>Full Name</label>
//           <input type="text" name="name" onChange={handleChange} value={formData.name} required />
//         </div>

//         <div className="form-group">
//           <label>Email</label>
//           <input type="email" name="email" onChange={handleChange} value={formData.email} required />
//         </div>

//         <div className="form-group">
//           <label>Phone Number</label>
//           <input type="text" name="phone" onChange={handleChange} value={formData.phone} required />
//         </div>

//         <div className="form-group">
//           <label>Date of Birth</label>
//           <input type="date" name="dob" onChange={handleChange} value={formData.dob} required />
//         </div>

//         <div className="form-group full-width">
//           <label>Address</label>
//           <textarea name="address" onChange={handleChange} value={formData.address} required />
//         </div>

//         <div className="form-group">
//           <label>Select Department</label>
//           <select name="departmentId" onChange={handleChange} value={formData.departmentId} required>
//             <option value="">-- Choose Department --</option>
//             {departments.map((dept) => (
//               <option key={dept.id} value={dept.id}>{dept.name}</option>
//             ))}
//           </select>
//         </div>

//         <div className="form-group">
//           <label>Select Course</label>
//           <select name="courseId" onChange={handleChange} value={formData.courseId} required>
//             <option value="">-- Choose Course --</option>
//             {courses.map((course) => (
//               <option key={course.id} value={course.id}>
//                 {course.name} ({course.department?.name})
//               </option>
//             ))}
//           </select>
//         </div>

//         {selectedCourseFee !== null && (
//           <div className="form-group">
//             <p style={{ color: "green", fontWeight: "bold" }}>
//               💰 Pay this fee: ₹{selectedCourseFee}
//             </p>
//           </div>
//         )}

//         <div className="form-group full-width text-center">
//           <button type="submit">Submit Application</button>
//         </div>
//       </form>

//       {/* ✅ Display Submitted Admissions */}
//       {admissionList.length > 0 && (
//         <div className="submitted-section">
//           <h3>🎉 Submitted Admissions</h3>
//           {admissionList.map((info, index) => (
//             <div key={index} className="success-box">
//               <p><strong>Student Name:</strong> {info.name}</p>
//               <p><strong>Fee to Pay:</strong> ₹{info.fee}</p>
//               <p><strong>Receipt No:</strong> {info.receiptNo}</p>
//               <p style={{ color: "darkorange", fontWeight: "bold" }}>
//                 ⚠️ Please visit the college and pay your fees offline between <br />
//                 <strong>{info.startDate}</strong> and <strong>{info.endDate}</strong>.
//               </p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdmissionForm;


////////////////newwwwwwwwwwwwwwwwwwwwww------------------->
import React, { useState, useEffect } from 'react';
import "./Admission.css";
import axios from "axios";

const AdmissionForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    address: '',
    departmentId: '',
    courseId: '',
  });

  const [departments, setDepartments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedCourseFee, setSelectedCourseFee] = useState(null);
  const [admissionList, setAdmissionList] = useState([]);
  const token = localStorage.getItem("user");

  // ✅ Fetch user's admission data (permanent)
  const fetchMyAdmission = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admission/my", {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
        },
      });

      const admissions = res.data.map((item) => {
        const startDate = new Date(item.createdAt);
        const endDate = new Date(startDate);
        endDate.setDate(startDate.getDate() + 7);

        return {
          name: item.name,
          fee: item.course.fee,
          receiptNo: item.receiptNo,
          startDate: startDate.toDateString(),
          endDate: endDate.toDateString(),
        };
      });

      setAdmissionList(admissions);
    } catch (err) {
      console.error("Could not load submitted admissions:", err);
    }
  };

  // ✅ Fetch departments
  const fetchDepartments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/department/get", {
        headers: { Authorization: `Bearer ${JSON.parse(token)}` },
      });
      setDepartments(res.data);
    } catch (err) {
      console.error("Department fetch failed:", err);
    }
  };

  // ✅ Fetch courses
  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/course/get", {
        headers: { Authorization: `Bearer ${JSON.parse(token)}` },
      });
      setCourses(res.data);
    } catch (err) {
      console.error("Course fetch failed:", err);
    }
  };

  useEffect(() => {
    fetchDepartments();
    fetchCourses();
    fetchMyAdmission(); // ✅ Must come after defined
  }, []);

  // ✅ Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "courseId") {
      const selected = courses.find((c) => c.id.toString() === value);
      setSelectedCourseFee(selected ? selected.fee : null);
    }
  };

  // ✅ Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/admission/submit",
        formData,
        {
          headers: { Authorization: `Bearer ${JSON.parse(token)}` },
        }
      );

      const result = res.data;
      const today = new Date();
      const endDate = new Date();
      endDate.setDate(today.getDate() + 7);

      const newAdmission = {
        name: formData.name,
        fee: selectedCourseFee,
        receiptNo: result.receiptNo,
        startDate: today.toDateString(),
        endDate: endDate.toDateString(),
      };

      setAdmissionList([newAdmission]); // Only one record
      setFormData({
        name: '',
        email: '',
        phone: '',
        dob: '',
        address: '',
        departmentId: '',
        courseId: '',
      });
      setSelectedCourseFee(null);
    } catch (err) {
      console.error("Submission failed:", err);
      alert("Error submitting admission.");
    }
  };

  const hasSubmitted = admissionList.length > 0;

  return (
    <div className="admission-container">
      <h2>🎓 Admission Form</h2>

      {!hasSubmitted && (
        <form onSubmit={handleSubmit} className="admission-form">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" name="name" onChange={handleChange} value={formData.name} required />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" onChange={handleChange} value={formData.email} required />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="text" name="phone" onChange={handleChange} value={formData.phone} required />
          </div>

          <div className="form-group">
            <label>Date of Birth</label>
            <input type="date" name="dob" onChange={handleChange} value={formData.dob} required />
          </div>

          <div className="form-group full-width">
            <label>Address</label>
            <textarea name="address" onChange={handleChange} value={formData.address} required />
          </div>

          <div className="form-group">
            <label>Select Department</label>
            <select name="departmentId" onChange={handleChange} value={formData.departmentId} required>
              <option value="">-- Choose Department --</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>{dept.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Select Course</label>
            <select name="courseId" onChange={handleChange} value={formData.courseId} required>
              <option value="">-- Choose Course --</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.name} ({course.department?.name})
                </option>
              ))}
            </select>
          </div>

          {selectedCourseFee !== null && (
            <div className="form-group">
              <p style={{ color: "green", fontWeight: "bold" }}>
                💰 Pay this fee: ₹{selectedCourseFee}
              </p>
            </div>
          )}

          <div className="form-group full-width text-center">
            <button type="submit">Submit Application</button>
          </div>
        </form>
      )}

      {hasSubmitted && (
        <p style={{ color: "green", fontWeight: "bold" }}>
          ✅ You have already submitted your admission.
        </p>
      )}

      {admissionList.length > 0 && (
        <div className="submitted-section">
          <h3>🎉 Submitted Admissions</h3>
          {admissionList.map((info, index) => (
            <div key={index} className="success-box">
              <p><strong>Student Name:</strong> {info.name}</p>
              <p><strong>Fee to Pay:</strong> ₹{info.fee}</p>
              <p><strong>Receipt No:</strong> {info.receiptNo}</p>
              <p style={{ color: "darkorange", fontWeight: "bold" }}>
                ⚠️ Please visit the college and pay your fees offline between <br />
                <strong>{info.startDate}</strong> and <strong>{info.endDate}</strong>.
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdmissionForm;
