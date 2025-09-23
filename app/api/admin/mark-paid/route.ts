import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Invoice from '@/lib/models/Invoice';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { invoiceIds } = await req.json();

    if (!Array.isArray(invoiceIds) || invoiceIds.length === 0) {
      return NextResponse.json({ error: 'Invalid invoice IDs' }, { status: 400 });
    }

    await connectDB();

    const result = await Invoice.updateMany(
      { _id: { $in: invoiceIds }, status: 'pending' },
      {
        status: 'paid',
        paidAt: new Date()
      }
    );

    return NextResponse.json({
      message: `${result.modifiedCount} invoices marked as paid`,
      modified: result.modifiedCount
    });
  } catch (error) {
    console.error('Mark paid error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}