import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn
} from "typeorm";
import { Category } from "./category.entity";

@Entity()
export class Food {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "text", nullable: true })
  description?: string;

  // 🛠 TRANSFORMER: Ensures 'price' is returned as a number, not a string
  @Column({
    type: "decimal",
    precision: 10,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  price!: number;

  @Column({ type: "varchar", nullable: true })
  imageUrl?: string;

  // 🛠 ARRAY LOGIC: Works perfectly with your PostgreSQL backend
  @Column({ type: "text", array: true, nullable: true, default: [] })
  ingredients!: string[];

  @Column({ type: "boolean", default: true })
  isAvailable!: boolean;

  // --- Relationship Logic ---
  
  @ManyToOne(() => Category, (cat) => cat.foods, { onDelete: "CASCADE" })
  @JoinColumn({ name: "categoryId" })
  category!: Category;

  @Column({ type: "uuid" })
  categoryId!: string;

  // ---------------------------

  @CreateDateColumn({ type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamp" })
  updatedAt!: Date;
}