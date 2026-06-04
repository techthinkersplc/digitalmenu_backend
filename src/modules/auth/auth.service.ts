import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AppDataSource } from '../../config/data-source';
import { Admin } from '../../models/admin.entity';

const adminRepo = AppDataSource.getRepository(Admin);

export const AuthService = {
 
  async login(email: string, password: string): Promise<string> {
    // 1. Locate the admin record via database lookup
    const admin = await adminRepo.findOneBy({ email });
    if (!admin) {
      throw new Error('Invalid credentials');
    }

    // 2. Validate the provided password against the securely stored hash
    const isPasswordValid = await bcrypt.compare(password, admin.passwordHash);
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    // 3. Verify that vital environment variables are fully configured
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_SECRET is not defined in the server environment configuration (.env)');
    }

    const expiryValue = process.env.JWT_EXPIRES_IN || '1d';

    // 4 & 5. Generate and return the signed application token payload
    // Inline parameters cast as "any" to instantly satisfy internal overloaded signatures
    return jwt.sign(
      { adminId: admin.id },
      secret,
      { expiresIn: expiryValue } as any
    );
  },


  async changePassword(adminId: string, currentPassword: string, newPassword: string): Promise<void> {
    // 1. Fetch the admin record using the string ID property
    const admin = await adminRepo.findOneBy({ id: adminId });
    if (!admin) {
      throw new Error('Admin account not found');
    }

    // 2. Validate that the current password matches what is stored in the database
    const isPasswordValid = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!isPasswordValid) {
      throw new Error('Your current password is incorrect');
    }

    // 3. Prevent users from updating their password to the exact same string
    const isSamePassword = await bcrypt.compare(newPassword, admin.passwordHash);
    if (isSamePassword) {
      throw new Error('New password cannot be the same as your current password');
    }

    // 4. Hash the new password with standard secure salt rounds (10)
    const saltRounds = 10;
    admin.passwordHash = await bcrypt.hash(newPassword, saltRounds);

    // 5. Save the updated admin entity back to your database
    await adminRepo.save(admin);
  }
};