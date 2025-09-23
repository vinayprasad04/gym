import { connectDB } from '../lib/mongodb';
import User from '../lib/models/User';
import Plan from '../lib/models/Plan';
import bcrypt from 'bcrypt';

async function seed() {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Plan.deleteMany({});

    console.log('Cleared existing data');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 12);
    const admin = new User({
      name: 'Admin User',
      email: 'admin@gym.local',
      phone: '9876543210',
      passwordHash: adminPassword,
      role: 'admin'
    });
    await admin.save();
    console.log('Created admin user: admin@gym.local / admin123');

    // Create demo user
    const userPassword = await bcrypt.hash('password123', 12);
    const user = new User({
      name: 'Demo User',
      email: 'user@example.com',
      phone: '9876543211',
      passwordHash: userPassword,
      role: 'user'
    });
    await user.save();
    console.log('Created demo user: user@example.com / password123');

    // Create plans
    const plans = [
      {
        name: 'Monthly',
        durationInDays: 30,
        price: 1000,
        benefits: [
          'Full gym access',
          'Group fitness classes',
          'Locker facilities',
          'Expert guidance',
          'Free consultation'
        ]
      },
      {
        name: '3-Month',
        durationInDays: 90,
        price: 2500,
        benefits: [
          'Full gym access',
          'Group fitness classes',
          'Locker facilities',
          'Expert guidance',
          'Free consultation',
          'Nutrition guidance',
          '10% discount on supplements'
        ]
      },
      {
        name: '6-Month',
        durationInDays: 180,
        price: 4500,
        benefits: [
          'Full gym access',
          'Group fitness classes',
          'Locker facilities',
          'Expert guidance',
          'Free consultation',
          'Nutrition guidance',
          '15% discount on supplements',
          'Personal training session (2x/month)'
        ]
      },
      {
        name: 'Yearly',
        durationInDays: 365,
        price: 8000,
        benefits: [
          'Full gym access',
          'Group fitness classes',
          'Locker facilities',
          'Expert guidance',
          'Free consultation',
          'Nutrition guidance',
          '20% discount on supplements',
          'Personal training session (4x/month)',
          'Guest passes (2x/month)',
          'Priority booking for special events'
        ]
      }
    ];

    for (const planData of plans) {
      const plan = new Plan(planData);
      await plan.save();
      console.log(`Created plan: ${planData.name} - ₹${planData.price}`);
    }

    console.log('\n✅ Database seeded successfully!');
    console.log('\nLogin credentials:');
    console.log('Admin: admin@gym.local / admin123');
    console.log('User: user@example.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seed();