import bcrypt from 'bcryptjs'
import { AppDataSource } from '../config/data-source'
import { Admin } from '../models/admin.entity'

export const seedAdmin = async () => {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize()
    }
    const adminRepo = AppDataSource.getRepository(Admin)

    // Define the new admins 
    const adminsToSeed = [
      { email: 'admin@restaurant.com', password: 'Admin123' },
      { email: 'admin2@restaurant.com', password: 'admin123pass' },
      { email: 'admin3@restaurant.com', password: 'adminPass123' }
    ]

    for (const data of adminsToSeed) {
      // Check if this specific email already exists
      const existingAdmin = await adminRepo.findOneBy({ email: data.email })
      
      if (!existingAdmin) {
        const admin = new Admin()
        admin.email = data.email
        admin.passwordHash = await bcrypt.hash(data.password, 10)

        await adminRepo.save(admin)
        console.log(`✅ Admin ${data.email} successfully seeded!`)
      } else {
        console.log(`⚠️ Admin ${data.email} already exists, skipping...`)
      }
    }

  } catch (error) {
    console.error('Error seeding admins:', error)
  }
}