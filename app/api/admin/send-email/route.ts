import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { sendEmail, getReminderEmailTemplate } from '@/lib/email';
import Invoice from '@/lib/models/Invoice';
import User from '@/lib/models/User';
import Plan from '@/lib/models/Plan';
import dayjs from 'dayjs';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { invoiceId } = await req.json();

    if (!invoiceId) {
      return NextResponse.json({ error: 'Invoice ID required' }, { status: 400 });
    }

    await connectDB();

    const invoice = await Invoice.findById(invoiceId)
      .populate('userId')
      .populate('planId');

    if (!invoice) {
      return NextResponse.json({ error: 'Invoice not found' }, { status: 404 });
    }

    const daysLeft = dayjs(invoice.expiresAt).diff(dayjs(), 'day');

    const emailTemplate = getReminderEmailTemplate(
      invoice.userId,
      invoice,
      invoice.planId,
      daysLeft
    );

    const success = await sendEmail(
      invoice.userId.email,
      'Gym Membership Expiry Reminder',
      emailTemplate
    );

    if (success) {
      return NextResponse.json({ message: 'Email sent successfully' });
    } else {
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }
  } catch (error) {
    console.error('Send email error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}