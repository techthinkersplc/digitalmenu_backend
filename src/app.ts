import "reflect-metadata";
import express from 'express';
import cors from 'cors';
import path from 'path'; 
import { authRouter } from './modules/auth/auth.route';
import { foodsRouter } from './modules/food/food.route';
import { categoriesRouter } from './modules/category/category.route';
import { errorHandler } from './middlewares/errorHandler';
import { authenticate } from './middlewares/authenticate';
import { fileURLToPath } from 'url';

const app = express();

// 🌐 CORS Configuration
const corsOptions = {
  origin: 'http://localhost:3000', 
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true, 
  optionsSuccessStatus: 204
};
app.use(cors(corsOptions));
app.use(express.json());

// 🖼 Static File Serving for Images
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// ==========================================
// 🌍 1. PUBLIC ENDPOINTS (No Token Needed)
// ==========================================
app.use('/api/menu', foodsRouter);             
app.use('/api/category', categoriesRouter);   
app.use('/api/auth', authRouter);              // Only handles public actions now (Login)

// ==========================================
// 🔐 2. PROTECTED ADMIN ENDPOINTS (Requires Token)
// ==========================================
// app.use('/api/admin/auth', authenticate, authRouter); // 🔑 Added for protected auth actions (Change Password)
app.use('/api/admin/food', authenticate, foodsRouter);
app.use('/api/admin/category', authenticate, categoriesRouter);

app.use(errorHandler);

export default app;