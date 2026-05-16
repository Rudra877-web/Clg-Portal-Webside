import { DataSource } from "typeorm";
// import { Customer } from "../entity/Customer";
import * as dotenv from "dotenv";
import { Customer } from "../entity/users";
import { Faculty } from "../entity/Faculty";
import { Course } from "../entity/Course";
import { Department } from "../entity/Department"; 
import { Contact } from "../entity/Contact";
import { Admission } from "../entity/Admission";
dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true,
  logging: false,
  entities: [Customer, Faculty, Course, Department, Contact ,Admission],
});
