//   ///new ------------------>
// import React, { useEffect, useState } from 'react';
// import '../pages/Courses.css';
// import axios from 'axios';

// const DepartmentCourseManager = () => {
//   const [departments, setDepartments] = useState([]);
//   const [courses, setCourses] = useState([]);
//   const [deptForm, setDeptForm] = useState({ name: '', head: '', id: null });
//   const [courseForm, setCourseForm] = useState({ name: '', description: '', departmentId: '', id: null });
//   const [loggedInUser, setLoggedInUser] = useState(null); // ✅ New

//   const token = localStorage.getItem('user');
//   const axiosConfig = {
//     headers: { Authorization: `Bearer ${JSON.parse(token)}` }
//   };

//   const fetchLoggedUser = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/customer/get', axiosConfig);
//       setLoggedInUser(res.data);
//     } catch (err) {
//       console.error("User fetch error:", err);
//     }
//   };

//   const fetchAll = async () => {
//     try {
//       const deptRes = await axios.get('http://localhost:5000/api/department/get', axiosConfig);
//       const courseRes = await axios.get('http://localhost:5000/api/course/get', axiosConfig);
//       setDepartments(deptRes.data);
//       setCourses(courseRes.data);
//     } catch (err) {
//       console.error("Fetch error:", err);
//     }
//   };

//   useEffect(() => {
//     fetchLoggedUser(); // ✅ fetch user
//     fetchAll();
//   }, []);

//   const handleDeptSubmit = async (e) => {
//     e.preventDefault();
//     if (!loggedInUser?.isAdmin) return;
//     try {
//       if (deptForm.id) {
//         await axios.put('http://localhost:5000/api/department', deptForm, axiosConfig);
//       } else {
//         await axios.post('http://localhost:5000/api/department/add', deptForm, axiosConfig);
//       }
//       setDeptForm({ name: '', head: '', id: null });
//       fetchAll();
//     } catch (err) {
//       console.error("Department error:", err);
//     }
//   };

//   const handleDeptEdit = (dept) => {
//     if (!loggedInUser?.isAdmin) return;
//     setDeptForm(dept);
//   };

//   const handleDeptDelete = async (id) => {
//     if (!loggedInUser?.isAdmin) return;
//     await axios.delete(`http://localhost:5000/api/department/${id}`, axiosConfig);
//     fetchAll();
//   };

//   const handleCourseSubmit = async (e) => {
//     e.preventDefault();
//     if (!loggedInUser?.isAdmin) return;
//     try {
//       if (courseForm.id) {
//         await axios.put('http://localhost:5000/api/course', courseForm, axiosConfig);
//       } else {
//         await axios.post('http://localhost:5000/api/course/add', courseForm, axiosConfig);
//       }
//       setCourseForm({ name: '', description: '', departmentId: '', id: null });
//       fetchAll();
//     } catch (err) {
//       console.error("Course error:", err);
//     }
//   };

//   const handleCourseEdit = (course) => {
//     if (!loggedInUser?.isAdmin) return;
//     setCourseForm({
//       name: course.name,
//       description: course.description,
//       departmentId: course.department.id,
//       id: course.id,
      
//     });
//   };

//   const handleCourseDelete = async (id) => {
//     if (!loggedInUser?.isAdmin) return;
//     await axios.delete(`http://localhost:5000/api/course/${id}`, axiosConfig);
//     fetchAll();
//   };

//   return (
//     <div className="container-1">
//       <h2>🎓 Department & Course Manager</h2>

//       {/* ✅ Department Form - Only visible to Admin */}
//       {loggedInUser?.isAdmin && (
//         <form onSubmit={handleDeptSubmit} className='from-1'>
//           <input
//             type="text"
//             placeholder="Department Name"
//             value={deptForm.name}
//             onChange={(e) => setDeptForm({ ...deptForm, name: e.target.value })}
//             required
//           />
//           <input
//             type="text"
//             placeholder="Head of Department"
//             value={deptForm.head}
//             onChange={(e) => setDeptForm({ ...deptForm, head: e.target.value })}
//             required
//           />
//           <button type="submit">{deptForm.id ? '✏️ Update' : '➕ Add'} Department</button>
//         </form>
//       )}

//       {/* ✅ Course Form - Only visible to Admin */}
//       {loggedInUser?.isAdmin && (
//         <form onSubmit={handleCourseSubmit}>
//           <select
//             required
//             value={courseForm.departmentId}
//             onChange={(e) => setCourseForm({ ...courseForm, departmentId: e.target.value })}
//           >
//             <option value="">Select Department</option>
//             {departments.map(dept => (
//               <option key={dept.id} value={dept.id}>{dept.name}</option>
//             ))}
//           </select>
//           <input
//             type="text"
//             placeholder="Course Name"
//             value={courseForm.name}
//             onChange={(e) => setCourseForm({ ...courseForm, name: e.target.value })}
//             required
//           />
//           <input
//             type="text"
//             placeholder="Description"
//             value={courseForm.description}
//             onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
//             required
//           />
//           <button type="submit">{courseForm.id ? '✏️ Update' : '➕ Add'} Course</button>
//         </form>
//       )}

//       {/* Departments List */}
//       <h3>Departments</h3>
//       <ul className='ui-desing'>
//         {departments.map(dept => (
//           <li key={dept.id} className='li-desing'>
//             <strong>{dept.name}</strong> (Head: {dept.head})
//             {loggedInUser?.isAdmin && (
//               <>
//                 <button onClick={() => handleDeptEdit(dept)}>Edit ✏️</button>
//                 <button onClick={() => handleDeptDelete(dept.id)}>Delete 🗑️</button>
//               </>
//             )}
//           </li>
//         ))}
//       </ul>

//       {/* Courses List */}
//       <h3>Courses</h3>
//       <ul className='ui-desing'>
//         {courses.map(course => (
//           <li key={course.id} className='li-desing'>
//             <strong>{course.name}</strong> - {course.description}<br />
//             <em>Department:</em> {course.department?.name || 'N/A'}
//             {loggedInUser?.isAdmin && (
//               <>
//                 <button onClick={() => handleCourseEdit(course)}>Edit ✏️</button>
//                 <button onClick={() => handleCourseDelete(course.id)}>Delete 🗑️</button>
//               </>
//             )}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default DepartmentCourseManager;




/////////////////newwwwwwwwwwwwwwww------------------>
import React, { useEffect, useState } from 'react';
import '../pages/Courses.css';
import axios from 'axios';

const DepartmentCourseManager = () => {
  const [departments, setDepartments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [deptForm, setDeptForm] = useState({ name: '', head: '', id: null });
  const [courseForm, setCourseForm] = useState({
    name: '',
    description: '',
    departmentId: '',
    fee: '',
    id: null
  });
  const [loggedInUser, setLoggedInUser] = useState(null);

  const token = localStorage.getItem('user');
  const axiosConfig = {
    headers: { Authorization: `Bearer ${JSON.parse(token)}` }
  };

  const fetchLoggedUser = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/customer/get', axiosConfig);
      setLoggedInUser(res.data);
    } catch (err) {
      console.error("User fetch error:", err);
    }
  };

  const fetchAll = async () => {
    try {
      const deptRes = await axios.get('http://localhost:5000/api/department/get', axiosConfig);
      const courseRes = await axios.get('http://localhost:5000/api/course/get', axiosConfig);
      setDepartments(deptRes.data);
      setCourses(courseRes.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchLoggedUser();
    fetchAll();
  }, []);

  const handleDeptSubmit = async (e) => {
    e.preventDefault();
    if (!loggedInUser?.isAdmin) return;
    try {
      if (deptForm.id) {
        await axios.put('http://localhost:5000/api/department', deptForm, axiosConfig);
      } else {
        await axios.post('http://localhost:5000/api/department/add', deptForm, axiosConfig);
      }
      setDeptForm({ name: '', head: '', id: null });
      fetchAll();
    } catch (err) {
      console.error("Department error:", err);
    }
  };

  const handleDeptEdit = (dept) => {
    if (!loggedInUser?.isAdmin) return;
    setDeptForm(dept);
  };

  const handleDeptDelete = async (id) => {
    if (!loggedInUser?.isAdmin) return;
    await axios.delete(`http://localhost:5000/api/department/${id}`, axiosConfig);
    fetchAll();
  };

  const handleCourseSubmit = async (e) => {
    e.preventDefault();
    if (!loggedInUser?.isAdmin) return;
    try {
      if (courseForm.id) {
        await axios.put('http://localhost:5000/api/course', courseForm, axiosConfig);
      } else {
        await axios.post('http://localhost:5000/api/course/add', courseForm, axiosConfig);
      }
      setCourseForm({ name: '', description: '', departmentId: '', fee: '', id: null });
      fetchAll();
    } catch (err) {
      console.error("Course error:", err);
    }
  };

  const handleCourseEdit = (course) => {
    if (!loggedInUser?.isAdmin) return;
    setCourseForm({
      name: course.name,
      description: course.description,
      departmentId: course.department.id,
      fee: course.fee,
      id: course.id
    });
  };

  const handleCourseDelete = async (id) => {
    if (!loggedInUser?.isAdmin) return;
    await axios.delete(`http://localhost:5000/api/course/${id}`, axiosConfig);
    fetchAll();
  };

  return (
    <div className="container-1">
      <h2>🎓 Department & Course Manager</h2>

      {/* ✅ Department Form */}
      {loggedInUser?.isAdmin && (
        <form onSubmit={handleDeptSubmit} className='from-1'>
          <input
            type="text"
            placeholder="Department Name"
            value={deptForm.name}
            onChange={(e) => setDeptForm({ ...deptForm, name: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Head of Department"
            value={deptForm.head}
            onChange={(e) => setDeptForm({ ...deptForm, head: e.target.value })}
            required
          />
          <button type="submit">{deptForm.id ? '✏️ Update' : '➕ Add'} Department</button>
        </form>
      )}

      {/* ✅ Course Form with Fee */}
      {loggedInUser?.isAdmin && (
        <form onSubmit={handleCourseSubmit}>
          <select
            required
            value={courseForm.departmentId}
            onChange={(e) => setCourseForm({ ...courseForm, departmentId: e.target.value })}
          >
            <option value="">Select Department</option>
            {departments.map(dept => (
              <option key={dept.id} value={dept.id}>{dept.name}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Course Name"
            value={courseForm.name}
            onChange={(e) => setCourseForm({ ...courseForm, name: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Description"
            value={courseForm.description}
            onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Fee (in ₹)"
            value={courseForm.fee}
            onChange={(e) => setCourseForm({ ...courseForm, fee: e.target.value })}
            required
          />
          <button type="submit">{courseForm.id ? '✏️ Update' : '➕ Add'} Course</button>
        </form>
      )}

      {/* ✅ Departments List */}
      <h3>Departments</h3>
      <ul className='ui-desing'>
        {departments.map(dept => (
          <li key={dept.id} className='li-desing'>
            <strong>{dept.name}</strong> (Head: {dept.head})
            {loggedInUser?.isAdmin && (
              <>
                <button onClick={() => handleDeptEdit(dept)}>Edit ✏️</button>
                <button onClick={() => handleDeptDelete(dept.id)}>Delete 🗑️</button>
              </>
            )}
          </li>
        ))}
      </ul>

      {/* ✅ Courses List with Fee */}
      <h3>Courses</h3>
      <ul className='ui-desing'>
        {courses.map(course => (
          <li key={course.id} className='li-desing'>
            <strong>{course.name}</strong> - {course.description}<br />
            <em>Department:</em> {course.department?.name || 'N/A'}<br />
            <em>Fee:</em> ₹{course.fee}
            {loggedInUser?.isAdmin && (
              <>
                <button onClick={() => handleCourseEdit(course)}>Edit ✏️</button>
                <button onClick={() => handleCourseDelete(course.id)}>Delete 🗑️</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DepartmentCourseManager;
