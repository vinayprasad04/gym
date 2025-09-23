import { config } from 'dotenv';
import { connectDB } from '../lib/mongodb';
import User from '../lib/models/User';

// Load environment variables from .env.local
config({ path: '.env.local' });

async function seedUsers() {
  try {
    console.log('🌱 Starting database seeding...');

    await connectDB();
    console.log('✅ Connected to MongoDB');

    // Clear existing users
    await User.deleteMany({});
    console.log('🧹 Cleared existing users');

    // Create admin user
    const admin = new User({
      name: 'Admin User',
      phone: '9999999999',
      email: 'admin@gym.local',
      password: 'admin123',
      planType: '1year',
      startDate: new Date(),
      isPaid: true,
      role: 'admin'
    });
    await admin.save();
    console.log('👑 Created admin user');

    // Create sample users
    const sampleUsers = [
      {
        name: 'John Doe',
        phone: '9876543210',
        email: 'john@example.com',
        password: 'password123',
        planType: '3month' as const,
        startDate: new Date('2024-01-15'),
        isPaid: true
      },
      {
        name: 'Jane Smith',
        phone: '9876543211',
        email: 'jane@example.com',
        password: 'password123',
        planType: '1month' as const,
        startDate: new Date('2024-03-01'),
        isPaid: false
      },
      {
        name: 'Mike Johnson',
        phone: '9876543212',
        password: 'password123',
        planType: '6month' as const,
        startDate: new Date('2024-02-01'),
        isPaid: true
      }
    ];

    for (const userData of sampleUsers) {
      const user = new User(userData);
      await user.save();
      console.log(`✅ Created user: ${userData.name} (${userData.phone})`);
    }

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📝 LOGIN CREDENTIALS:');
    console.log('🔑 Admin Login:');
    console.log('   Phone: 9999999999');
    console.log('   Password: admin123');
    console.log('\n🔑 Test User Login:');
    console.log('   Phone: 9876543210');
    console.log('   Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedUsers();