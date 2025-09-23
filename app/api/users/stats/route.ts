import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/lib/models/User';
import { requireAdmin } from '@/lib/auth-utils';

// GET /api/users/stats - Get user statistics (admin only)
export async function GET(req: NextRequest) {
  try {
    // Check admin authentication
    const { user: adminUser, error: authError } = await requireAdmin(req);
    if (authError) {
      return NextResponse.json({ error: authError }, { status: 401 });
    }

    await connectDB();

    // Get current date and calculate date ranges
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endOfDay = new Date(startOfDay);
    endOfDay.setDate(endOfDay.getDate() + 1);

    const tomorrowStart = new Date(startOfDay);
    tomorrowStart.setDate(tomorrowStart.getDate() + 1);
    const tomorrowEnd = new Date(tomorrowStart);
    tomorrowEnd.setDate(tomorrowEnd.getDate() + 1);

    const twoDaysStart = new Date(startOfDay);
    twoDaysStart.setDate(twoDaysStart.getDate() + 2);
    const twoDaysEnd = new Date(twoDaysStart);
    twoDaysEnd.setDate(twoDaysEnd.getDate() + 1);

    const weekEnd = new Date(startOfDay);
    weekEnd.setDate(weekEnd.getDate() + 7);

    // Build aggregation pipeline
    const stats = await User.aggregate([
      // Exclude admin users
      { $match: { role: { $ne: 'admin' } } },

      // Group by various criteria
      {
        $group: {
          _id: null,
          totalUsers: { $sum: 1 },

          // Payment status
          paidUsers: {
            $sum: { $cond: [{ $eq: ['$isPaid', true] }, 1, 0] }
          },
          unpaidUsers: {
            $sum: { $cond: [{ $eq: ['$isPaid', false] }, 1, 0] }
          },

          // Plan types
          monthlyUsers: {
            $sum: { $cond: [{ $eq: ['$planType', '1month'] }, 1, 0] }
          },
          threeMonthUsers: {
            $sum: { $cond: [{ $eq: ['$planType', '3month'] }, 1, 0] }
          },
          sixMonthUsers: {
            $sum: { $cond: [{ $eq: ['$planType', '6month'] }, 1, 0] }
          },
          yearlyUsers: {
            $sum: { $cond: [{ $eq: ['$planType', '1year'] }, 1, 0] }
          },

          // Expiring users
          expiringToday: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $gte: ['$endDate', startOfDay] },
                    { $lt: ['$endDate', endOfDay] },
                    { $eq: ['$isPaid', true] }
                  ]
                },
                1,
                0
              ]
            }
          },
          expiringTomorrow: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $gte: ['$endDate', tomorrowStart] },
                    { $lt: ['$endDate', tomorrowEnd] },
                    { $eq: ['$isPaid', true] }
                  ]
                },
                1,
                0
              ]
            }
          },
          expiringIn2Days: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $gte: ['$endDate', twoDaysStart] },
                    { $lt: ['$endDate', twoDaysEnd] },
                    { $eq: ['$isPaid', true] }
                  ]
                },
                1,
                0
              ]
            }
          },
          expiringThisWeek: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $gte: ['$endDate', startOfDay] },
                    { $lt: ['$endDate', weekEnd] },
                    { $eq: ['$isPaid', true] }
                  ]
                },
                1,
                0
              ]
            }
          },

          // Already expired but not updated
          expiredUsers: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $lt: ['$endDate', startOfDay] },
                    { $eq: ['$isPaid', true] }
                  ]
                },
                1,
                0
              ]
            }
          }
        }
      }
    ]);

    // Get recent registrations (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const recentRegistrations = await User.countDocuments({
      role: { $ne: 'admin' },
      createdAt: { $gte: thirtyDaysAgo }
    });

    // Get monthly revenue estimation (if all users paid)
    const revenueEstimation = await User.aggregate([
      { $match: { role: { $ne: 'admin' }, isPaid: true } },
      {
        $group: {
          _id: '$planType',
          count: { $sum: 1 }
        }
      }
    ]);

    // Plan pricing (you can move this to a config file)
    const planPricing = {
      '1month': 1000,
      '3month': 2500,
      '6month': 4500,
      '1year': 8000
    };

    let estimatedMonthlyRevenue = 0;
    revenueEstimation.forEach(plan => {
      const price = planPricing[plan._id as keyof typeof planPricing] || 0;
      if (plan._id === '1month') {
        estimatedMonthlyRevenue += plan.count * price;
      } else if (plan._id === '3month') {
        estimatedMonthlyRevenue += (plan.count * price) / 3;
      } else if (plan._id === '6month') {
        estimatedMonthlyRevenue += (plan.count * price) / 6;
      } else if (plan._id === '1year') {
        estimatedMonthlyRevenue += (plan.count * price) / 12;
      }
    });

    const result = stats[0] || {
      totalUsers: 0,
      paidUsers: 0,
      unpaidUsers: 0,
      monthlyUsers: 0,
      threeMonthUsers: 0,
      sixMonthUsers: 0,
      yearlyUsers: 0,
      expiringToday: 0,
      expiringTomorrow: 0,
      expiringIn2Days: 0,
      expiringThisWeek: 0,
      expiredUsers: 0
    };

    return NextResponse.json({
      overview: {
        totalUsers: result.totalUsers,
        paidUsers: result.paidUsers,
        unpaidUsers: result.unpaidUsers,
        recentRegistrations,
        estimatedMonthlyRevenue: Math.round(estimatedMonthlyRevenue)
      },
      planDistribution: {
        '1month': result.monthlyUsers,
        '3month': result.threeMonthUsers,
        '6month': result.sixMonthUsers,
        '1year': result.yearlyUsers
      },
      expiryAlerts: {
        today: result.expiringToday,
        tomorrow: result.expiringTomorrow,
        in2Days: result.expiringIn2Days,
        thisWeek: result.expiringThisWeek,
        expired: result.expiredUsers
      },
      lastUpdated: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('Get stats error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}