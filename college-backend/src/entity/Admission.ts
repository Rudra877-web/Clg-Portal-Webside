// src/entity/Admission.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Department } from "./Department";
import { Course } from "./Course";
import { Customer } from "./users";

@Entity()
export class Admission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column()
  dob: string;

  @Column()
  address: string;

  @ManyToOne(() => Department)
  department: Department;

  @ManyToOne(() => Course)
  course: Course;

  @ManyToOne(() => Customer)
  student: Customer;

  @Column()
  receiptNo: string;

  @Column({ type: "date" })
  payFrom: Date;

  @Column({ type: "date" })
  payTo: Date;
}
