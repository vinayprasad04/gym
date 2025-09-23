import { connectDB } from '../lib/mongodb';
import User from '../lib/models/User';

async function seedUsers() {
  try {
    await connectDB();

    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users');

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
    console.log('✅ Created admin user: 9999999999 / admin123');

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
      },
      {
        name: 'Sarah Wilson',
        phone: '9876543213',
        email: 'sarah@example.com',
        password: 'password123',
        planType: '1year' as const,
        startDate: new Date('2024-01-01'),
        isPaid: true
      },
      {
        name: 'Alex Brown',
        phone: '9876543214',
        password: 'password123',
        planType: '1month' as const,
        startDate: new Date(), // Starting today - will expire in 1 month
        isPaid: false
      },
      {
        name: 'Emily Davis',
        phone: '9876543215',
        email: 'emily@example.com',
        password: 'password123',
        planType: '3month' as const,
        startDate: new Date('2023-12-01'), // Should be expiring soon
        isPaid: true
      },
      {
        name: 'David Miller',
        phone: '9876543216',
        password: 'password123',
        planType: '1month' as const,
        startDate: new Date('2024-02-20'),
        isPaid: true
      },
      {
        name: 'Lisa Anderson',
        phone: '9876543217',
        email: 'lisa@example.com',
        password: 'password123',
        planType: '6month' as const,
        startDate: new Date('2023-11-01'), // Should be expired
        isPaid: true
      }
    ];

    for (const userData of sampleUsers) {
      const user = new User(userData);
      await user.save();
      console.log(`✅ Created user: ${userData.name} (${userData.phone})`);
    }

    console.log('\n🎉 Database seeded successfully!');
    console.log('\nLogin credentials:');
    console.log('👤 Admin: 9999999999 / admin123');
    console.log('👤 User: 9876543210 / password123');
    console.log('\nPlan distribution:');
    console.log('- 1 Month: 3 users');
    console.log('- 3 Month: 2 users');
    console.log('- 6 Month: 2 users');
    console.log('- 1 Year: 1 user');
    console.log('\nPayment status:');
    console.log('- Paid: 6 users');
    console.log('- Unpaid: 2 users');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedUsers();