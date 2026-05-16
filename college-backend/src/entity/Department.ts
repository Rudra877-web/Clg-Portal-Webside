// src/entity/Department.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Course } from "./Course";

@Entity()
export class Department {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  head: string;

 @OneToMany(() => Course, course => course.department)
  courses: Course[];
}
