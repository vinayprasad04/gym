import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import User from '@/lib/models/User';
import Invoice from '@/lib/models/Invoice';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const user = await User.findById(session.user.id).select('-passwordHash');
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const activeInvoice = await Invoice.findOne({
      userId: session.user.id,
      status: 'paid',
      expiresAt: { $gt: new Date() }
    }).populate('planId');

    const invoiceHistory = await Invoice.find({
      userId: session.user.id
    }).populate('planId').sort({ createdAt: -1 }).limit(10);

    return NextResponse.json({
      user,
      activeInvoice,
      invoiceHistory
    });
  } catch (error) {
    console.error('Get profile error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}