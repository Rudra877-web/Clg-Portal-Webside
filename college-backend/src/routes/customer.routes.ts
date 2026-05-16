import { Router } from "express";
import {
  createCustomer,
  getCustomers,
  login,
  addFaculty,
  getFaculties,
  updateFaculty,
  deleteFaculty,
  getContacts,
  deleteContact,
  addDepartment,
  getDepartments,
  updateDepartment,
  deleteDepartment,
  addCourse,
  getCourse,
  updateCourse,
  deleteCourse,
   getLoggedInUser,
  updateCustomerById ,
   deleteCustomerById,
   addCustomerByToken,
   getAllUsers,
   submitAdmission,
} from "../controller/customer.controller";
import { authMiddleware } from "../middleware/auth.middleware";
// ✅ correct if file name is `courses.ts`

const router = Router();

// login
router.post("/login", login);
// customers
router.post("/customers", authMiddleware, createCustomer);

//Faculty
router.post("/faculty", authMiddleware, addFaculty);
router.get("/faculty", authMiddleware, getFaculties);
router.put("/faculty", authMiddleware, updateFaculty);
router.delete("/faculty/:id", authMiddleware, deleteFaculty);

//contacts

router.get("/contacts/get", authMiddleware, getContacts);
router.delete("/contacts/:id", authMiddleware, deleteContact);
// user

// src/routes/customer.routes.ts
router.post("/department/add", addDepartment);
router.get("/department/get",authMiddleware, getDepartments);
router.put("/department", authMiddleware, updateDepartment);
router.delete("/department/:id", authMiddleware, deleteDepartment);

// // ✅ Course Routes
router.post("/course/add", authMiddleware, addCourse);
router.get("/course/get", authMiddleware, getCourse);
router.put("/course", authMiddleware, updateCourse);
router.delete("/course/:id", authMiddleware, deleteCourse);


// user
router.get('/customer/get',authMiddleware, getLoggedInUser);
router.put('/customer/:id', authMiddleware, updateCustomerById );
router.delete('/customer/:id', authMiddleware, deleteCustomerById);
router.post('/customer/add',authMiddleware, addCustomerByToken); // 🔒 Token-protected add
router.post("/add", addCustomerByToken);

router.get('/customer/all', getAllUsers);
 //admission

router.post("/admission/submit", authMiddleware, submitAdmission);


export default router;
