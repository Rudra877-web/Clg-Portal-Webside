// src/entity/Course.ts

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Department } from "./Department";

@Entity()
export class Course {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;
  
  @Column({ type: "float", nullable: false ,default: 0 })
  fee: number; // ✅ ADD THIS LINE

  @ManyToOne(() => Department, (department) => department.courses, {
    onDelete: "CASCADE",
    eager: true, // auto-fetch department data
  })
  @JoinColumn({ name: "departmentId" })
  department: Department;

  @Column()
  departmentId: number;
}
