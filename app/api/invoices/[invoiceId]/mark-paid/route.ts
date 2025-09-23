import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Invoice from '@/lib/models/Invoice';
import { sendTelegramMessage } from '@/lib/telegram';

export async function POST(req: NextRequest, { params }: { params: { invoiceId: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { invoiceId } = params;

    await connectDB();

    const invoice = await Invoice.findOne({ invoiceId })
      .populate('userId', 'name phone')
      .populate('planId', 'name');

    if (!invoice) {
      return NextResponse.json({ error: 'Invoice not found' }, { status: 404 });
    }

    if (invoice.userId._id.toString() !== session.user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (invoice.status !== 'pending') {
      return NextResponse.json({ error: 'Invoice is not pending' }, { status: 400 });
    }

    // Send notification to admin via Telegram
    const message = `💰 *Payment Notification*

*Invoice:* ${invoiceId}
*Member:* ${invoice.userId.name}
*Phone:* ${invoice.userId.phone}
*Plan:* ${invoice.planId.name}
*Amount:* ₹${invoice.price}

Member marked as paid. Please verify and confirm.`;

    await sendTelegramMessage(message);

    return NextResponse.json({ message: 'Payment notification sent to admin for verification' });
  } catch (error) {
    console.error('Mark paid error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}