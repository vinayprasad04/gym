import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/lib/models/User';
import { requireAdmin, formatUserData } from '@/lib/auth-utils';

// GET /api/users - List all users (admin only)
export async function GET(req: NextRequest) {
  try {
    // Check admin authentication
    const { user: adminUser, error: authError } = await requireAdmin(req);
    if (authError) {
      return NextResponse.json({ error: authError }, { status: 401 });
    }

    await connectDB();

    const { searchParams } = new URL(req.url);

    // Query parameters
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const search = searchParams.get('search') || '';
    const planType = searchParams.get('planType') || '';
    const isPaid = searchParams.get('isPaid');
    const expiring = searchParams.get('expiring'); // 'today', 'tomorrow', '2days', 'week'
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';

    // Build query
    const query: any = { role: { $ne: 'admin' } }; // Exclude admin users

    // Search by name or phone
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by plan type
    if (planType) {
      query.planType = planType;
    }

    // Filter by payment status
    if (isPaid !== null && isPaid !== undefined) {
      query.isPaid = isPaid === 'true';
    }

    // Filter by expiry dates
    if (expiring) {
      const now = new Date();
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const endOfDay = new Date(startOfDay);
      endOfDay.setDate(endOfDay.getDate() + 1);

      switch (expiring) {
        case 'today':
          query.endDate = {
            $gte: startOfDay,
            $lt: endOfDay
          };
          break;
        case 'tomorrow':
          const tomorrowStart = new Date(startOfDay);
          tomorrowStart.setDate(tomorrowStart.getDate() + 1);
          const tomorrowEnd = new Date(tomorrowStart);
          tomorrowEnd.setDate(tomorrowEnd.getDate() + 1);
          query.endDate = {
            $gte: tomorrowStart,
            $lt: tomorrowEnd
          };
          break;
        case '2days':
          const twoDaysStart = new Date(startOfDay);
          twoDaysStart.setDate(twoDaysStart.getDate() + 2);
          const twoDaysEnd = new Date(twoDaysStart);
          twoDaysEnd.setDate(twoDaysEnd.getDate() + 1);
          query.endDate = {
            $gte: twoDaysStart,
            $lt: twoDaysEnd
          };
          break;
        case 'week':
          const weekEnd = new Date(startOfDay);
          weekEnd.setDate(weekEnd.getDate() + 7);
          query.endDate = {
            $gte: startOfDay,
            $lt: weekEnd
          };
          break;
      }
    }

    // Pagination
    const skip = (page - 1) * limit;

    // Sort options
    const sortOptions: any = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query
    const [users, totalUsers] = await Promise.all([
      User.find(query)
        .select('-password')
        .sort(sortOptions)
        .skip(skip)
        .limit(limit),
      User.countDocuments(query)
    ]);

    // Calculate pagination info
    const totalPages = Math.ceil(totalUsers / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    return NextResponse.json({
      users: users.map(user => formatUserData(user)),
      pagination: {
        page,
        limit,
        totalUsers,
        totalPages,
        hasNextPage,
        hasPrevPage
      },
      filters: {
        search,
        planType,
        isPaid,
        expiring,
        sortBy,
        sortOrder
      }
    });

  } catch (error: any) {
    console.error('Get users error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/users - Create new user (admin only)
export async function POST(req: NextRequest) {
  try {
    // Check admin authentication
    const { user: adminUser, error: authError } = await requireAdmin(req);
    if (authError) {
      return NextResponse.json({ error: authError }, { status: 401 });
    }

    const body = await req.json();
    const { name, phone, email, password, planType, startDate, isPaid = false } = body;

    // Validate required fields
    if (!name || !phone || !password || !planType) {
      return NextResponse.json(
        {
          error: 'Missing required fields',
          required: ['name', 'phone', 'password', 'planType']
        },
        { status: 400 }
      );
    }

    // Validate planType
    const validPlanTypes = ['1month', '3month', '6month', '1year'];
    if (!validPlanTypes.includes(planType)) {
      return NextResponse.json(
        {
          error: 'Invalid plan type',
          validTypes: validPlanTypes
        },
        { status: 400 }
      );
    }

    await connectDB();

    // Check if user with phone already exists
    const existingUser = await User.findOne({ phone });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this phone number already exists' },
        { status: 409 }
      );
    }

    // Check if email is provided and already exists
    if (email) {
      const existingEmailUser = await User.findOne({ email });
      if (existingEmailUser) {
        return NextResponse.json(
          { error: 'User with this email already exists' },
          { status: 409 }
        );
      }
    }

    // Create new user
    const userData: any = {
      name: name.trim(),
      phone,
      password,
      planType,
      startDate: startDate ? new Date(startDate) : new Date(),
      isPaid: Boolean(isPaid),
    };

    if (email) {
      userData.email = email.toLowerCase().trim();
    }

    const user = new User(userData);
    await user.save();

    // Return user data without password
    const userResponse = formatUserData(user);

    return NextResponse.json(
      {
        message: 'User created successfully',
        user: userResponse,
      },
      { status: 201 }
    );

  } catch (error: any) {
    console.error('Create user error:', error);

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map((err: any) => err.message);
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: validationErrors
        },
        { status: 400 }
      );
    }

    // Handle duplicate key errors
    if (error.code === 11000) {
      const duplicateField = Object.keys(error.keyPattern)[0];
      return NextResponse.json(
        { error: `${duplicateField} already exists` },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}