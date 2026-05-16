import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Faculty {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  department: string;

  @Column()
  qualification: string;

  @Column()
  experience: string;
}


