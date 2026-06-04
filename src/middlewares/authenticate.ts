import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import dotenv from "dotenv";

dotenv.config();

export const authenticate = (
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  const header = req.headers.authorization;

  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token' });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    console.error("❌ CRITICAL: JWT_SECRET is missing from your backend .env file.");
    return res.status(500).json({ error: 'Internal server configuration error' });
  }

  try {
    const token = header.slice(7);

    // Verify token expiration or tampering
    const payload = jwt.verify(token, secret) as { adminId: string };
    
    // Explicitly bind the decoded string ID to res.locals for controller usage
    res.locals.adminId = payload.adminId;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};