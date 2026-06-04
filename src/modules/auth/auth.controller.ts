import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service';


export const login = async (
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const token = await AuthService.login(email, password);
    res.json({ token });
  } catch (err) { 
    next(err); 
  }
};


export const changePassword = async (
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  try {
    const { currentPassword, newPassword } = req.body;

    // 1. Validate that the input payload contains the required fields
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Current password and new password are required' });
    }

    // 2. Extract the authenticated adminId from res.locals
    // (This is injected securely by your authenticate middleware)
    const adminId = res.locals.adminId;

    if (!adminId) {
      return res.status(401).json({ error: 'Unauthorized access. Valid token missing' });
    }

    // 3. Pass the validated parameters down to your AuthService
    await AuthService.changePassword(String(adminId), currentPassword, newPassword);

    // 4. Return a clean successful response
    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    // Passes any database errors or custom service errors (e.g., "incorrect current password") 
    // to your global Express error-handling middleware
    next(err);
  }
};