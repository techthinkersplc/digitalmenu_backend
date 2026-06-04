import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn
} from "typeorm";

@Entity("admins")
export class Admin {

  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({
    type: "varchar",
    unique: true,
  })
  email: string;

  @Column({
    type: "varchar",
    name: "password_hash",
  })
  passwordHash: string;

  @CreateDateColumn({
    type: "timestamp",
  })
  createdAt: Date;
}