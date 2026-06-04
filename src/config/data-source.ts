import 'reflect-metadata';
import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import { Admin } from '../models/admin.entity';
import { Category } from '../models/category.entity';
import { Food } from '../models/food.entity';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL || `postgres://${process.env.DB_USER || 'postgres'}:${process.env.DB_PASS || 'postgres'}@${process.env.DB_HOST || 'localhost'}:${Number(process.env.DB_PORT) || 5432}/${process.env.DB_NAME || 'Digital_menu'}`,
  entities: [Admin, Category, Food],
  synchronize: true, // Auto-creates your Admin, Category, and Food tables on Neon on startup
  logging: false,  // for production purpose 
  // This block ensures SSL is active only when connecting to cloud instances like Neon.
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false,
});
