import 'reflect-metadata';
import app from './app';
import { AppDataSource } from './config/data-source';
import { seedAdmin } from './seeder/admin.seeder'; 

AppDataSource.initialize()
  .then(async () => {
    console.log('✅ Database connected successfully!');

// seeding an admin user to the system
    await seedAdmin();

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () =>
      console.log(`🚀 Server running on port ${PORT}`)
    );
  })
  .catch((err) => {
    console.error('❌ DB connection failed:', err);
    process.exit(1);
  });