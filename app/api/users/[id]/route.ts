import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/lib/models/User';
import { requireAdmin, formatUserData } from '@/lib/auth-utils';
import mongoose from 'mongoose';

interface RouteParams {
  params: {
    id: string;
  };
}

// GET /api/users/[id] - Get single user (admin only)
export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    // Check admin authentication
    const { user: adminUser, error: authError } = await requireAdmin(req);
    if (authError) {
      return NextResponse.json({ error: authError }, { status: 401 });
    }

    const { id } = params;

    // Validate ObjectId
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { error: 'Invalid user ID' },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findById(id).select('-password');
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      user: formatUserData(user)
    });

  } catch (error: any) {
    console.error('Get user error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PATCH /api/users/[id] - Update user (admin only)
export async function PATCH(req: NextRequest, { params }: RouteParams) {
  try {
    // Check admin authentication
    const { user: adminUser, error: authError } = await requireAdmin(req);
    if (authError) {
      return NextResponse.json({ error: authError }, { status: 401 });
    }

    const { id } = params;

    // Validate ObjectId
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { error: 'Invalid user ID' },
        { status: 400 }
      );
    }

    const body = await req.json();
    const {
      name,
      email,
      planType,
      startDate,
      isPaid,
      password
    } = body;

    await connectDB();

    // Find user
    const user = await User.findById(id);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Prepare update object
    const updateData: any = {};

    if (name !== undefined) {
      updateData.name = name.trim();
    }

    if (email !== undefined) {
      if (email === '') {
        updateData.email = undefined;
      } else {
        // Check if email is already taken by another user
        const existingEmailUser = await User.findOne({
          email: email.toLowerCase().trim(),
          _id: { $ne: id }
        });
        if (existingEmailUser) {
          return NextResponse.json(
            { error: 'Email already taken by another user' },
            { status: 409 }
          );
        }
        updateData.email = email.toLowerCase().trim();
      }
    }

    if (planType !== undefined) {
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
      updateData.planType = planType;
    }

    if (startDate !== undefined) {
      updateData.startDate = new Date(startDate);
    }

    if (isPaid !== undefined) {
      updateData.isPaid = Boolean(isPaid);
    }

    // Handle password update separately due to hashing
    if (password !== undefined) {
      if (password.length < 6) {
        return NextResponse.json(
          { error: 'Password must be at least 6 characters long' },
          { status: 400 }
        );
      }
      updateData.password = password;
    }

    // Update user
    Object.assign(user, updateData);
    await user.save();

    // Return updated user data without password
    const userResponse = formatUserData(user);

    return NextResponse.json({
      message: 'User updated successfully',
      user: userResponse
    });

  } catch (error: any) {
    console.error('Update user error:', error);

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

// DELETE /api/users/[id] - Delete user (admin only)
export async function DELETE(req: NextRequest, { params }: RouteParams) {
  try {
    // Check admin authentication
    const { user: adminUser, error: authError } = await requireAdmin(req);
    if (authError) {
      return NextResponse.json({ error: authError }, { status: 401 });
    }

    const { id } = params;

    // Validate ObjectId
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { error: 'Invalid user ID' },
        { status: 400 }
      );
    }

    await connectDB();

    // Find and delete user
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Prevent deleting admin users
    if (user.role === 'admin') {
      return NextResponse.json(
        { error: 'Cannot delete admin users' },
        { status: 403 }
      );
    }

    return NextResponse.json({
      message: 'User deleted successfully',
      deletedUser: {
        id: user._id,
        name: user.name,
        phone: user.phone
      }
    });

  } catch (error: any) {
    console.error('Delete user error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}