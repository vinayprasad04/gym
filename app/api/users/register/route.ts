import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/lib/models/User';
import { generateToken, createAuthResponse, formatUserData } from '@/lib/auth-utils';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, password, planType, startDate } = body;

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

    // Validate password length
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters long' },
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
    };

    if (email) {
      userData.email = email.toLowerCase().trim();
    }

    const user = new User(userData);
    await user.save();

    // Generate JWT token
    const token = generateToken(user);

    // Return user data without password and with token in httpOnly cookie
    const userResponse = formatUserData(user);

    return createAuthResponse(
      {
        message: 'User registered successfully',
        user: userResponse,
      },
      token,
      201
    );

  } catch (error: any) {
    console.error('Registration error:', error);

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