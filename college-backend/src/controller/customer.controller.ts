// src/controllers/appController.ts
import { Request, Response } from "express";
import * as bcrypt from "bcryptjs";
import * as jwt from "jsonwebtoken";
import { AppDataSource } from "../config/db-connection";
import { Customer } from "../entity/users";
import { Course } from "../entity/Course";
import { Faculty } from "../entity/Faculty";
import { Department } from "../entity/Department";
import { Contact } from "../entity/Contact";
import { Admission } from "../entity/Admission";
import { promises } from "dns";
import { Any } from "typeorm";


// ========== ✅ REGISTER ==========
export const createCustomer = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { name, email, password } = req.body;
  const repo = AppDataSource.getRepository(Customer);

  const existing = await repo.findOne({ where: { email } });
  if (existing) {
    res.status(400).json({ message: "User already exists" });
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = repo.create({ name, email, password: hashedPassword });
  await repo.save(user);

  res.status(201).json({ message: "Customer created" });
};

// ========== ✅ LOGIN ==========
export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;
  const repo = AppDataSource.getRepository(Customer);

  const user = await repo.findOne({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    res.status(401).json({ message: "Invalid credentials" });
    console.log("hey");
    return;

  }

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, {
    expiresIn: "1h",
  });

  res.json({ token });
};

// ========== ✅ GET ALL USERS ==========
export const getCustomers = async (
  req: Request,
  res: Response
): Promise<void> => {
  const repo = AppDataSource.getRepository(Customer);
  const all = await repo.find();
  res.json(all);
};

// ✅ ADD Faculty
export const addFaculty = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { name, department, qualification, experience } = req.body;
  const repo = AppDataSource.getRepository(Faculty);

  const newFaculty = repo.create({
    name,
    department,
    qualification,
    experience,
  });
  await repo.save(newFaculty);

  res.status(201).json({ message: "Faculty added", faculty: newFaculty });
};

// ✅ GET All Faculties
export const getFaculties = async (
  _: Request,
  res: Response
): Promise<void> => {
  const repo = AppDataSource.getRepository(Faculty);
  const all = await repo.find();
  res.json(all);
};

// ✅ DELETE Faculty
export const deleteFaculty = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { id } = req.params;
  const repo = AppDataSource.getRepository(Faculty);

  const faculty = await repo.findOne({ where: { id: parseInt(id) } });
  if (!faculty) {
    res.status(404).json({ message: "Faculty not found" });
    return;
  }

  await repo.remove(faculty);
  res.json({ message: "Faculty deleted" });
};
// ✅ UPDATE Faculty
export const updateFaculty = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id, name, department, qualification, experience } = req.body;
    const repo = AppDataSource.getRepository(Faculty);

    // ✅ Ensure ID is valid
    if (!id || isNaN(id)) {
      res.status(400).json({ message: "Invalid ID" });
      return;
    }

    const faculty = await repo.findOne({ where: { id: Number(id) } });
    if (!faculty) {
      res.status(404).json({ message: "Faculty not found" });
      return;
    }

    faculty.name = name;
    faculty.department = department;
    faculty.qualification = qualification;
    faculty.experience = experience;

    await repo.save(faculty);
    res.json({ message: "Faculty updated", faculty });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Server error during update" });
  }
};
// ========== ✅ GET ALL CONTACTS ==========
export const getContacts = async (
  req: Request,
  res: Response
): Promise<void> => {
  const repo = AppDataSource.getRepository(Contact);
  const allContacts = await repo.find();
  res.json(allContacts);
};

// ========== ✅ DELETE CONTACT ==========
export const deleteContact = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { id } = req.params;
  const repo = AppDataSource.getRepository(Contact);

  const contact = await repo.findOne({ where: { id: parseInt(id) } });
  if (!contact) {
    res.status(404).json({ message: "Contact not found" });
    return;
  }

  await repo.remove(contact);
  res.json({ message: "Contact deleted" });
};
// user✅
// ✅ Get Logged In Users (just dummy for now – assumes all users)
export const getLoggedUsers = async (
  req: Request,
  res: Response
): Promise<void> => {
  const repo = AppDataSource.getRepository(Customer);
  const users = await repo.find();

  const safeUsers = users.map((u) => ({
    name: u.name,
    email: u.email,
    password: "******", // ✅ Hiding password
  }));

  res.json(safeUsers);
};
/* -------------------- Department -------------------- */

// Add
export const addDepartment = async (req: Request, res: Response) => {
  const { name, head } = req.body;
  const repo = AppDataSource.getRepository(Department);
  const newDept = repo.create({ name, head });
  await repo.save(newDept);
  res.status(201).json(newDept);
};

// Get
export const getDepartments = async (_: Request, res: Response) => {
  const repo = AppDataSource.getRepository(Department);
  const departments = await repo.find();
  res.json(departments);
};

// Update
export const updateDepartment = async (
  req: Request,
  res: Response
): Promise<any> => {
  const { id, name, head } = req.body;
  const repo = AppDataSource.getRepository(Department);
  const dept = await repo.findOneBy({ id });
  if (!dept) return res.status(404).json({ message: "Department not found" });
  dept.name = name ?? dept.name;
  dept.head = head ?? dept.head;
  await repo.save(dept);
  res.json(dept);
};

// Delete
export const deleteDepartment = async (
  req: Request,
  res: Response
): Promise<any> => {
  const repo = AppDataSource.getRepository(Department);
  const { id } = req.params;
  const dept = await repo.findOneBy({ id: parseInt(id) });
  if (!dept) return res.status(404).json({ message: "Department not found" });
  await repo.remove(dept);
  res.json({ message: "Department deleted" });
};

/* -------------------- Course -------------------- */

// Add
// export const addCourse = async (req: Request, res: Response) :Promise<any> => {
//   const { name, description, departmentId } = req.body;
//   const courseRepo = AppDataSource.getRepository(Course);
//   const deptRepo = AppDataSource.getRepository(Department);
//   const department = await deptRepo.findOneBy({ id: departmentId });
//   if (!department)
//     return res.status(404).json({ message: "Department not found" });
//   const newCourse = courseRepo.create({ name, description, department});
//   await courseRepo.save(newCourse);
//   res.status(201).json(newCourse);
// };

// // Get
// export const getCourse = async (_: Request, res: Response) => {
//   const repo = AppDataSource.getRepository(Course);
//   const courses = await repo.find({ relations: ["department"] });

//   res.json(courses);
// };

// // Update
// export const updateCourse = async (req: Request, res: Response):Promise<any>  => {
//   const { id, name, description, departmentId} = req.body;
//   const courseRepo = AppDataSource.getRepository(Course);
//   const course = await courseRepo.findOne({
//     where: { id },
//     relations: ["department"],
//   });
//   if (!course) return res.status(404).json({ message: "Course not found" });

//   if (departmentId) {
//     const dept = await AppDataSource.getRepository(Department).findOneBy({
//       id: departmentId,
//     });
//     if (!dept) return res.status(404).json({ message: "Department not found" });
//     course.department = dept;
//   }

//   course.name = name ?? course.name;
//   course.description = description ?? course.description;
//   await courseRepo.save(course);
//   res.json(course);
// };

// // Delete
// export const deleteCourse = async (req: Request, res: Response): Promise<any>  => {
//   const repo = AppDataSource.getRepository(Course);
//   const { id } = req.params;
//   const course = await repo.findOneBy({ id: parseInt(id) });
//   if (!course) return res.status(404).json({ message: "Course not found" });
//   await repo.remove(course);
//   res.json({ message: "Course deleted" });
// };
  




// ✅ Get logged-in user
export const getLoggedInUser = async (req: Request, res: Response): Promise<void> => {
  const token = req.headers.authorization?.split(' ')[1];
  const decoded: any = jwt.verify(token!, process.env.JWT_SECRET!);

  const repo = AppDataSource.getRepository(Customer);
  const user = await repo.findOneBy({ id: decoded.userId });

  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  res.json(user);
};

 ///  new 
 export const addCustomerByToken = async (req: Request, res: Response): Promise<void> => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json({ message: "No token provided" });
      return;
    }

    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    const repo = AppDataSource.getRepository(Customer);

    // ✅ Check if logged-in user is admin
    const currentUser = await repo.findOneBy({ id: decoded.userId });
    if (!currentUser?.isAdmin) {
      res.status(403).json({ message: "Only admins can add users" });
      return;
    }

    const { name, email, password, isAdmin } = req.body;
    if (!name || !email || !password) {
      res.status(400).json({ message: "All fields (name, email, password) are required" });
      return;
    }

    const existing = await repo.findOne({ where: { email } });
    if (existing) {
      res.status(400).json({ message: "User already exists" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = repo.create({
      name,
      email,
      password: hashedPassword,
      isAdmin: isAdmin ?? false,
    });

    await repo.save(newUser);
    res.status(201).json({
      message: "✅ New user added successfully",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        isAdmin: newUser.isAdmin,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to add user", error: err });
  }
};
 // delete new

 export const deleteCustomerById = async (req: Request, res: Response): Promise<void> => {
  try {
    // 🔐 Step 1: Get and verify token
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json({ message: "No token provided" });
      return;
    }

    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

    const repo = AppDataSource.getRepository(Customer);

    // 🔐 Step 2: Check if requester is admin
    const requestingUser = await repo.findOneBy({ id: decoded.userId });
    if (!requestingUser || !requestingUser.isAdmin) {
      res.status(403).json({ message: "Access denied. Only admins can delete users." });
      return;
    }

    // ✅ Step 3: Find user to delete
    const { id } = req.params;
    const user = await repo.findOneBy({ id: parseInt(id) });

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    // 🚫 Prevent deleting another admin (optional)
    // if (user.isAdmin) {
    //   return res.status(403).json({ message: "Cannot delete another admin." });
    // }

    // ✅ Step 4: Delete user
    await repo.remove(user);
    res.json({ message: "User deleted" });

  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ message: "Delete failed", error: err });
  }
};

// new update
export const updateCustomerById = async (req: Request, res: Response): Promise<void> => {
  try {
    // ✅ Step 1: Get and verify token
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json({ message: "No token provided" });
      return;
    }

    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

    const repo = AppDataSource.getRepository(Customer);

    // ✅ Step 2: Find the logged-in user (who is making the request)
    const requestingUser = await repo.findOneBy({ id: decoded.userId });
    if (!requestingUser || !requestingUser.isAdmin) {
      res.status(403).json({ message: "Only admin can update users" });
      return;
    }

    // ✅ Step 3: Extract fields
    const { id } = req.params;
    const { name, email, isAdmin } = req.body;

    const userToUpdate = await repo.findOneBy({ id: parseInt(id) });
    if (!userToUpdate) {
      res.status(404).json({ message: "User not found" });
      return;
    } 
    // ✅ Step 4: Apply updates
    userToUpdate.name = name ?? userToUpdate.name;
    userToUpdate.email = email ?? userToUpdate.email;

    // ✅ Allow admin to change isAdmin status
    if (typeof isAdmin === "boolean") {
      userToUpdate.isAdmin = isAdmin;
    }

    await repo.save(userToUpdate);

    res.json({
      message: "✅ User updated successfully",
      user: {
        id: userToUpdate.id,
        name: userToUpdate.name,
        email: userToUpdate.email,
        isAdmin: userToUpdate.isAdmin,
      },
    });
  } catch (err) {
    console.error("Update failed:", err);
    res.status(500).json({ message: "Update failed", error: err });
  }
};

// ✅ Get All Users (only id, name, email)
export const getAllUsers = async (_: Request, res: Response): Promise<void> => {
  try {
    const repo = AppDataSource.getRepository(Customer);

    const users = await repo.find({
      select: ["id", "name", "email", "isAdmin"], // 👈 Exclude password
      order: { id: "ASC" } // Optional: sorted by ID
    });

    res.status(200).json(users);
  } catch (err) {
    console.error("Error fetching all users:", err);
    res.status(500).json({ message: "Failed to fetch users" });
  }
};
/// admission api's
// export const submitAdmissionForm = async (req: Request, res: Response):Promise<any> => {
//   try {
//     const userId = (req as any).user.id;
//     const admissionRepo = AppDataSource.getRepository(Admission);

//     // Check if admission already submitted
//     const existing = await admissionRepo.findOne({
//       where: { user: { id: userId } },
//     });

//     if (existing) {
//       return res.status(400).json({ message: "Admission already submitted" });
//     }

//     const {
//       name, email, phone, dob, address, department, course,
//     } = req.body;

//     const courseFees: Record<string, number> = {
//       "B.Tech": 50000,
//       "B.Sc": 30000,
//       "B.A": 20000,
//     };

//     const feeAmount = courseFees[course] || 0;
//     const feeDate = new Date().toISOString().slice(0, 10); // today's date
//     const feeNumber = "FEE" + Math.floor(100000 + Math.random() * 900000);

//     const admission = admissionRepo.create({
//       name,
//       email,
//       phone,
//       dob,
//       address,
//       department,
//       course,
//       feeAmount,
//       feeDate,
//       feeNumber,
//       feePaid: false,
//       user: { id: userId },
      
//     });

//     await admissionRepo.save(admission);

//     return res.status(201).json({ message: "Admission form submitted", admission });
//   } catch (error) {
//     console.error("Error in submitAdmissionForm:", error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };



// export const getMyAdmissionData = async (req: Request, res: Response):Promise<any> => {
//   try {
//     const userId = (req as any).user.id;
//     const admissionRepo = AppDataSource.getRepository(Admission);

//     const admission = await admissionRepo.findOne({
//       where: { user: { id: userId } },
//       relations: ["user"],
//     });

//     if (!admission) {
//       return res.status(404).json({ message: "No admission data found" });
//     }

//     return res.status(200).json(admission);
//   } catch (error) {
//     console.error("Error in getMyAdmissionData:", error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };





//////newwwwwwwwwwww---------------->
// ✅ Add Course
export const addCourse = async (req: Request, res: Response): Promise<any> => {
  const { name, description, departmentId, fee } = req.body;

  const courseRepo = AppDataSource.getRepository(Course);
  const deptRepo = AppDataSource.getRepository(Department);

  const department = await deptRepo.findOneBy({ id: departmentId });
  if (!department)
    return res.status(404).json({ message: "Department not found" });

  const newCourse = courseRepo.create({
    name,
    description,
    fee,
    department,
  });

  await courseRepo.save(newCourse);
  res.status(201).json(newCourse);
};

// ✅ Get All Courses
export const getCourse = async (_: Request, res: Response) => {
  const repo = AppDataSource.getRepository(Course);
  const courses = await repo.find({ relations: ["department"] });
  res.json(courses);
};

// ✅ Update Course
export const updateCourse = async (req: Request, res: Response): Promise<any> => {
  const { id, name, description, departmentId, fee } = req.body;

  const courseRepo = AppDataSource.getRepository(Course);
  const course = await courseRepo.findOne({
    where: { id },
    relations: ["department"],
  });

  if (!course)
    return res.status(404).json({ message: "Course not found" });

  if (departmentId) {
    const dept = await AppDataSource.getRepository(Department).findOneBy({
      id: departmentId,
    });

    if (!dept)
      return res.status(404).json({ message: "Department not found" });

    course.department = dept;
  }

  course.name = name ?? course.name;
  course.description = description ?? course.description;
  course.fee = fee ?? course.fee;

  await courseRepo.save(course);
  res.json(course);
};

// ✅ Delete Course
export const deleteCourse = async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;

  const repo = AppDataSource.getRepository(Course);
  const course = await repo.findOneBy({ id: parseInt(id) });

  if (!course)
    return res.status(404).json({ message: "Course not found" });

  await repo.remove(course);
  res.json({ message: "Course deleted" });
};




///////////////admission
// POST /api/admission
export const submitAdmission = async (req: Request, res: Response):Promise<any> =>{
  try {
    const {
      name,
      email,
      phone,
      dob,
      address,
      departmentId,
      courseId
    } = req.body;

    const userId = (req as any).user.id;

    const departmentRepo = AppDataSource.getRepository(Department);
    const courseRepo = AppDataSource.getRepository(Course);
    const customerRepo = AppDataSource.getRepository(Customer);
    const admissionRepo = AppDataSource.getRepository(Admission);

    const department = await departmentRepo.findOneBy({ id: departmentId });
    const course = await courseRepo.findOne({
      where: { id: courseId },
      relations: ["department"]
    });
    const student = await customerRepo.findOneBy({ id: userId });

    if (!department || !course || !student) {
      return res.status(404).json({ message: "Data not found" });
    }

    const receiptNo = `RCPT-${Math.floor(100000 + Math.random() * 900000)}`;
    const payFrom = new Date();
    const payTo = new Date();
    payTo.setDate(payFrom.getDate() + 7);

    const admission = admissionRepo.create({
      name,
      email,
      phone,
      dob,
      address,
      department,
      course,
      student,
      receiptNo,
      payFrom,
      payTo
    });

    await admissionRepo.save(admission);

    return res.status(201).json({
      message: "Admission submitted successfully",
      studentName: student.name,
      feeAmount: course.fee,
      receiptNo,
      payFrom,
      payTo
    });
  } catch (err) {
    console.error("Admission error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};





