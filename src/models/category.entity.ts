import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany
} from "typeorm";

import { Food } from "./food.entity";

@Entity()
export class Category {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({
    type: "varchar",
    unique: true,
  })
  name!: string;

  @OneToMany(() => Food, (food) => food.category)
  foods!: Food[];
}